---
title: "Year in Review (2026): Engineering in the Era of Agentic AI"
date: 2026-12-XX XX:XX:00 +0800
tags: [year-in-review, agentic-ai, engineering]
description: "TBD"
---

> Coding is virtually solved.
>
> — Boris Cherny (creator of Claude Code at Anthropic), [*Lenny’s Podcast*, 19 February 2026](https://www.lennysnewsletter.com/p/head-of-claude-code-what-happens) ([0:22](https://www.youtube.com/watch?v=We7BZVKbCVw&t=22s))

> You’re not typing computer code into an editor like the way things were since computers were invented, that era is over.
>
> — Andrej Karpathy (OpenAI founding member), [X, 25 February 2026](https://x.com/karpathy/status/2026731645169185220)

> Even if progress the next two years is only half as fast as the trajectory we are on now, the old job of software engineer is gone.
>
> — Peter Steinberger (creator of OpenClaw), [X, 30 October 2026](https://x.com/steipete/status/2116148843909628079)

What I find most interesting about these quotes is the scope of their claims: the *act of coding* itself, or the *old job* of software engineers.

This distinction serves as the backdrop to this review post: what does engineering mean (at least to me) in an era where agentic AI has pretty much completely taken over code generation, permeated traditional software development workflows, and increasingly participates in architectural decision-making?

## My 2026 Artefacts

### Research

My first manuscript actully began with a code review in July. My co-worker had pointed out that processing 2 billion observations with [HeatStress](https://github.com/anacv/HeatStress) was taking days, even with parallel processing on a 24-core Intel Core Ultra 9 285K.

Thus the fork [HeatStressR](https://github.com/zyf0717/HeatStressR) was created, where the calculations were massively improved by processing observations in batches, vectorising the solver, and adding built-in support for parallel processing. This fork was also published as a [CRAN](https://doi.org/10.32614/CRAN.package.HeatStressR) package to make it easier for R users to discover and install.

During this process, multiple numerical corrections were also made, in particular relating to solar geometry and allowing the solver to expand its search ranges for globe and natural wet-bulb temperatures. To satisfy my own curiosity, a pilot version of [HeatStressBench](https://github.com/zyf0717/HeatStressBench) was created to check whether different implementations of the nominal Liljegren model performed similarly.

The pilot found substantial differences between implementations across varying but realistic conditions, which led to a global study of how often those differences changed heat-safety classifications — *Not all WBGTs are equal: Global inconsistencies among Liljegren implementations and their impact on heat-safety thresholds* (pre-print: [10.31223/X50V5X](https://doi.org/10.31223/X50V5X)).

At the same time, I created [lwbgt](https://github.com/zyf0717/lwbgt) as an attempt to keep Liljegren WBGT calculations consistent across languages by using a shared C kernel. To increase visibility and encourage adoption, I distributed it across [PyPI](https://pypi.org/project/lwbgt/), [CRAN](https://doi.org/10.32614/CRAN.package.lwbgt), [R-universe](https://zyf0717.r-universe.dev/lwbgt),  [npm](https://www.npmjs.com/package/lwbgt), and the [Julia General registry](https://github.com/JuliaRegistries/General/tree/master/L/LWBGT) as [LWBGT.jl](https://github.com/zyf0717/LWBGT.jl).

In the same spirit, I recently also built [rccwbgt](https://github.com/zyf0717/rccwbgt) around a shared C kernel for three other outdoor WBGT models (RCCD167L, RCCD207, and RCC-NWS), and made it available on [PyPI](https://pypi.org/project/rccwbgt/), [R-universe](https://zyf0717.r-universe.dev/rccwbgt), and [npm](https://www.npmjs.com/package/rccwbgt).

### Other notable software work

- Deploying and operating a self-hosted WordPress-based knowledge platform for the [GHHIN Southeast Asia Hub](https://ghhin-sea.heathealth.sg/) (still in internal-testing phase), alongside its supporting services and integrations.
- Engineering an automated pipeline for heat-health content discovery, classification, enrichment, curation and publication.
- Integrating agentic workflows into new and existing software systems and building supporting retrieval tools, including [context-service](https://github.com/zyf0717/context-service) for project-scoped search and [reranker-service](https://github.com/zyf0717/reranker-service) for ranking search results by relevance.
- Extending [llm-control-plane](https://github.com/zyf0717/llm-control-plane) with threaded RAG, conversation compaction, and URL retrieval workflows.
- Testing whether ChatGPT Codex available at the time could implement heat-stress indices directly from the equations in the original papers. The result was [HeatStress.jl](https://github.com/zyf0717/HeatStress.jl), an independent Julia library built almost entirely by Codex.
- Implementing direct Bluetooth Low Energy communication with wearable devices, including on-device recording and data retrieval ([polar-ble-tools](https://github.com/zyf0717/polar-ble-tools)).
- Building and maintaining the [CoreTemp](https://github.com/espruino/BangleApps/tree/master/apps/coretemp) wearable app and its sensor integrations.
- Contributing upstream to existing open-source software projects, including [OpenClaw](https://github.com/openclaw/openclaw/pull/190453) and [Bangle.js](https://github.com/espruino/BangleApps/pull/4259).
- Developing and maintaining an automated bird-sighting notification service with distribution across multiple messaging platforms ([ebird-alerts](https://github.com/zyf0717/ebird-alerts)).
- Building [Chess Lab](https://github.com/zyf0717/chess-lab), a Stockfish-powered Shiny Python chess workbench, and testing whether giving an LLM tactical motifs alongside engine analysis improved its commentary.

> See also the [software page]({{ '/software/' | relative_url }}) for open-source contribution details.

### Essays

Between May and July, I wrote five essays exploring what the rise of agentic AI means for software engineering and beyond:

- [Day-1 vs. Day-2 in the Era of Agentic AI]({% post_url 2026-05-07-day1-vs-day2-agentic-ai %})
- [Autonomy is Overrated: Human Staffing vs. Agentic AI]({% post_url 2026-05-22-autonomy-is-overrated %})
- [The Marginal Economics of Agentic AI]({% post_url 2026-06-09-marginal-economics-agentic-ai %})
- [Judgement in the Era of Agentic AI]({% post_url 2026-07-02-judgement-agentic-ai %})
- [Harnessed, Not Handcuffed: The Design Tension in Agentic AI]({% post_url 2026-07-08-harnessed-not-handcuffed %})

As it turns out, I spent the intervening seven months actively engineering under the conditions I had been theorising about.

## Engineering Beyond Code
- Changes in engineering practice: spec-driven development (e.g. dev branch of [polar-ble-tools](https://github.com/zyf0717/polar-ble-tools)), experimentation, verification and abandonment.
- Changes in engineering scope: previously impractical projects becoming feasible; implementation as a means of exploration.
- Persistent engineering difficulties: correctness, integration, operational ownership and external accountability.
- What practical experience confirmed or changed about my earlier thinking.

One of the problems spec-driven development aims to solve is the guesswork that comes with vague prompts, by making the intended behaviour explicit before a coding agent starts the actual implementation. I put this into practice in [polar-ble-tools](https://github.com/zyf0717/polar-ble-tools) (see `specs/` on dev branch), which allowed me to make architectural decisions despite only rudimentary familiarity with BLE protocols, courtesy of [CoreTemp](https://github.com/espruino/BangleApps/tree/master/apps/coretemp).

A separate question came up when I considered how to distribute the package. Because Polar’s official parser is part of its separately licensed BLE SDK, I purposefully architected to keep recording and raw data retrieval independent of the SDK and ship them under Apache 2.0. Users who want to decode recordings obtain the SDK under Polar’s licence and build the optional decoder locally. Ultimately, this package was distributed via [PyPI](https://pypi.org/project/polar-ble-tools/).

## Meta-Engineering
- Engineering for future engineering capability and capacity.
- Accumulating engineering capital through infrastructure, tooling, knowledge and reusable capabilities.
- Reinvesting productivity gains into future productivity.
- The potential for compounding returns, and the associated opportunity and maintenance costs.

## The Widening Gap
- Personal observations of divergent outcomes despite increasingly accessible AI capabilities.
- Democratisation of coding versus differential accumulation of engineering capability.
- Supporting and contradictory empirical evidence.
- Potential implications for individuals and organisations.

## Conclusion

- Revisit the opening quotations in light of my experiences throughout 2026.
- The changing allocation and expanding scope of engineering effort.

Regarding all those making wild declarations on the internet about how software engineering is dead, my view is that they fundamentally misunderstand what software engineering actually entails. Because typing out lines of code, while time-consuming, is actually the easier part of the job.

> If I was obsolete, how come I’m working so hard?
>
> — Simon Willison (co-creator of Django), [*Lenny’s Podcast*, 29 November 2026](https://www.lennysnewsletter.com/p/coding-is-solvednow-what-do-we-do)

> I no longer type code... I'm working twice as hard to produce thrice as much!
>
> — An anonymous Google software engineer, 5 December 2026

If anything, I find this is quite possibly the most exciting time to be a software engineer.
