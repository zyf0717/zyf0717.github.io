---
title: "Year in Review (2026): Engineering in the Era of Agentic AI"
date: 2026-12-XX XX:XX:00 +0800
tags: [year-in-review, agentic-ai, engineering]
description: "TBD"
mermaid: true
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

```mermaid
---
config:
  flowchart:
    diagramPadding: 4
    minNodeWidth: 0
    padding: 6
    rankSpacing: 14
---
flowchart LR
    accTitle: From HeatStressR to the global study and WBGT packages
    accDescr: Numerical fixes in HeatStressR prompted the HeatStressBench pilot. The differences it found led to a global ERA5 study of heat-safety classifications and to lwbgt, which shares a C kernel across languages. rccwbgt follows lwbgt’s package structure for three other outdoor WBGT models.
    A["Numerical<br/>fixes"] --> B["Pilot finds<br/>differences"]
    B --> C["Global<br/>heat-safety<br/>study"]
    B --> D["lwbgt<br/>Shared<br/>C kernel"] --> E["rccwbgt<br/>Same<br/>structure"]
```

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

### Spec-driven development

One of the problems spec-driven development aims to solve is the guesswork that comes with vague prompts, by making the intended behaviour explicit before a coding agent starts the actual implementation.

I put this into practice in [HeatStress.jl](https://github.com/zyf0717/HeatStress.jl), an independent Julia implementation of published heat-stress models, purposely designed to test the capabilities of ChatGPT Codex at that time. Major decisions were recorded in `specs/` before implementation, ranging from package architecture and choice of equations to how the solver finds and validates its roots.

The same could be said of [polar-ble-tools](https://github.com/zyf0717/polar-ble-tools), where `specs/` on dev branch was promoted to `docs/` upon completion. This process allowed me to make architectural decisions despite only rudimentary familiarity with BLE protocols, courtesy of [CoreTemp](https://github.com/espruino/BangleApps/tree/master/apps/coretemp).

### Rapid experimentation

Of course, not every repository has to be spec-driven, especially in situations the requirements only become clear after an experiment. Such situations usually call for rapid experimentation, prototyping, or pilots.
- In [Chess Lab](https://github.com/zyf0717/chess-lab), I tried giving the LLM tactical motifs alongside Stockfish analysis and dropped the prototype when the extra detail came with more factual errors and longer response times.
- The [HeatStressBench](https://github.com/zyf0717/HeatStressBench) pilot used NASA POWER data for a limited set of locations and found substantial differences between Liljegren implementations, prompting me to create [liljegren-wbgt-analysis](https://github.com/zyf0717/liljegren-wbgt-analysis) to see how widespread those differences were on a global ERA5 grid and how often they changed heat-safety classifications.

### Licensing

Engineering [polar-ble-tools](https://github.com/zyf0717/polar-ble-tools) with public release in mind raised a licensing question, which ended up shaping the package’s entire architecture. Because Polar’s official parser is part of its separately licensed BLE SDK, I had to intentionally architect to keep recording and raw data retrieval independent of the SDK and ship them under Apache 2.0. Users who want to decode recordings obtain the SDK under Polar’s licence and build the optional decoder locally. Ultimately, this package was distributed via [PyPI](https://pypi.org/project/polar-ble-tools/).

### Engineering capital

With much of the work involved in writing code now delegated to agents, I find myself devoting more effort to accumulating what I would call *engineering capital*.

This is nothing new in software engineering — we have long invested in building reusable libraries, automating workflows, establishing shared infrastructure and codifying technical knowledge. But with the marginal cost of writing code having fallen off a cliff, the economics of making such investments have become considerably more favourable.

For example, beyond standardisation, packages like [lwbgt](https://github.com/zyf0717/lwbgt) and [rccwbgt](https://github.com/zyf0717/rccwbgt) are fundamentally about reducing the cognitive load of future engineers, human or agentic, by packaging and disseminating established and validated solutions behind well-defined interfaces.

Similarly, [context-service](https://github.com/zyf0717/context-service) and [reranker-service](https://github.com/zyf0717/reranker-service) were deliberately engineered as extremely lightweight standalone services so that retrieval and relevance ranking capabilities could be reused across projects, without having to re-engineer the same capabilities for each application.

Engineering capital also extends to the underlying infrastructure. Throughout the year, I have invested considerably in establishing my own LLM inference infrastructure, remotely accessible development environments, and persistent execution environments for agents.

Equally valuable has been the technical knowledge gained in the process, particularly in evaluating, deploying and optimising LLMs, inference engines and agent harnesses. These involve engineering decisions spanning hardware constraints, memory allocation, inference performance, model capabilities and operational reliability — even when much of the deployment is handled by agents!

Over the course of the year, there has been a substantial shift in my mindset: which of the capabilities being developed can and *should* be made reusable or even distributed? This increasingly informs my architectural decisions.

The returns on these investments can compound. Each successive engineering feat has an increasingly mature collection of reusable artefacts, infrastructure and accumulated technical knowledge to draw upon, and can itself contribute to further expanding that engineering capital base via feedback or downstream adoption.

```mermaid
---
config:
  layout: dagre
  flowchart:
    diagramPadding: 4
    minNodeWidth: 0
    padding: 4
    rankSpacing: 18
    nodeSpacing: 16
    wrappingWidth: 140
---
flowchart TB
    accTitle: Engineering capital compounds through reuse
    accDescr: A project builds a new solution for a recurring need and adds it to its engineering capital alongside reusable libraries, infrastructure, and a knowledge base. Later projects reuse and refine these resources.
    Need["Identify a<br/>recurring need"] ----> Build["Build for reuse"]

    subgraph Capital["Engineering capital"]
        direction TB
        Solution["New solution"]
        Libraries["Reusable libraries"]
        Infrastructure["Infrastructure"]
        Knowledge["Knowledge base"]
        Solution ~~~ Infrastructure
        Libraries ~~~ Knowledge
    end

    Build ----> Capital
    Capital ------->|Reuse| Projects["Later projects"]
    Projects ------->|Refine| Capital
```

## The Widening Gap

Which brings me to my next major observation: the increasingly apparent distinction between individuals and organisations that *use* AI, those that *engineer with* AI, and those that engineer systems *for* AI.

These are neither mutually exclusive categories nor necessarily successive stages of AI adoption. The distinction lies in the nature and persistence of the returns derived from AI.

| | Use AI | Engineer with AI | Engineer for AI |
|---|---|---|---|
| Objective | Complete tasks | Build capabilities | Improve agent capabilities |
| Typical output | Answers, analyses, content | Libraries, applications, automated workflows | Harnesses, tools, retrieval systems, execution environments |
| Productivity gains | Immediate | Potentially cumulative | Potentially multiplicative |
| Engineering capital | Incidental | Deliberately accumulated | Used to enhance further capital accumulation |

Consider something as mundane as keeping up with the scientific literature. One could use AI to find and summarise relevant papers, engineer an automated pipeline for literature discovery and classification, or engineer reusable retrieval and ranking capabilities that both human and agentic AI could leverage across research domains.

In addition, access to AI and infrastructure also vary across individuals and organisations and can be a contributing factor to how AI is used. For example, there is a considerable difference between:
- interacting with AI through a web-based chat interface,
- running a coding agent locally within individual sessions, and
- operating a remote server-hosted agent with a persistent execution environment, dedicated computational resources and scheduled workflows.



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
