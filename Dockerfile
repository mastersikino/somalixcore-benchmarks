FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-minimal \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
COPY package.json ./
COPY runner ./runner
COPY datasets ./datasets
COPY BENCHMARK_SCORECARD.md latest-benchmark-report.json ./

RUN useradd -m -u 10001 somalix && chown -R somalix:somalix /workspace
USER somalix

ENTRYPOINT ["node", "runner/eval_openai_harness.mjs"]
CMD ["--dataset", "datasets/humaneval_sample.jsonl", "--max-retries", "2"]
