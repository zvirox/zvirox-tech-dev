---
layout: default
title: "Climin AI — Coding Gateway, Mothership Code & Mothership Vibe"
description: "Overview of the Climin AI three-part coding stack: Climin AI Gateway (coming soon), Mothership Code (self-hosted VPS agent), and Mothership Vibe (Linux desktop multi-agent Force)."
permalink: /climin-ai/
rail:
  - { id: "top", label: "Top" }
  - { id: "products", label: "01 Products" }
  - { id: "architecture", label: "02 Flow" }
  - { id: "compare", label: "03 Compare" }
---

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent">Pillar 03</span>
        <span class="pill">AI Coding Stack</span>
      </div>
      <h1 class="font-display page-title">Climin AI<br><span class="font-serif-em">built for coders.</span></h1>
      <p class="page-lead">{{ site.data.climin_ai.summary }}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ '/climin-ai/gateway/' | relative_url }}">Gateway Spec &amp; Pricing →</a>
        <a class="btn" href="{{ '/climin-ai/mothership-code/' | relative_url }}">Mothership Code ↗</a>
      </div>
    </div>
    <!-- 3-Tile Icon Dock (matching Zvirox Apps Suite) -->
    <div class="icon-dock" style="grid-template-columns:repeat(3, minmax(0, 1fr));" aria-label="Quick Climin AI product jumps">
      <a class="icon-dock-item" href="{{ '/climin-ai/gateway/' | relative_url }}">
        <img src="{{ '/assets/images/logos/climin-ai.png' | relative_url }}" alt="Climin AI Gateway" width="42" height="42">
        <span class="icon-dock-label">CAG</span>
      </a>
      <a class="icon-dock-item" href="{{ '/climin-ai/mothership-code/' | relative_url }}">
        <img src="{{ '/assets/images/logos/mothership-code.png' | relative_url }}" alt="Mothership Code" width="42" height="42">
        <span class="icon-dock-label">MSC</span>
      </a>
      <a class="icon-dock-item" href="{{ '/climin-ai/mothership-vibe/' | relative_url }}">
        <img src="{{ '/assets/images/logos/mothership-vibe.png' | relative_url }}" alt="Mothership Vibe" width="42" height="42">
        <span class="icon-dock-label">MSV</span>
      </a>
    </div>
  </div>
</section>

{% include v2/section-head.html id="products" index="01" title="Three Products" tag="SELECT A COMPONENT" %}
{% assign msv_rel = site.data.release_manifest.projects | where: "id", "msv" | first %}
<div id="products" class="bp-grid bp-cols-3" data-reveal-group>
  {% for cp in site.data.climin_ai.products %}
  <a class="zv-card" href="{{ cp.url | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-head">
      <span class="zv-card-idx">{{ cp.index }}</span>
      <span class="hud-label text-faint">{{ cp.kind }}</span>
    </div>
    <div class="zv-card-media">
      {% if cp.id == 'mothership-code' %}
        <div class="zv-media-blueprint">
          <span class="hud-label text-faint">Docker Compose · Caddy HTTPS</span>
          <span class="pill">{{ cp.version }}</span>
        </div>
      {% elsif cp.id == 'gateway' %}
        <div class="zv-media-blueprint">
          <span class="hud-label text-faint">Dual OpenAI + Anthropic</span>
          <span class="pill pill-accent-2">Coming Soon</span>
        </div>
      {% else %}
        <div class="zv-media-blueprint">
          <span class="hud-label text-faint">Tauri 2 + Go + Python</span>
          <span class="pill pill-accent">{{ msv_rel.latest.tag_name | default: cp.version }} · DEB · RPM · Arch</span>
        </div>
      {% endif %}
    </div>
    <div class="zv-card-icon-slot">
      {% if cp.logo_dark %}
        <img class="zv-card-icon only-light" src="{{ cp.logo | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60">
        <img class="zv-card-icon only-dark" src="{{ cp.logo_dark | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60">
      {% else %}
        <img class="zv-card-icon" src="{{ cp.logo | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60">
      {% endif %}
    </div>
    <div class="zv-card-body">
      <h2 class="zv-card-title">{{ cp.name }}</h2>
      <p class="zv-card-desc">{{ cp.summary }}</p>
      <div class="pill-row">
        <span class="pill{% if cp.status_tone == 'warn' %} pill-accent-2{% elsif cp.status_tone == 'accent' %} pill-accent{% endif %}">{{ cp.status }}</span>
        <span class="pill">{{ cp.delivery }}</span>
      </div>
      <div class="zv-card-foot">
        <span class="hud-label text-accent">Open page ↗</span>
        <span class="hud-label text-faint">{% if cp.id == 'mothership-vibe' %}{{ msv_rel.latest.tag_name | default: cp.version }}{% else %}{{ cp.version }}{% endif %}</span>
      </div>
    </div>
  </a>
  {% endfor %}
</div>

{% include v2/section-head.html id="architecture" index="02" title="How They Connect" tag="SHARED INFERENCE LAYER" %}
<div id="architecture" class="bp-cell-lg bp-cell-sunken">
  <div class="code-box">
    <div class="code-box-head">
      <span class="hud-label text-faint">Ecosystem Topology</span>
      <span class="pill">Zero Prompt Storage</span>
    </div>
    <pre><code>  [ Mothership Code ]   (Your Linux VPS · Docker Compose · Caddy HTTPS)
  [ Mothership Vibe ]   (Your Linux Desktop · Tauri 2 · Multi-Agent Force)
  [ Starship Control ]  (Your Linux Cockpit · Local GGUF or Cloud SSE)
  [ OpenCode / Goose / Claude Code ]
          │
          ▼  OpenAI (/v1/chat/completions)  or  Anthropic (/v1/messages)
  ┌──────────────────────────────────────────────────────────────────┐
  │  Climin AI Gateway  (Coming Soon · Spec v1.0)                    │
  │  • climin/code-fast       (256K)                                 │
  │  • climin/code-balanced   (256K – 1M)                            │
  │  • climin/code-reasoning  (512K – 1M)                            │
  │  • Zero-retention commercial upstream routing + circuit breakers │
  └──────────────────────────────────────────────────────────────────┘</code></pre>
  </div>
</div>

{% include v2/section-head.html id="compare" index="03" title="Code vs. Vibe vs. Gateway" tag="CHOOSE YOUR WORKFLOW" %}
<div id="compare" class="bp-table-wrap">
  <table class="bp-table">
    <thead>
      <tr>
        <th>Product</th>
        <th>Where It Runs</th>
        <th>Primary Job</th>
        <th>Status</th>
        <th>License</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong><a href="{{ '/climin-ai/gateway/' | relative_url }}" class="text-accent">Climin AI Gateway</a></strong></td>
        <td>Managed Cloud API</td>
        <td>Curated coding models, dual-protocol proxy, predictable daily hours</td>
        <td><span class="pill pill-accent-2">Coming Soon</span></td>
        <td>Commercial SaaS</td>
      </tr>
      <tr>
        <td><strong><a href="{{ '/climin-ai/mothership-code/' | relative_url }}" class="text-accent">Mothership Code</a></strong></td>
        <td>Your own Linux VPS (Docker)</td>
        <td>Browser-based single-admin agent, clone repos, diff review, open PRs</td>
        <td><span class="pill pill-accent">v1.0.0 Ready</span></td>
        <td>MIT</td>
      </tr>
      <tr>
        <td><strong><a href="{{ '/climin-ai/mothership-vibe/' | relative_url }}" class="text-accent">Mothership Vibe</a></strong></td>
        <td>Your Linux Desktop (Tauri 2)</td>
        <td>Local folders + multi-agent Coordinator/Workers Force in git worktrees</td>
        <td><span class="pill pill-accent">{{ msv_rel.latest.tag_name | default: "v0.4.0" }} Ready</span></td>
        <td>MIT</td>
      </tr>
    </tbody>
  </table>
</div>

{% include v2/share-strip.html %}
