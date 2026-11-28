---
layout: post
title:  "Halogen Flash Next on Strix Halo: 44/51 on SWE-bench Pro HARD-51"
date:   2026-11-28 22:00:00 +0800
categories: jekyll update
tags: [agentic-ai]
description: "Halogen Flash Next resolved 44 of 51 SWE-bench Pro V2 HARD-51 tasks on a single Strix Halo machine running up to three trials at a time."
---

I wanted to see how many of the 51 SWE-bench Pro V2 HARD-51 tasks Halogen Flash Next could solve with several coding agents running at once. On a single AMD Ryzen AI Max+ 395, I ran the model server alongside 2-3 mini-swe-agent trials at a time. The tasks came from open-source pull requests, and the patches were graded with [hidden tests](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro).

Verdict: **44 of 51 tasks (86.27%)** passed.

For reference, currently Inkling 2 Small (86.27%) and GPT-5.6 Terra (86.30%) were both listed eighth on [Scale’s HARD leaderboard](https://labs.scale.com/leaderboard/swe_bench_pro_public_v2?tab=hard). Interestingly, GPT-5.6 Sol (82.40%) and Claude Sonnet 5.5 (70.59%) were both not as performant.

{% include halogen-flash-next-hard51.html %}

## Runtime Settings

The scripts for the local run are in [agent-evals](https://github.com/zyf0717/agent-evals).

| Setting | Value |
| --- | --- |
| Hardware | One AMD Ryzen AI Max+ 395 with Radeon 8060S, running Ubuntu |
| Model and server | `halogen-qwen3.8-flash-next`, Halogen API and engine `0.20.7` |
| Context and inference | 262,144 tokens per slot, four slots, INT8 KV cache, MTP drafting enabled, prompt cache enabled in mode `2` |
| Sampling | Temperature `1.0`, `top_p=0.95`, `top_k=20`, `min_p=0.0`, presence penalty `0.0`, repetition penalty `1.0` |
| Reasoning | `xhigh`, with `preserve_thinking=true` in the recorded model settings |
| Output budget | 16,384 tokens by default, 65,536-token server cap, no per-request override |
| Harness | Harbor `0.27.0` and mini-swe-agent `2.4.6`. Rootless Podman for most runs, rootful Docker for two OpenLibrary tasks. |
| Task resources | 1 vCPU and 4 GiB of memory per task spec. One task was run at 8 GiB. |
| Scheduling | Concurrency of 2–3 trials before the final serial recovery |
| Benchmark revision | SWE-bench Pro V2 HARD-51, all 51 task IDs from `66f92766bba642462d4bbe5479e83f91f9211862` |

## Harness Failures and Recovery

Harbor read a Podman Compose warning as part of the package-manager name. The agent toolchain was installed on all six original Ansible images once `PODMAN_COMPOSE_WARNING_LOGS=false` was set. Before the fix, **five counted Ansible passes** came from temporary images with the toolchain already installed.

Seven agents crashed in native code with LiteLLM `1.111.0`. LiteLLM was pinned to `1.108.18` via `UV_CONSTRAINT` in Compose. Six retries passed and one failed.

The GOST sidecar timed out while reading Halogen responses. For the final recovery trials, requests were relayed from sandbox loopback to Halogen through a host Unix socket. The relay was also used for OpenLibrary tasks `322d7a4` and `630221a` because Docker's bridge could not reach Halogen directly. Both passed in rootful Docker after rootless Podman failed to map file owners in their images.

Go compilation was running short of memory on Teleport `2b15263`. `GOFLAGS=-p=1` was set for the agent and verifier, keeping the run within 4 GiB. With more time allotted to the verifier, the patch passed on fresh replay.

Element `66d0b31` ran out of memory at 4 GiB. The agent and verifier were rerun at 8 GiB, and the patch passed all 63 required tests on fresh replay.

## Results

At the original 4 GiB limit, 43 tasks passed and Element `66d0b31` was still unresolved. Its 8 GiB retry supplied the final pass.

Every task passed in six of the 11 repositories. Three of the seven failures came from OpenLibrary.

| Repository | Passed | Failed |
| --- | ---: | ---: |
| Ansible | 7 | 1 |
| Element Web | 4 | 0 |
| Flipt | 7 | 0 |
| Navidrome | 3 | 0 |
| NodeBB | 1 | 0 |
| OpenLibrary | 5 | 3 |
| Proton Mail WebClients | 4 | 1 |
| qutebrowser | 3 | 1 |
| Teleport | 5 | 1 |
| Tuta Mail | 1 | 0 |
| Vuls | 4 | 0 |
| **Total** | **44** | **7** |

## Failure Review

| Task | Evidence |
| --- | --- |
| Ansible `40ade1f` | Two mount-parsing assertions failed on fresh replay. Both passed with the reference patch. |
| OpenLibrary `0dc5b20` | Two required MARC author-parsing tests failed. |
| OpenLibrary `7cbfb81` | Four required observation-persistence tests failed. |
| OpenLibrary `b67138b` | One required MARC publisher-parsing test failed. |
| Proton Mail WebClients `e65cc5f` | Raw Jest output showed that a required mailbox test failed because a message element could not be found. The test was omitted from the parsed report. |
| qutebrowser `c09e143` | The process-cleanup check timed out after one second. |
| Teleport `7744f72` | The captured patch repeatedly failed to compile on fresh replay, before `TestSendEvent` could run. The reference patch passed. |

## Limitations

**One verdict per task was counted in this single campaign.** The **44/51** score was recorded after retries for infrastructure failures. A second full run would show how closely the result can be reproduced.

On the shared host, each agent attempt was capped at 125 minutes, with a 60-minute timeout per model request. Step count and cost were uncapped.

The counted trials used original and temporary images, Podman and Docker, and different memory limits. Matched reruns would be needed to measure the effect of each change.

## Conclusion

The results honestly do not surprise.

Based on personal experience, the Halogen Flash Next with the OpenClaw harness was very capable at completing bounded or entry- to mid-level SWE tasks. Anecdotally, this setup felt comparable to Codex in the era of GPT-5.4 and GPT-5.5.
