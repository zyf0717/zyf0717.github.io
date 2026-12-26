---
title: "Muse Glimmer 1.5 30B matches Mistral 5 Nano on HARD-51 with 56% fewer output tokens"
date: 2026-12-26 15:45:00 +0800
tags: [agentic-ai, local-llms, muse-glimmer-1.5-30b, mistral-5-nano, swe-bench-pro-v2, hard-51, gufo, basalt, strix-halo, rtx-5060-ti]
description: "At `xhigh` reasoning effort, Muse Glimmer 1.5 30B (INT4) and Mistral 5 Nano (MXFP4) each passed 133 of 153 HARD-51 trials (86.93%). Glimmer used 56.04% fewer output tokens."
hard51_charts: true
---
Mistral AI released [Mistral 5 Nano](https://mistral.ai/news/mistral-5/) in public preview on 17 December 2026, and Meta released [Muse Glimmer 1.5 30B](https://research.meta.ai/blog/muse-glimmer-1-5) on 18 December 2026.

And of course, given my access to a 128 GB Strix Halo system and various CUDA GPU setups, I had to put the Q4 quantized versions of them through the [SWE-bench Pro V2 HARD-51 tasks](https://github.com/scaleapi/SWE-bench_Pro-os/blob/66f92766bba642462d4bbe5479e83f91f9211862/v2/hard51_ids.txt), if only to see how their results compare with those previously obtained for [Qwen3.8-Flash-Next]({% post_url 2026-11-28-qwen3.8-flash-next-hard51 %}) and [Qwen4-35B-A3B]({% post_url 2026-12-12-qwen4-35b-a3b-hard51 %}).

**TL;DR**: Muse Glimmer 1.5 30B (INT4) and Mistral 5 Nano (MXFP4) each passed **86.93%** of trials (133/153) across three HARD-51 runs at `xhigh` reasoning effort, but Glimmer used **56.04% fewer output tokens** than Mistral.

## HARD-51 Results Comparison

{% include hard51-chart.html file="snapshots/hard51-2026-12-26-report/cumulative.html#embed-summary" title="HARD-51 cumulative results as of 26 December 2026" %}

Each run covers the same 51 tasks, with one trial per task. A few things stand out from the pooled results above.

- At its default reasoning effort (`xhigh`), Glimmer tied for the highest score and used the fewest output tokens per trial of any model I tested at that setting.
- Mistral 5 Nano at `xhigh` matched Glimmer’s score and beat both Qwen models, but used more than twice as many output tokens as Glimmer.
- Mistral 5 Nano at its default (`high`) is still very capable. At 81.18% it is only slightly behind all the evaluated models at `xhigh`.

Across six runs at `xhigh`, Glimmer and Mistral collectively solved 50 of the 51 tasks at least once. On 35 of those tasks, both models passed every trial.

<details class="post-disclosure" id="score-variability" markdown="1">
<summary><h3>Score variability and benchmark <span class="disclosure-end">saturation</span></h3></summary>

{% include hard51-chart.html file="snapshots/hard51-2026-12-26-report/cumulative.html#embed-leaderboard" height=540 title="HARD-51 leaderboard as of 26 December 2026" %}

Across the six combinations of model and reasoning effort I’ve tested so far, both the range and the variance of run-to-run scores tend to decrease as the average score rises. Qwen4-35B-A3B at `high` passed between 30 and 41 trials per run over 20 runs. At `xhigh`, Glimmer and Mistral each passed between 43 and 45 trials per run, though I only ran each model three times at that setting.

Perhaps we’re beginning to see signs of benchmark saturation, with most HARD-51 tasks no longer posing much of a challenge for the more capable models at their maximum reasoning effort.

</details>

<details class="post-disclosure" id="repository-and-task-comparison" markdown="1">
<summary><h3>Repository and task-level <span class="disclosure-end">comparison</span></h3></summary>

{% include hard51-chart.html file="snapshots/hard51-2026-12-26-report/cumulative.html#embed-repositories" title="HARD-51 repository outcomes as of 26 December 2026" %}

At `xhigh`, Mistral passed all three trials on Ansible `b748ede`, while Glimmer failed all three. The reverse was true for Flipt `c188284`. With only three trials per model on each task, however, neither difference was statistically significant (Fisher’s exact test, *p* = 0.10).

Teleport `7744f72` was the only task that neither model solved in any of the six runs.

</details>

## Efficiency

Averaged over the three `xhigh` runs, Glimmer used fewer output tokens than Mistral on [**all 51 tasks**](https://yifei.sg/agent-evals/snapshots/hard51-2026-12-26-report/cumulative.csv). On **48 of the 51 tasks**, even Glimmer’s most token-intensive trial used fewer output tokens than Mistral’s least token-intensive trial.

| Metric | Glimmer | Mistral | Δ vs. Mistral |
| --- | ---: | ---: | ---: |
| Model calls per trial | 54.7 | 65.5 | −16.45% |
| Output tokens per call | 574 | 1,091 | −47.38% |
| Output tokens per trial | 31,437 | 71,512 | −56.04% |
| Output tokens per passing trial | 29,901 | 69,945 | −57.25% |

Glimmer’s token savings came from both fewer agent turns and shorter responses, with shorter responses accounting for the larger share.

Even on the 35 tasks that both models solved in all three runs, Glimmer averaged 28,399 output tokens per trial, **57.07% fewer** than Mistral’s 66,145.

## Throughput

| Metric | Glimmer · Gufo | Mistral · Basalt |
| --- | ---: | ---: |
| Trials per active hour | **6.25** | **4.81** |
| Average active time per run | 8h 10m | 10h 36m |
| Output tokens/s over active trial time | 54.57 | 95.58 |
| Prefill speed (uncached tokens/s) | 469.06 | 922.11 |
| Combined decode speed (tokens/s) | ≈74.9 | 117.09 |
| Average active inference slots (utilization) | 2.54 (63.46%) | 0.96 (96.42%) |

I used [four concurrent Harbor workers]({% post_url 2026-12-18-one-slot-concurrent-agents %}) for both models. On my 128 GB Strix Halo machine, Gufo 0.44.0 served Glimmer (INT4) with one inference slot per worker. On the RTX 5060 Ti (16 GB), all four workers shared a single Basalt 0.11.0 slot for Mistral (MXFP4). The hardware, serving engine and configurations differed considerably, so throughput differences cannot be attributed to models themselves.

<details class="post-disclosure" id="throughput-methodology" markdown="1">
<summary><h3>How I measured <span class="disclosure-end">throughput</span></h3></summary>

I pooled all three `xhigh` runs per model. For prefill speed, I divided the number of uncached prompt tokens by the total reported prefill time. Gufo reused 98.18% of prompt tokens from cache and Basalt reused 98.46%.

For Basalt’s decode speed, I divided total output tokens by the sum of the reported decode times. For Gufo, I matched all 8,376 requests to the server logs, counted overlapping requests only once from admission to completion, then subtracted the time spent on prompt processing. Gufo’s combined decode speed is an estimate because the remaining time includes scheduling and cache overhead.

To calculate the average number of busy slots, I summed the reported prefill and decode times across all requests and divided by active trial time. For the utilization percentages, I divided the unrounded average by the number of inference slots available to each engine (four for Gufo and one for Basalt).

</details>

<details class="post-disclosure" id="basalt-community-benchmarks" markdown="1">
<summary><h3>Mistral 5 Nano on <span class="disclosure-end">three GPUs</span></h3></summary>

My HARD-51 decode rate of 117 tokens/s on the RTX 5060 Ti was much closer to the conversational and prose results in the Basalt community benchmark than to the overall rate of 263.9 tokens/s. I ran the same `community-1` preset with Mistral 5 Nano (MXFP4) on three machines. All figures below are decode speeds in tokens/s.

| GPU | Conversation | Structured output | Prose | Overall |
| --- | ---: | ---: | ---: | ---: |
| [RTX 4070 Ti, 12 GB](https://github.com/KurrynDev13/Basalt-Ada/pull/174) | 107.9 | 325.7 | 109.4 | 219.1 |
| [RTX 5060 Ti, 16 GB](https://github.com/jesdga95/basalt/pull/4169) | 111.4 | 470.1 | 112.1 | 263.9 |
| [RTX 5080, 16 GB](https://github.com/jesdga95/basalt/pull/4179) | 193.3 | 824.7 | 208.6 | 469.2 |

I used Basalt-Ada on the RTX 4070 Ti and Basalt on the other two machines. Structured output pushed up the overall rate on all three. On the RTX 5060 Ti, for instance, the model accepted 97.1% of draft tokens for structured output, compared with 54.2% for conversation and 52.1% for prose.

</details>

On my hardware, Glimmer’s token savings more than made up for its slower decode speed. Both models passed 133 trials, giving me **5.43 passes per active hour** with Glimmer and **4.18** with Mistral, including time spent on failed trials.

## Conclusion

What impressed me about Mistral 5 Nano (MXFP4) was how well it ran on a 16 GB RTX 5060 Ti. Its [mixture-of-experts architecture](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) activates just 6.7 billion of its 95.2 billion parameters per token, and it sustained 117 tokens/s during this benchmarking exercise.

With four agents running concurrently, Glimmer matched Mistral’s HARD-51 score while using less than half as many output tokens. On my hardware, that saved me an average of 2 hours and 26 minutes of active time per run. For my own coding work, I’ll most likely replace Qwen3.8-Flash-Next with Muse Glimmer 1.5 30B (INT4) as the default model on my 128 GB Strix Halo.
