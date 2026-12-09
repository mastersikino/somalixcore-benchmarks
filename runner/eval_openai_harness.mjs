#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

function parseArgs(argv) {
  const opts = {
    dataset: 'datasets/humaneval_sample.jsonl',
    maxRetries: 2,
    baseUrl: (process.env.OPENAI_BASE_URL || 'https://cogninet.ca/api/somalix/v1').replace(/\/+$/, ''),
    apiKey: process.env.OPENAI_API_KEY || process.env.SOMALIX_API_KEY || '',
    model: process.env.SOMALIX_MODEL || 'ministral-3:3b',
    outFile: 'results-openai-run.json',
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === '--dataset' && v) { opts.dataset = v; i++; }
    else if (k === '--max-retries' && v) { opts.maxRetries = Math.max(0, Math.min(5, parseInt(v, 10) || 0)); i++; }
    else if (k === '--base-url' && v) { opts.baseUrl = v.replace(/\/+$/, ''); i++; }
    else if (k === '--model' && v) { opts.model = v; i++; }
    else if (k === '--out' && v) { opts.outFile = v; i++; }
  }
  return opts;
}

async function runPythonTest(code, testCode) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'somalix-eval-'));
  try {
    const file = path.join(dir, 'task.py');
    await fs.writeFile(file, code + '\n\n' + testCode + '\n', 'utf-8');
    await execFileAsync('python3', ['-m', 'py_compile', file], { timeout: 5000 });
    await execFileAsync('python3', [file], { timeout: 10000 });
    return { ok: true, diagnostic: 'PASS' };
  } catch (err) {
    return { ok: false, diagnostic: String(err?.stderr || err?.message || 'Execution error').slice(0, 500) };
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

function extractPythonCode(text) {
  const m = String(text || '').match(/```(?:python|py)?\s*([\s\S]*?)```/i);
  return (m ? m[1] : String(text || '')).trim();
}

async function askOpenAiEndpoint({ baseUrl, apiKey, model, messages }) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ model, messages, temperature: 0.1, stream: false }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content || '';
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const raw = await fs.readFile(path.resolve(process.cwd(), opts.dataset), 'utf-8');
  const tasks = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => JSON.parse(l));

  console.log('===============================================================');
  console.log('Somalix Public OpenAI-Compatible Benchmark Harness');
  console.log(`Endpoint: ${opts.baseUrl} | Model: ${opts.model} | Tasks: ${tasks.length}`);
  console.log('===============================================================');

  if (!opts.apiKey) {
    console.log('Notice: OPENAI_API_KEY / SOMALIX_API_KEY not set — testing endpoint reachability first.');
  }

  const results = [];
  for (const task of tasks) {
    const t0 = Date.now();
    const entry = task.entry_point || 'solve';
    const checkCall = task.test.includes('def check(') && !task.test.includes(`check(${entry})`) ? `\ncheck(${entry})` : '';

    let code = '';
    let errorNote = null;
    try {
      const reply = await askOpenAiEndpoint({
        baseUrl: opts.baseUrl,
        apiKey: opts.apiKey,
        model: opts.model,
        messages: [{ role: 'user', content: `Complete this Python function. Output ONLY valid Python code:\n\n${task.prompt}` }],
      });
      const extracted = extractPythonCode(reply);
      code = extracted.includes(`def ${entry}`) ? extracted : `${task.prompt}\n${extracted}`;
    } catch (e) {
      errorNote = e.message;
      code = `${task.prompt}\n    pass\n`;
    }

    const pass1 = await runPythonTest(code, `${task.test}${checkCall}`);
    let finalEval = pass1;
    let attempts = 1;

    for (let r = 1; r <= opts.maxRetries && !finalEval.ok && !errorNote; r++) {
      attempts++;
      const repairReply = await askOpenAiEndpoint({
        baseUrl: opts.baseUrl,
        apiKey: opts.apiKey,
        model: opts.model,
        messages: [
          { role: 'user', content: `Fix this Python code using the traceback. Output ONLY Python code.\n\nCode:\n${code}\n\nTraceback:\n${finalEval.diagnostic}` },
        ],
      });
      const repaired = extractPythonCode(repairReply);
      code = repaired.includes(`def ${entry}`) ? repaired : `${task.prompt}\n${repaired}`;
      finalEval = await runPythonTest(code, `${task.test}${checkCall}`);
    }

    results.push({
      taskId: task.task_id,
      passAt1: pass1.ok,
      closedLoopPassed: finalEval.ok,
      attempts,
      durationMs: Date.now() - t0,
      sha256: crypto.createHash('sha256').update(code).digest('hex').slice(0, 16),
      error: errorNote,
    });
    console.log(`  [${task.task_id}] pass@1=${pass1.ok ? 'PASS' : 'FAIL'} | closedLoop=${finalEval.ok ? 'PASS' : 'FAIL'} (${attempts} attempt(s))${errorNote ? ' [' + errorNote + ']' : ''}`);
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    endpoint: opts.baseUrl,
    model: opts.model,
    totalTasks: results.length,
    passAt1Count: results.filter((r) => r.passAt1).length,
    closedLoopCount: results.filter((r) => r.closedLoopPassed).length,
    results,
  };
  await fs.writeFile(path.resolve(process.cwd(), opts.outFile), JSON.stringify(summary, null, 2), 'utf-8');
  console.log(`\nSaved report -> ${opts.outFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
