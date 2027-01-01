---
title: "Who Verifies the Verifiers? On Benchmarking Agentic AI"
date: 2027-01-01 21:00:00 +0800
tags: [agentic-ai, benchmarking, software-engineering]
description: "800 software engineering trials: when is an AI agent done, what constitutes a passing solution, and the limitations of automated evaluation."
---

In an attempt to find a more challenging benchmarking suite for agentic AI, I chanced upon [DeepSWE-mini](https://huggingface.co/datasets/LocalLLaMA/deepswe-mini), a suite of 16 software engineering tasks selected by LocalLLaMA from [DeepSWE v1.1](https://github.com/datacurve-ai/deep-swe).

After a total of 50 runs comprising 800 scored trials across the 16 tasks, it does appear that the scores obtained are generally lower than those of the HARD-51 runs. [DeepSWE-mini and HARD-51 Results](https://yifei.sg/agent-evals/snapshots/deepswe-mini-2027-01-01-r2/cumulative.html)

A closer diagnosis of the failures, however, reveals that this suite and the corresponding results are not as straightforward as they seem.

## When Is an Agent Done?

[DeepSWE v1.1](https://github.com/datacurve-ai/deep-swe/blob/0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea/tasks/dynamodb-toolbox-lazy-recursive-schemas/task.toml#L18-L36) allows the agent three hours per trial and the verifier a further 30 minutes. In general, I doubled the agent’s time limit to six hours because two or four agents often shared a single GPU, but exercised some discrection as to whether to terminate a trial after the 180 minute mark.

One model–task combination stood out in particular: Mistral 5 Nano spent more than three hours on the DynamoDB task in 7 of its 12 scored trials.

As an example, in the [29 December run](https://github.com/zyf0717/agent-evals/blob/deepswe-mini-2027-01-01-r2/benchmarks/deepswe-mini/studies/2026-12-29-mistral-5-nano-basalt-xhigh-r3/README.md#L36-L37), the agent was still testing edge cases almost two hours after all 1,298 unit tests in its working copy had passed. When I stopped the trial after 3 hours and 48 minutes, it had yet to commit any changes.

Because the verifier assesses only changes committed to Git, it received an empty patch and scored the trial as a failure. On replay, I found out that the uncommitted code had already passed all 37 hidden tests more than 90 minutes earlier—it simply kept on testing new edge cases.

This prompted a deeper dive into the agent’s behaviour on this task, which revealed two things.

- Mini-swe-agent’s recommended workflow instructed the agent to "Test edge cases to ensure your fix is robust".
- The task’s final instruction was "IMPORTANT: Please work on this in a new branch from main and commit everything when you are done."

This, coupled with the lack of any further guidance on deadline(s), was a deadly combination: the agent simply followed instructions to the letter, without committing any intermediate work or even being told there was a time limit.

This whole situation was the equivalent of never once pressing Ctrl+S or Cmd+S in Microsoft Word, and then suddenly losing all your unsaved work in a power cut!

In fact, across all seven combinations of model and reasoning effort, I found only three DynamoDB trials out of 50 in which the agent committed its work and then continued to revise the solution. Two were with Qwen4-35B-A3B and one with Qwen3.8-Flash-Next, all at `xhigh`.

## When Is a Test Passed?

Even when an agent has committed its work, whether it ought to have passed is not always straightforward.

Of the 281 trials that failed verification, 117 (41.6%) failed by exactly one test. A closer inspection of some of these failures proved rather interesting.

In eight of my termenv trials, the solutions passed 121 of 122 tests: the failure was due to returning an empty string when truncating a hyperlink to zero width. The [verifier](https://github.com/datacurve-ai/deep-swe/blob/0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea/tasks/termenv-preserve-ansi-resets/tests/test.patch#L645-L672) expected the escape sequences to open and immediately close the hyperlink; the [instructions](https://github.com/datacurve-ai/deep-swe/blob/0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea/tasks/termenv-preserve-ansi-resets/instruction.md#L5) specified that escape sequences must never be split, but left it unclear whether they had to be retained when all visible text was truncated. In other words, the instructions were ambiguous, and the verifier’s expectation was not immediately self-evident.

In two of the Qwen4-35B-A3B trials on aiomonitor, the only [failing assertion](https://github.com/datacurve-ai/deep-swe/blob/0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea/tasks/aiomonitor-task-snapshots-diff/tests/test.patch#L166-L174) concerned an unnamed snapshot. The instructions said the name was optional, so both solutions returned `""`, whereas the verifier expected `None`. I personally would have preferred `None` as well—it was definitely cleaner—but was this preference sufficiently self-evident to reject an otherwise functional implementation?

Such situations are not new at all. For reference, OpenAI reported similar findings in its [audit of SWE-Bench Verified](https://openai.com/index/separating-signal-from-noise-coding-evaluations/), and they simply decided that the benchmark was unsuitable.

## Conclusion

It is rather difficult to draw a conclusion, really.

On one hand, such benchmarks are *meant* to be challenging: in the conducted trials, the pass rate was just 12% (6/50) for Bandit’s `# nosec` directives and 26% (13/50) for Textual’s Kitty keyboard protocol task.

On the other hand, 32 of the 44 failed Bandit trials passed 350 of 351 tests. While a single failing test could well be indicative of a fundamental flaw in an implementation, the preceding examples illustrate how ambiguity in the evaluation process itself could also penalise an otherwise competent agent.

Then again, as a software engineer, I am routinely expected to anticipate requirements beyond those explicitly communicated to me. I would even argue that an engineer who is sufficiently intuitive to do so ought to be rated more highly than one who simply follows instructions to the letter.

Why, then, should we hold AI agents to a different standard?

Conversely, if two equally competent software engineers could reasonably arrive at different interpretations of the same set of instructions, who is to say which of them ought to have failed?

Whatever the case might be, I would take such benchmark results with more than a pinch of salt.
