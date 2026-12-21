---
layout: page
title: Open-source Packages & Contributions
nav_title: Software
permalink: /software/
description: Open-source software and upstream contributions by Yifei Zheng in scientific computing, heat stress, WBGT, and BLE tooling across Python, R, and Julia.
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

<p><strong>Role:</strong> {{ project.role | escape }}</p>
{% endfor %}

## Other OSS Contributions

- **[Basalt benchmarks](https://github.com/jesdga95/basalt)** — Benchmarked Qwen4-35B-A3B on the RTX 5060 Ti and RTX 5080, and Qwen3.8-Flash-Next on the RTX 5060 Ti. {% include github-pr-badge.html repo="jesdga95/basalt" number=3833 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=3847 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=3849 %} · {% include github-pr-badge.html repo="jesdga95/basalt" number=3867 %}
- **[Crucible](https://github.com/jaedync/crucible-strix-halo)** — Fixed premature KV-cache eviction, optimized cache restoration across five model families, and added reply-state reuse for Mistral 5 Nano. {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=176 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=190 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=191 %} · {% include github-pr-badge.html repo="jaedync/crucible-strix-halo" number=203 %}
- **[OpenClaw](https://github.com/openclaw/openclaw)** — Fixed Markdown paragraph spacing in Telegram rich messages and added regression tests. {% include github-pr-badge.html repo="openclaw/openclaw" number=190453 %}
- **[HeatSuite](https://github.com/HeatSuiteLabs/BangleApps)** — Improved blood pressure cuff pairing, measurement, and BLE disconnect handling, and decoupled recorder startup from CORE sensor resume. {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=7 %} · {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=8 %} · {% include github-pr-badge.html repo="HeatSuiteLabs/BangleApps" number=9 %}
- **[Bangle.js App Loader](https://github.com/espruino/BangleApps)** — Enabled custom apps to opt into the shared emulator test runner. {% include github-pr-badge.html repo="espruino/BangleApps" number=4259 %}

{% include software-jsonld.html %}
