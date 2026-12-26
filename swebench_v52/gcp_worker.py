import argparse, base64, json, subprocess, threading, time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

_LOCK = threading.Lock()

def _cmd(patch, script):
    p = base64.encodebytes(patch.encode()).decode().strip()
    e = base64.encodebytes(script.encode()).decode().strip()
    return (
        "set +e\ncd /testbed || exit 99\n"
        f"base64 -d <<'SP' > /tmp/model.patch\n{p}\nSP\n"
        f"base64 -d <<'SE' > /tmp/eval.sh\n{e}\nSE\n"
        "chmod +x /tmp/eval.sh\nPA=0\n"
        "if git apply -v /tmp/model.patch > /tmp/a.log 2>&1; then PA=1\n"
        "elif git apply --reject --whitespace=fix /tmp/model.patch >> /tmp/a.log 2>&1; then PA=1\n"
        "elif patch --batch --fuzz=5 -p1 -i /tmp/model.patch >> /tmp/a.log 2>&1; then PA=1\nfi\n"
        'if [ "$PA" -eq 0 ]; then echo ">>>>> Patch Apply Failed"; tail -n 40 /tmp/a.log; exit 88; fi\n'
        'echo ">>>>> Applied Patch"\necho ">>>>> Start Test Output"\nbash /tmp/eval.sh\nRC=$?\necho ">>>>> End Test Output"\nexit $RC\n'
    )

def eval_one(pred, inst, out_dir: Path, timeout_s: int):
    from swebench.harness.grading import get_eval_report
    try: from swebench.harness.test_spec.test_spec import make_test_spec
    except ImportError: from swebench.harness.test_spec import make_test_spec
    iid = str(pred["instance_id"])
    patch = str(pred.get("model_patch") or "")
    out_f = out_dir / f"{iid}.json"
    if out_f.exists(): return json.loads(out_f.read_text())
    t0, img = time.monotonic(), ""
    try:
        with _LOCK:
            try: spec = make_test_spec(inst, namespace="swebench")
            except Exception as exc:
                if "environment.yml" in str(exc).lower():
                    import swebench.harness.test_spec.python as _py
                    orig = getattr(_py, "get_environment_yml", None)
                    if orig: _py.get_environment_yml = lambda *_a, **_k: "name: testbed\n"
                    try: spec = make_test_spec(inst, namespace="swebench")
                    finally:
                        if orig: _py.get_environment_yml = orig
                else:
                    time.sleep(1)
                    spec = make_test_spec(inst, namespace="swebench")
        k = getattr(spec, "instance_image_key", "") or ""
        img = str(k).replace("docker.io/", "") if k else f"swebench/sweb.eval.x86_64.{iid.replace('__','_1776_').lower()}:latest"
        for a in range(2):
            r = subprocess.run(["docker", "pull", img], capture_output=True, text=True, timeout=300)
            if r.returncode == 0: break
            if a == 1: raise RuntimeError(f"pull failed: {r.stderr[-200:]}")
            time.sleep(3)
        rp = subprocess.run(["docker", "run", "--rm", "--memory=4g", "-i", img, "bash", "-s"], input=_cmd(patch, spec.eval_script), text=True, capture_output=True, timeout=timeout_s)
        comb = f"{rp.stdout}\n{rp.stderr}".strip()
        if ">>>>> Patch Apply Failed" in comb:
            rec = {"instance_id": iid, "image": img, "status": "patch_apply_failed", "patch_applied": False, "resolved": False, "exit_code": rp.returncode, "elapsed_s": round(time.monotonic()-t0, 1)}
        else:
            lp = Path(f"/tmp/{iid}_out.txt"); lp.write_text(comb + "\n")
            rep = get_eval_report(test_spec=spec, prediction={"instance_id": iid, "model_name_or_path": pred.get("model_name_or_path", "qwen3.8:27b"), "model_patch": patch}, test_log_path=str(lp), include_tests_status=False)
            det = rep.get(iid, {}) if isinstance(rep, dict) else {}
            rec = {"instance_id": iid, "image": img, "status": "completed", "patch_applied": True, "resolved": bool(det.get("resolved", False)), "exit_code": rp.returncode, "elapsed_s": round(time.monotonic()-t0, 1)}
    except Exception as exc:
        rec = {"instance_id": iid, "image": img, "status": "error", "patch_applied": False, "resolved": False, "error": f"{type(exc).__name__}: {str(exc)[:250]}", "elapsed_s": round(time.monotonic()-t0, 1)}
    finally:
        if img: subprocess.run(["docker", "rmi", "-f", img], capture_output=True)
    out_f.write_text(json.dumps(rec, indent=2) + "\n")
    print(f"[{'PASS' if rec.get('resolved') else ('ERR' if rec['status']=='error' else 'FAIL')}] {iid} | {rec['status']} | {rec.get('elapsed_s')}s", flush=True)
    return rec

def main():
    ap = argparse.ArgumentParser()
    for a in ("--preds", "--done-dir", "--out-dir"): ap.add_argument(a, required=True)
    for a in ("--shard", "--shards"): ap.add_argument(a, type=int, required=True)
    ap.add_argument("--workers", type=int, default=4); ap.add_argument("--timeout-s", type=int, default=300)
    args = ap.parse_args()
    out_dir = Path(args.out_dir); out_dir.mkdir(parents=True, exist_ok=True)
    done = {f.stem for f in Path(args.done_dir).glob("*.json")}
    preds = [json.loads(l) for l in Path(args.preds).read_text().splitlines() if l.strip()]
    todo = [p for p in sorted(preds, key=lambda x: x["instance_id"]) if p["instance_id"] not in done and (p.get("model_patch") or "").strip()]
    batch = todo[args.shard::args.shards]
    print(f"[SHARD {args.shard}/{args.shards}] running {len(batch)} of {len(todo)} remaining", flush=True)
    if not batch: return
    from datasets import load_dataset
    ds = {str(r["instance_id"]): r for r in load_dataset("princeton-nlp/SWE-bench_Verified", split="test")}
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        for f in as_completed([ex.submit(eval_one, p, ds[p["instance_id"]], out_dir, args.timeout_s) for p in batch]): f.result()

if __name__ == "__main__": main()
