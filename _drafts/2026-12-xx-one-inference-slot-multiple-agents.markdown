---
title: "One Inference Slot, Multiple Agents"
date: 2026-12-XX XX:XX:00 +0800
tags: [agentic-ai, local-llms, qwen4-35b-a3b, swe-bench-pro-v2, hard-51, strata, rtx-4070-ti]
description: "How many HARD-51 tasks per hour can Qwen4-35B-A3B complete when one to four Harbor workers share a single Strata inference slot on an RTX 4070 Ti?"
---

In my previous [HARD-51 evaluation]({% post_url 2026-12-12-qwen4-35b-a3b-hard51 %}), executing tasks sequentially left inference capacity on the table. So as part of the evaluation, I also ran the benchmark once at `high` and once at `xhigh` with 2 Harbor concurrent workers (C2) sharing only one Strata inference slot. Compared with their otherwise identially configured single-worker (C1) counterparts, both runs achieved approximately 56% higher end-to-end task throughput.

As a follow-up, I ran a series of C1 to C4 evaluations, under controlled offline conditions, to find out how end-to-end task completion scales with concurrency.

## Key Features

Sharing a single inference slot works particularly well for coding agents because they only need inference intermittently. For example, if an agent spends a minute running a test suite at C1, the inference slot sits idle for that entire minute. At C2 or more, the other agent(s) can make use of the slot in the meantime.

This also means that Strata's request queue is a necessary feature, allowing multiple Harbor workers to submit inference requests concurrently, even though the inference slot can serve only one request at a time. [Strata request queue](https://github.com/Niko1221/Strata/blob/v0.2.30/docs/BATCHING.md)

In terms of context-switching, Strata can keep each agent's context in its conversation cache while the others use the slot. When the first agent gets its turn again, Strata can reuse the cached context and prefill only the new tokens, including the test output. This avoids the substantial cost of a full cold prefill when switching between tasks. [Strata conversation cache](https://github.com/Niko1221/Strata/blob/main/docs/DETAILS.md#conversation-cache) · [EfficientAgent paper](https://arxiv.org/abs/2609.33762)

It also helps that Strata can rebuild the DFlash2 draft model's context window from its log, allowing speculative decoding to resume when switching between tasks. [DFlash2 window reconstruction](https://github.com/Niko1221/Strata/blob/v0.2.30/engine/include/strata/core/dflash2.hpp#L98-L110)

## Experimental Setup

For this follow-up, I varied the number of concurrent Harbor workers from one (C1) to four (C4) and fixed reasoning effort at `high`. I queued the same [51 SWE-bench Pro V2 tasks](https://github.com/scaleapi/SWE-bench_Pro-os/blob/66f92766bba642462d4bbe5479e83f91f9211862/v2/hard51_ids.txt) in the same order for each run, with one trial per task. As each worker finished a trial, it picked up the next task in the queue.

To reduce variability from downloads, I served the task images from a local Docker registry and mounted the same [offline mini-swe-agent bundle](https://github.com/zyf0717/agent-evals/blob/ab478707d7fcf6e72d67d4bb10036d6ad81a01a3/docs/runner-setup.md#offline-mini-swe-agent) read-only in each container. Harbor restricted the agent's network access to the local model relay.

| Setting | Value |
| --- | --- |
| Hardware | Beelink GTi13 with an Intel Core i9-13900HK, 64 GB of RAM and an RTX 4070 Ti (12 GB of VRAM) |
| Model and server | Qwen4-35B-A3B (`UD-IQ4_XS`, revision `3260a77`) on Strata `0.1.79` with DFlash2 and suffix lookup |
| Context and cache | 262,144-token context, INT8 KV cache and a four-entry conversation cache with an 11,520 MiB budget |
| Agent and harness | mini-swe-agent `2.4.6`, LiteLLM `1.108.18` and Harbor `0.27.0` with Docker |
| Sampling | `temperature=1.0`, `top_p=0.95`, `top_k=20`, `min_p=0.0`, `presence_penalty=0.0`, `repetition_penalty=1.0`, `preserve_thinking=true` |
| Per-task limits | 125 minutes of agent time, uncapped steps and cost, one CPU and 4 GiB of RAM (8 GiB for Element Web `66d0b318`) |

# Results
