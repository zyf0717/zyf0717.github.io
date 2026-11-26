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

{{ project.description | markdownify }}

<p><strong>Role:</strong> {{ project.role | escape }}</p>

<p>
{% for link in project.links %}
  <a href="{{ link.url | escape }}">{{ link.label | escape }}</a>{% unless forloop.last %} · {% endunless %}
{% endfor %}
</p>
{% endfor %}

## Other OSS Contributions

- **Bangle.js App Loader** — Enabled custom apps to opt into the shared emulator test runner. [PR #4259](https://github.com/espruino/BangleApps/pull/4259)
- **OpenClaw** — Fixed Markdown paragraph spacing in Telegram rich messages and added regression tests. [PR #190453](https://github.com/openclaw/openclaw/pull/190453)
- **HeatSuite** — Improved blood pressure cuff pairing, measurement, and BLE disconnect handling, and decoupled recorder startup from CORE sensor resume. [PR #7](https://github.com/HeatSuiteLabs/BangleApps/pull/7) · [PR #8](https://github.com/HeatSuiteLabs/BangleApps/pull/8) · [PR #9](https://github.com/HeatSuiteLabs/BangleApps/pull/9)

{% include software-jsonld.html %}
