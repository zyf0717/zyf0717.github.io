---
layout: page
title: Open-source Packages & Contributions
nav_title: Software
permalink: /software/
description: Open-source software and upstream contributions by Yifei Zheng in scientific computing, heat stress, WBGT, LLM inference engines, and BLE tooling.
---

Selected open-source software and upstream contributions by [Yifei Zheng (zyf0717)]({{ '/about/' | relative_url }}).

{% for project in site.data.software %}
<h2 id="{{ project.id | escape }}">{{ project.name | escape }}</h2>

<p class="software-links">
{% for link in project.links %}
  {% assign link_url_parts = link.url | split: '/' %}
  <a href="{{ link.url | escape }}">
    {%- if link.badge_url -%}
      <img src="{{ link.badge_url | escape }}" alt="{{ link.label | escape }}{% if link.kind == 'registry' %} version{% endif %}" height="20">
    {%- elsif link.kind == 'repository' and link_url_parts[2] == 'github.com' -%}
      <img src="https://img.shields.io/badge/GitHub-24292f?logo=github&amp;logoColor=white" alt="{{ project.name | escape }} source on GitHub" height="20">
    {%- else -%}
      {{ link.label | escape }}
    {%- endif -%}
  </a>{% unless forloop.last %} · {% endunless %}
{% endfor %}
</p>

{{ project.description | markdownify }}

{% if project.adoption %}
<p class="software-links"><strong>Adoption:</strong> <small>
{% for link in project.adoption %}
  <a href="{{ link.url | escape }}">{{ link.label | escape }}</a>{% unless forloop.last %} · {% endunless %}
{% endfor %}
</small></p>
{% endif %}

<p><strong>Role:</strong> {{ project.role | escape }}</p>
{% endfor %}

## LLM Inference Engines

- **[Basalt](https://github.com/jesdga95/basalt)** — Reduced GPU memory use in Qwen4’s speculative verifier, fixed VRAM reserve accounting on Windows, and benchmarked five models across Linux and Windows.<br>
  <a href="https://github.com/jesdga95/basalt/pulls?q=is%3Apr+is%3Amerged+author%3Azyf0717+community+in%3Atitle"><img src="https://img.shields.io/badge/Community_benchmarks-24292f?logo=github&amp;logoColor=white" alt="Community benchmarks" height="20"></a> · {% include github-pr-badge.html repo="jesdga95/basalt" number=4177 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=4215 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=5787 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=5928 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=5960 %}
- **[Crucible](https://github.com/jaedync/crucible-strix-halo)** — Added batched and adaptive speculative verification for Glimmer, fixed prefill starvation under concurrent workloads, and reduced KV-cache restoration complexity from quadratic to linear.<br>
  {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=176 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=190 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=191 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=203 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=391 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=394 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=397 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=612 %}

## Other Contributions

- **[OpenClaw](https://github.com/openclaw/openclaw)** — Fixed Markdown paragraph spacing in Telegram rich messages and added regression tests.<br>
  {% include github-pr-badge.html repo="openclaw/openclaw" number=190453 %}
- **[HeatSuite](https://github.com/HeatSuiteLabs/BangleApps)** — Improved blood pressure cuff pairing, measurement, and BLE disconnect handling, and decoupled recorder startup from CORE sensor resume.<br>
  {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=7 %} · {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=8 %} · {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=9 %}
- **[Bangle.js App Loader](https://github.com/espruino/BangleApps)** — Enabled custom apps to opt into the shared emulator test runner.<br>
  {% include github-pr-badge.html repo="espruino/BangleApps" number=4259 %}

{% include software-jsonld.html %}
