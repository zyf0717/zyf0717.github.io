---
plotly: true
title: "Qwen4-35B-A3B with an RTX 4070 Ti: HARD-51 and inference performance"
date: 2026-12-XX XX:XX:00 +0800
tags: [agentic-ai, local-llms, qwen4-35b-a3b, swe-bench-pro-v2, strata, rtx-4070-ti]
description: "On a Beelink GTi13 with an RTX 4070 Ti, Qwen4-35B-A3B (UD-IQ4_XS) solved 41/51 HARD-51 tasks at high and 42/51 at xhigh. Strata decoded at 128.5 and 123.3 tokens/s, respectively."
---

I used Strata to run Qwen4-35B-A3B (UD-IQ4_XS) on my Beelink GTi13 with 64 GB of RAM and an RTX 4070 Ti. It passed 41 of 51 SWE-bench Pro V2 HARD-51 tasks at `high`, and 42 at `xhigh`. Strata decoded at 128.5 and 123.3 tokens/s, respectively, both with suffix lookup drafting but without MTP.

Qwen4-35B-A3B is the first model in the Qwen4 family released with open weights. I wanted to see how it compared with Halogen Qwen3.8-Flash-Next and how fast it ran on this machine during the same coding tasks. [Qwen model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [Release coverage](https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b)

## HARD-51 Score and Inference Throughput

| Metric | `high` (default) | `xhigh` |
| --- | ---: | ---: |
| Tasks passed | **41/51 (80.39%)** | **42/51 (82.35%)** |
| Mean agent execution time | 9m 30s | 18m 58s |
| Mean model calls per task | 53.6 | 84.5 |
| Mean output tokens per task | 29.0k | 64.7k |
| Fresh prefill throughput (tokens/s) | 1,170 | 1,204 |
| Decode throughput (tokens/s) | 128.5 | 123.3 |

I scored one attempt per task at each effort level (51 graded trials per setting). Agent execution time excludes container setup and verification. The full evaluation plan calls for three attempts per task. [Evaluation plan](https://github.com/zyf0717/agent-evals/blob/main/records/effort-ab-20261206.md)

## Inference Performance

| Setting | Value |
| --- | --- |
| Hardware | Beelink GTi13 running Ubuntu 26.04 LTS with an Intel Core i9-13900HK, a GeForce RTX 4070 Ti (12 GB), and 64 GB of DDR5-5200 RAM (2 × 32 GB) |
| Model and server | Strata engine `0.1.75.1` (Linux x86-64, CUDA 13), serving `qwen4-35b-a3b-ud-iq4_xs` |
| Context and scheduling | 262,144-token server context, one inference slot |
| Speculative decoding | Suffix lookup |
| Sampling | Temperature `1.0`, `top_p=0.95`, `top_k=20`, `min_p=0.0`, presence penalty `0.0`, repetition penalty `1.0` |
| Reasoning | Default `high` and explicit `xhigh`, with `preserve_thinking=true` in both model receipts |

I pooled the Strata timings recorded by mini-swe-agent for the 51 final graded attempts at each setting. Prefill throughput divides total fresh prompt tokens by total server prefill time. Decode throughput divides total output tokens by total server decode time. The medians are taken across recorded requests. [Aggregation script](https://github.com/zyf0717/agent-evals/blob/1e203148f91fc1cb52fc4e667661c935c75fa5bb/scripts/aggregate_hard51.py#L162) · [Qwen4-35B-A3B thinking settings](https://huggingface.co/Qwen/Qwen4-35B-A3B#thinking-control)

| Metric | `high` (default) | `xhigh` |
| --- | ---: | ---: |
| Recorded model requests | 2,733 | 4,307 |
| Total output tokens | 1,477,382 | 3,297,850 |
| Fresh prefill throughput (tokens/s) | 1,170 | 1,204 |
| Decode throughput (tokens/s) | 128.5 | 123.3 |
| Median total prompt tokens per request, including cached tokens | 41,569 | 81,845 |
| Median fresh prompt tokens per request | 188 | 368 |
| Median output tokens per request | 182 | 275 |
| Prompt tokens reused from cache | 98.57% | 98.97% |
| Suffix lookup draft acceptance | 48.29% | 44.63% |
| Native Multi-Token Prediction (MTP) layer loaded | No | No |

Note: The Strata launcher reported `Drafting: MTP` during the benchmark. The engine started with `--spec 2` and used suffix lookup alone (i.e. no MTP drafting) in both runs.

*Compared with suffix lookup alone, decode throughput rose by about 18% with Qwen’s latest MTP properly enabled ([`e45bb95`](https://huggingface.co/Qwen/Qwen4-35B-A3B/commit/e45bb9529f2e6c3f4c2c91984926a3e1619f296d)) and 27% with [DFlash2](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2).*

## HARD-51 Evaluation

I ran the same 51 SWE-bench Pro V2 HARD-51 tasks as in the Halogen Flash Next runs. As before, mini-swe-agent generated patches, and Scale's verifier graded them against the required tests. Both runs used benchmark revision `66f92766bba642462d4bbe5479e83f91f9211862`. [Previous Halogen Flash Next runs]({% post_url 2026-11-28-qwen3.8-flash-next-hard51 %}) · [SWE-bench Pro dataset](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro) · [Pinned task list](https://github.com/scaleapi/SWE-bench_Pro-os/blob/66f92766bba642462d4bbe5479e83f91f9211862/v2/hard51_ids.txt) · [Evaluation scripts](https://github.com/zyf0717/agent-evals)

| Setting | Value |
| --- | --- |
| Harness | Harbor `0.27.0` and mini-swe-agent `2.4.6` in Docker, with LiteLLM pinned to `1.108.18` |
| Task resources | 1 vCPU and 4 GiB of memory per task spec. Element Web `66d0b31` used an 8 GiB override at `xhigh`. |
| Agent timeout | 125 minutes per trial |

## HARD-51 Task Outcomes

Seven verdicts flipped between `high` and `xhigh`. Four tasks went from fail to pass and three went from pass to fail, for a net gain of one pass.

{% include hard51-repositories.html model="qwen4" %}

| Verdict change | Tasks |
| --- | --- |
| Fail → pass (4) | Ansible `d72025b`, Element Web `772df30`, OpenLibrary `6e889f4` and `7cbfb81` |
| Pass → fail (3) | Element Web `66d0b31`, OpenLibrary `b67138b`, qutebrowser `c09e143` |

## Harness Failures and Recovery

- **Unscored attempts at `high`.** I reran seven tasks with infrastructure errors to obtain final grades.
- **Nonzero agent exit at `high`.** On Teleport `1316e67`, the agent exited with code `143`. Its patch passed all five required tests, so I counted it as a pass.

## Limitations

The inference timings reflect serial agent runs that reused most of their prompt tokens. Cold-prompt prefill and concurrent serving would need separate measurements.

Harbor graded all 51 tasks at each effort level in their agent containers and limited agent network access to the local Strata relay. [Scale's locked evaluation protocol](https://github.com/scaleapi/SWE-bench_Pro-os/blob/66f92766bba642462d4bbe5479e83f91f9211862/v2/README.md#the-locked-protocol)

Scale sets a 50-minute agent budget per task whereas I allowed up to 125 minutes per trial. The longest agent execution at `high` was 43m 50s. At `xhigh`, Element Web `66d0b31` was the only task to exceed 50 minutes of agent execution, at 68m 07s (70m 24s end to end) and failed anyway.

Scale uses a 250-turn cap for its uncapped-cost leaderboard runs, whereas I disabled this cap. Turns out the most model calls mini-swe-agent made in a task was 143 at `high` and 166 at `xhigh`. [HARD-51 leaderboard methodology](https://labs.scale.com/leaderboard/swe_bench_pro_public_v2?tab=hard)

## Leaderboard Context

Scale uses its own evaluation protocol, and its published scores include multiple agent harnesses. [Scale’s HARD leaderboard](https://labs.scale.com/leaderboard/swe_bench_pro_public_v2?tab=hard)

{% include hard51-leaderboard.html show_qwen4=true %}

Halogen Flash Next averaged 43.3 passes out of 51 across three runs, slightly ahead of Qwen4-35B-A3B. Each model solved tasks the other missed. [Halogen Flash Next run results]({% post_url 2026-11-28-qwen3.8-flash-next-hard51 %})

<details class="post-disclosure" id="failure-review" markdown="1">
<summary><h2>Per-task failure <span class="disclosure-end">details</span></h2></summary>

| Task | Failed at | What failed |
| --- | --- | --- |
| Ansible `40ade1f` | `high`, `xhigh` | `mount_facts` tests for `mount` output parsing and mount generation failed at both settings. The missing-binary test also failed at `high`. |
| Ansible `d72025b` | `high` | Three of five NX-OS interface tests failed. |
| Ansible `de5858f` | `high`, `xhigh` | Nine Galaxy API tests failed, covering missing or invalid cache contents, world-writable cache handling, and cache clearing. |
| Element Web `66d0b31` | `xhigh` | Voice broadcast playback reported `1` where the test expected `"playing"`. It passed 62 of 63 required tests. |
| Element Web `772df30` | `high` | Seven required tests failed across the device panel, device tiles and multi-select session management. |
| Flipt `c188284` | `high`, `xhigh` | None of the six required tests ran. At `high`, an AWS SDK `AuthorizationData` value was assigned to a pointer variable, causing a compile error. At `xhigh`, Go could not resolve the requested AWS SDK ECR module version. |
| OpenLibrary `322d7a4` | `high`, `xhigh` | The Solr update omitted the author key when processing a deletion. |
| OpenLibrary `6e889f4` | `high` | The language lookup raised `LanguageNoMatchError` for `Dorerin Ingerand`, which the test expected to resolve to `eng`. |
| OpenLibrary `7cbfb81` | `high` | All four observation persistence tests failed, covering synchronisation, deduplication, and scoping by work and patron. |
| OpenLibrary `b67138b` | `xhigh` | Three binary MARC parsing tests produced incorrect `other_titles` values for records with alternate scripts. |
| Proton Mail WebClients `e65cc5f` | `high`, `xhigh` | Jest could not find `message-item` in the test that checks whether the mailbox waits for pending API actions before displaying messages. |
| qutebrowser `c09e143` | `xhigh` | The Qt process object survived after the subprocess exited, and the cleanup test timed out after one second. |
| Teleport `7744f72` | `high`, `xhigh` | The patch passed `uint16` values to fields expecting `netlink.HeaderType`. The package failed to compile before `TestSendEvent` could run. |

</details>

## Conclusion

On HARD-51, `xhigh` nearly doubled Qwen4-35B-A3B’s mean agent execution time per task, from 9m 30s to 18m 58s, for a net gain of one pass. It generated 2.23 times as many tokens, while decode throughput fell by about 4%. I would recommend sticking with `high` for everyday use.

Q4 2026 has been rather exciting for local model hosting, and I am already looking forward to seeing how a Flash-Next-class model in the Qwen4 family performs.
