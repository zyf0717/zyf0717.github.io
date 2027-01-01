---
hard51_charts: true
title: "One Slot, Concurrent Agents: 96.4% More Trials per Hour on HARD-51"
date: 2026-12-18 01:20:00 +0800
tags: [agentic-ai, local-llms, qwen4-35b-a3b, swe-bench-pro-v2, hard-51, strata, rtx-4070-ti]
description: "With Qwen4-35B-A3B on an RTX 4070 Ti, four Harbor workers sharing one Strata slot completed 96.4% more HARD-51 trials per hour than one worker. Slot utilization more than doubled from 38.6% to 85.2%."
---

In my previous [HARD-51 evaluation]({% post_url 2026-12-12-qwen4-35b-a3b-hard51 %}), I found that running trials one at a time left the inference slot idle between requests. I repeated the benchmark at `high` and `xhigh` with two concurrent Harbor workers (C2) sharing a single Strata inference slot. At both settings, C2 completed substantially more trials per hour than a single worker (C1).

I wanted to see how much more throughput I could get from the same slot with three (C3) or four concurrent Harbor workers (C4). For this follow-up, all four configurations were tested under otherwise matching offline conditions. Throughput was measured in completed trials per hour, *regardless* of whether they passed or failed.

> **TL;DR**: With Qwen4-35B-A3B on an RTX 4070 Ti, four Harbor workers sharing one Strata inference slot completed **96.4% more HARD-51 trials per hour** than one worker (12.77 versus 6.50). Slot utilization more than doubled from **38.6% to 85.2%**.

## Key Features

Coding agents only need inference intermittently. At C1, if an agent spends a minute running a test suite, the slot sits idle for that entire minute. With two or more workers, another agent can use the slot while the tests run.

Multiple Harbor workers can submit inference requests concurrently. If the slot is busy, new requests are queued until it becomes available. [Strata request queue](https://github.com/Niko1221/Strata/blob/v0.2.30/docs/BATCHING.md)

Strata can keep each agent's context in its conversation cache while the others use the slot. When the first agent returns with its test output, only the new tokens need to be prefilled if the previous context is still cached. This avoids the cost of a full cold prefill when switching between trials. [Strata conversation cache](https://github.com/Niko1221/Strata/blob/main/docs/DETAILS.md#conversation-cache) · [EfficientAgent paper](https://arxiv.org/abs/2609.33762)

It also helps that Strata can rebuild the DFlash2 draft model's context window from its log, allowing speculative decoding to resume when switching between trials. [DFlash2 window reconstruction](https://github.com/Niko1221/Strata/blob/v0.2.30/engine/include/strata/core/dflash2.hpp#L98-L110)

## Experimental Setup

I varied the number of concurrent Harbor workers from C1 to C4 and fixed reasoning effort at `high`. The same [51 SWE-bench Pro V2 tasks](https://github.com/scaleapi/SWE-bench_Pro-os/blob/66f92766bba642462d4bbe5479e83f91f9211862/v2/hard51_ids.txt) were queued in the same order for each run, with one trial per task. As each worker finished a trial, it picked up the next task in the queue.

To reduce variability from downloads, I served the task images from a local Docker registry. The same [offline mini-swe-agent bundle](https://github.com/zyf0717/agent-evals/blob/ab478707d7fcf6e72d67d4bb10036d6ad81a01a3/docs/runner-setup.md#offline-mini-swe-agent) was mounted read-only in each container. Harbor restricted the agent's network access to the local model relay.

| Setting | Value |
| --- | --- |
| Hardware | Beelink GTi13 with an Intel Core i9-13900HK, 64 GB of RAM and an RTX 4070 Ti (12 GB of VRAM) |
| Model and server | Qwen4-35B-A3B (`UD-IQ4_XS`, revision `3260a77`) on Strata `0.1.79` with DFlash2 and suffix lookup |
| Context and cache | 262,144-token context, INT8 KV cache and a four-entry conversation cache with an 11,520 MiB budget |
| Agent and harness | mini-swe-agent `2.4.6`, LiteLLM `1.108.18` and Harbor `0.27.0` with Docker |
| Sampling | `temperature=1.0`, `top_p=0.95`, `top_k=20`, `min_p=0.0`, `presence_penalty=0.0`, `repetition_penalty=1.0`, `preserve_thinking=true` |
| Per-trial limits | 125 minutes of agent time, uncapped steps and cost, one CPU and 4 GiB of RAM (8 GiB for Element Web `66d0b318`) |

## Results

### Throughput and slot utilization

Throughput rose by **96.4%**, from **6.50 trials per hour** at C1 to **12.77** at C4. Measured from the first trial dispatch to the last completion, the HARD-51 run took **3h 59m 35s** at C4, down from **7h 50m 31s** at C1.

{% include hard51-chart.html file="qwen4-llm-timeline.html" height=420 title="LLM utilization by worker count on HARD-51" %}

The heatmap shows the share of each 30-second interval Strata spent on prefill and decoding. As more workers shared the slot, one agent could use it while others ran tools. Over the full run, the slot was busy **85.2%** of the time at C4, up from **38.6%** at C1.

Fresh prefill was slowest at C3 (879.3 tok/s). It recovered by 4.7% at C4 but was still **19.3% slower** than at C1. Decode speed fell with each additional worker, down **4.5%** overall.

Compared with C1, Strata spent an extra 6m 17s on prefill and 16m 04s on decoding at C4. Those extra 22m 21s were more than offset by the drop in idle time from 4h 48m 43s to 35m 25s.

### Time per trial
{: #time-per-task}

At C4, the full run took about half as long as at C1, but the average trial took almost twice as long. Trial time was measured from dispatch to completion. Queue time was the total time each trial's inference requests spent waiting for the slot.

| Run | Trials/hour | Slot busy | Mean trial time | Mean queue time per trial |
| --- | ---: | ---: | ---: | ---: |
| C1 | 6.50 | 38.6% | 9m 13s | <1s |
| C2 | 8.73 | 56.0% | 13m 30s | 1m 31s |
| C3 | 11.25 | 74.9% | 15m 26s | 4m 01s |
| C4 | 12.77 | 85.2% | 18m 20s | 6m 43s |

At C4, all four Harbor workers spent more time waiting for the inference slot than using it.

{% include hard51-chart.html file="qwen4-worker-timeline.html" height=680 title="HARD-51 worker timelines by evaluation phase" %}

Moving from C3 to C4 shortened the full run by **32m 21s**. Mean trial time increased by **2m 54s**, and additional queueing accounted for **2m 42s** of that increase.

### Workload comparability

To check whether the faster runs involved less work, I compared inference requests, fresh input tokens, generated tokens and tool results across all four runs. Inference requests varied the most, with the highest count **7.2%** above the lowest. Even the smallest throughput gain from adding a worker was **13.5%**, from C3 to C4.

| Metric | C1 | C2 | C3 | C4 |
| --- | ---: | ---: | ---: | ---: |
| **Trials/hour** | **6.50** | **8.73** | **11.25** | **12.77** |
| Inference requests | 2,783 | 2,982 | 2,950 | 2,826 |
| Fresh input tokens | 1,822,990 | 1,820,214 | 1,841,281 | 1,817,774 |
| Generated tokens | 1,511,962 | 1,592,495 | 1,585,161 | 1,592,906 |
| Tool results | 3,340 | 3,529 | 3,551 | 3,434 |
| Fresh prefill (tok/s) | 1,141.7 | 1,005.7 | 879.3 | 920.8 |
| Decode (tok/s) | 162.4 | 159.8 | 156.6 | 155.0 |

I took request counts, token counts and timings from Strata's logs and counted tool results in the saved mini-swe-agent trajectories. Strata reused 98.6–98.7% of prompt tokens in each run. These cached tokens were excluded from the fresh input totals.

For each run, I divided total fresh input tokens by time spent on prefill and total generated tokens by time spent decoding. Queue time was excluded from both rates. Changes between runs were calculated before rounding.

| Metric | C1 → C2 | C2 → C3 | C3 → C4 |
| --- | ---: | ---: | ---: |
| **Trials/hour** | **+2.22 (+34.2%)** | **+2.53 (+28.9%)** | **+1.52 (+13.5%)** |
| Inference requests | +199 (+7.2%) | −32 (−1.1%) | −124 (−4.2%) |
| Fresh input tokens | −2,776 (−0.2%) | +21,067 (+1.2%) | −23,507 (−1.3%) |
| Generated tokens | +80,533 (+5.3%) | −7,334 (−0.5%) | +7,745 (+0.5%) |
| Tool results | +189 (+5.7%) | +22 (+0.6%) | −117 (−3.3%) |
| Fresh prefill (tok/s) | −136.1 (−11.9%) | −126.3 (−12.6%) | +41.5 (+4.7%) |
| Decode (tok/s) | −2.5 (−1.6%) | −3.2 (−2.0%) | −1.6 (−1.0%) |

C2 and C3 had the most similar workload counts. Each changed by at most 1.2%, yet C3 completed 28.9% more trials per hour.

### Sustained output vs multi-slot

I repeated the four-worker run on my Evo-X2, where Halogen `0.23.5` served Qwen4-35B-A3B (`HT4`) across four inference slots. I kept reasoning effort at `high` and queued the same 51 tasks in the same order as on my GTi13.

{% include hard51-chart.html file="c4-output-timeline.html" height=350 title="Qwen4-35B-A3B output tokens per second on HARD-51 with four workers sharing one Strata slot or using four Halogen slots" %}

The two timelines looked much more alike than I expected. To compare utilization, I counted a system as busy whenever at least one slot was prefilling or decoding.

With four agents on each system, Strata was busy **85.2%** of the time with one slot, compared with an estimated **83.0%** for Halogen with four. The runs differed by just **2.2 percentage points** in utilization and **13m 46s** in wall time.

## Limitations

With only one complete run per worker count on the GTi13, I could not estimate how much throughput would vary between runs at the same concurrency. The two systems also differed in hardware, inference engine and quantization, so the comparison with the Evo-X2 cannot isolate the effect of slot count.

The agent took different paths across trials, making it harder to isolate the effect of concurrency on trial duration. C2 and C3 differed by just two passes (37 versus 35), yet 12 of 51 verdicts changed (seven from pass to fail, five from fail to pass). Greedy decoding could have reduced this variability, but I retained Qwen’s recommended sampling settings for thinking mode.

Even for tasks the agent solved every time, the amount of work varied greatly from trial to trial. On Proton Mail WebClients `5f0745dd`, the agent generated 32,689 tokens over 64 turns and made 84 tool calls at C2. At C3, it generated 39,534 tokens over 119 turns and made 142 tool calls. That's 6,845 more tokens on one task, even though C3 generated 7,334 fewer tokens across the full run.

Running more workers concurrently could also have increased contention for CPU time, memory bandwidth and disk I/O. I did not measure contention for these resources and assumed that none of them limited throughput any more at C2 through C4 than at C1.

## Conclusion

On HARD-51, four Harbor workers sharing a single Strata inference slot completed **96.4% more trials per hour** than one worker. Although prefill and decoding both slowed down, slot utilization rose from 38.6% with one worker to 85.2% with four.

Therefore, for unattended batch evaluations on this machine, I would favour higher concurrency, even if it meant longer average trial times.
