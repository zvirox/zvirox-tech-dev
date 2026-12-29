---
layout: default
title: "Zvirox — Local-First Apps, Agent Skills & Climin AI"
description: "Open-source Linux desktop apps, Android TV launcher (Your TV Friend), hey-hi-hello AI skill router, and the Climin AI coding stack (Gateway, Mothership Code, Mothership Vibe)."
rail:
  - { id: "hero", label: "Top" }
  - { id: "pillars", label: "01 Pillars" }
  - { id: "suite", label: "02 Suite" }
  - { id: "climin", label: "03 Climin" }
  - { id: "skills", label: "04 Skills" }
  - { id: "principles", label: "05 Craft" }
  - { id: "guides", label: "06 Guides" }
---

<!-- HERO: Dual-Mode Canvas2D Halftone Dot-Wave -->
<section id="hero" class="hero-wrap">
  <canvas class="hero-halftone-canvas" data-halftone-hero aria-hidden="true"></canvas>
  <div class="hero-scrim">
    <div class="pill-row" style="justify-content:center;margin-bottom:1.25rem;">
      <span class="pill pill-accent">Open Source First</span>
      <span class="pill">Zero Telemetry</span>
      <span class="pill">Local-First</span>
    </div>
    <h1 class="font-display hero-title">
      Software built for<br>
      <span class="font-serif-em">your own</span> machine.
    </h1>
    <p class="hero-lead">
      Six native Linux desktop apps orchestrated by Starship Control, a fast Android TV launcher, an automatic AI skill router, and the Climin AI coding stack — engineered with zero mandatory accounts and zero hidden bills.
    </p>
    <div class="btn-row" style="justify-content:center;">
      <div class="split-cta">
        <a class="btn btn-primary split-cta-main" href="{{ '/downloads/' | relative_url }}">Download Portal ↗</a>
        <button type="button" class="btn btn-primary split-cta-chev" data-menu-trigger aria-expanded="false" aria-controls="hero-dl-menu" aria-label="Quick jump to pillar downloads">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div id="hero-dl-menu" class="split-cta-menu" role="menu">
          <a class="nav-dd-item" href="{{ '/downloads/#linux-apps' | relative_url }}" role="menuitem"><span><div class="nav-dd-title">Linux Desktop Apps</div><div class="nav-dd-meta">DEB · RPM · Arch + SHA-256</div></span></a>
          <a class="nav-dd-item" href="{{ '/downloads/ytf/' | relative_url }}" role="menuitem"><span><div class="nav-dd-title">Your TV Friend</div><div class="nav-dd-meta">Android TV APK</div></span></a>
          {% assign msv_home_rel = site.data.release_manifest.projects | where: "id", "msv" | first %}
          <a class="nav-dd-item" href="{{ '/downloads/msv/' | relative_url }}" role="menuitem"><span><div class="nav-dd-title">Mothership Vibe</div><div class="nav-dd-meta">{{ msv_home_rel.latest.tag_name | default: "v0.4.0" }} · DEB · RPM · Arch</div></span></a>
          {% assign hhh_home_rel = site.data.release_manifest.projects | where: "id", "hhh" | first %}
          <a class="nav-dd-item" href="{{ '/downloads/#skills' | relative_url }}" role="menuitem"><span><div class="nav-dd-title">hey-hi-hello CLI</div><div class="nav-dd-meta">npm {{ hhh_home_rel.latest.tag_name | default: "v1.3.0" }}</div></span></a>
        </div>
      </div>
      <a class="btn" href="{{ '/projects/' | relative_url }}">Explore Apps Suite →</a>
    </div>
    <p class="hud-label hero-meta-strip">
      6 Linux Apps · Android TV · CET Spec · hey-hi-hello · Climin AI
    </p>
  </div>
</section>

<!-- 01 / THREE ECOSYSTEM PILLARS -->
<section id="pillars" data-rail>
  {% include v2/section-head.html index="01" title="Three Pillars" tag="COMPLETE ECOSYSTEM" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
    <a class="zv-card" href="{{ '/projects/' | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">01</span>
        <span class="hud-label text-faint">Desktop &amp; TV</span>
      </div>
      <div class="zv-card-body">
        <h2 class="zv-card-title">Zvirox Apps Suite</h2>
        <p class="zv-card-desc">Six native Rust + Tauri 2 Linux apps (video, audio, screen capture, disk hygiene, network eBPF, AI cockpit), Your TV Friend launcher for Android TV, and the open CET telemetry spec.</p>
        <div class="pill-row">
          <span class="pill">6 Linux</span>
          <span class="pill">Android TV</span>
          <span class="pill">Open Spec</span>
        </div>
        <div class="zv-card-foot">
          <span class="hud-label text-accent">Explore Suite ↗</span>
          <span class="hud-label text-faint">8 Items</span>
        </div>
      </div>
    </a>

    <a class="zv-card" href="{{ '/skills/' | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">02</span>
        <span class="hud-label text-faint">CLI Tooling</span>
      </div>
      <div class="zv-card-body">
        <h2 class="zv-card-title">Agent Skills</h2>
        <p class="zv-card-desc">Local-first utilities for AI coding agents. Led by hey-hi-hello — automatic skill discovery, lexical ranking, agent hooks, and a reversible hash-verified vault that cuts prompt bloat.</p>
        <div class="pill-row">
          <span class="pill">MIT</span>
          <span class="pill">npm {{ hhh_home_rel.latest.tag_name | default: "v1.3.0" }}</span>
          <span class="pill">Zero Telemetry</span>
        </div>
        <div class="zv-card-foot">
          <span class="hud-label text-accent">Explore Skills ↗</span>
          <span class="hud-label text-faint">hey-hi-hello</span>
        </div>
      </div>
    </a>

    <a class="zv-card" href="{{ '/climin-ai/' | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">03</span>
        <span class="hud-label text-faint">AI Coding Stack</span>
      </div>
      <div class="zv-card-body">
        <h2 class="zv-card-title">Climin AI</h2>
        <p class="zv-card-desc">A curated dual-protocol inference gateway (launching soon), Mothership Code for self-hosted VPS repositories, and Mothership Vibe for local Linux multi-agent development.</p>
        <div class="pill-row">
          <span class="pill pill-accent-2">Gateway Soon</span>
          <span class="pill">Code v1.0</span>
          <span class="pill">Vibe {{ msv_home_rel.latest.tag_name | default: "v0.4.0" }}</span>
        </div>
        <div class="zv-card-foot">
          <span class="hud-label text-accent">Explore Climin AI ↗</span>
          <span class="hud-label text-faint">3 Products</span>
        </div>
      </div>
    </a>
  </div>
</section>

<!-- 02 / ZVIROX APPS SUITE (4x2 = 8 Balanced Cards) -->
<section id="suite" data-rail>
  {% include v2/section-head.html index="02" title="Zvirox Apps Suite" tag="PICK AN APP TO EXPLORE" %}
  <div class="bp-grid bp-cols-4" data-reveal-group>
    {% assign linux_products = site.data.download_products | where: "category", "linux" %}
    {% assign android_products = site.data.download_products | where: "category", "android" %}
    {% assign suite_products = linux_products | concat: android_products %}
    {% for product in suite_products %}
      {% assign manifest_p = site.data.release_manifest.projects | where: "id", product.id | first %}
      {% assign idx_num = forloop.index | prepend: '00' | slice: -2, 2 %}
      <a class="zv-card" href="{{ product.project_url | relative_url }}">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">{{ idx_num }}</span>
          <span class="hud-label text-faint">{% if product.id == 'sc' %}Flagship{% elsif product.category == 'android' %}Android TV{% else %}Linux App{% endif %}</span>
        </div>
        <div class="zv-card-media">
          <div class="zv-media-blueprint">
            <span class="hud-label text-faint">{{ product.license }}</span>
            {% if manifest_p.latest.tag_name %}
              <span class="pill pill-accent">{{ manifest_p.latest.tag_name }}</span>
            {% else %}
              <span class="pill">{{ product.category | upcase }}</span>
            {% endif %}
          </div>
        </div>
        <div class="zv-card-icon-slot">
          {% if product.logo %}
            <img class="zv-card-icon" src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="60" height="60" loading="lazy">
          {% else %}
            <span class="zv-card-monogram">{{ product.id | upcase }}</span>
          {% endif %}
        </div>
        <div class="zv-card-body">
          <h3 class="zv-card-title">{{ product.name }}</h3>
          <p class="zv-card-desc">{{ product.tagline }}</p>
          <div class="pill-row">
            {% if product.category == 'linux' %}
              <span class="pill">DEB · RPM · Arch</span>
            {% else %}
              <span class="pill">APK · TV 8.0+</span>
            {% endif %}
            {% if manifest_p.latest.prerelease %}
              <span class="pill pill-accent-2">Beta</span>
            {% elsif manifest_p.latest %}
              <span class="pill">Stable</span>
            {% endif %}
          </div>
          <div class="zv-card-foot">
            <span class="hud-label text-accent">Explore ↗</span>
            <span class="hud-label text-faint">{{ product.id | upcase }}</span>
          </div>
        </div>
      </a>
    {% endfor %}

    <!-- 8th Card: Capture Event Track (CET v0.1-draft Open Spec) -->
    {% assign cet = site.data.specs | first %}
    <a class="zv-card" href="{{ cet.url | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">08</span>
        <span class="hud-label text-faint">Open Spec</span>
      </div>
      <div class="zv-card-media">
        <div class="zv-media-blueprint">
          <span class="hud-label text-faint">.cet.jsonl Sidecar</span>
          <span class="pill">{{ cet.version }}</span>
        </div>
      </div>
      <div class="zv-card-icon-slot">
        <img class="zv-card-icon" src="{{ cet.logo | relative_url }}" alt="{{ cet.name }} logo" width="60" height="60" loading="lazy">
      </div>
      <div class="zv-card-body">
        <h3 class="zv-card-title">{{ cet.name }}</h3>
        <p class="zv-card-desc">{{ cet.tagline }}</p>
        <div class="pill-row">
          <span class="pill">JSON Schema</span>
          <span class="pill">CC BY 4.0</span>
        </div>
        <div class="zv-card-foot">
          <span class="hud-label text-accent">Read Spec ↗</span>
          <span class="hud-label text-faint">CET</span>
        </div>
      </div>
    </a>
  </div>
</section>

<!-- 03 / CLIMIN AI ECOSYSTEM (3 Columns) -->
<section id="climin" data-rail>
  {% include v2/section-head.html index="03" title="Climin AI Stack" tag="GATEWAY · VPS · DESKTOP" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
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
              <span class="hud-label text-faint">OpenAI + Anthropic SSE</span>
              <span class="pill pill-accent-2">Coming Soon</span>
            </div>
          {% else %}
            <div class="zv-media-blueprint">
              <span class="hud-label text-faint">Coordinator + 1–8 Workers</span>
              <span class="pill pill-accent">{{ msv_home_rel.latest.tag_name | default: "v0.4.0" }} · DEB · RPM · Arch</span>
            </div>
          {% endif %}
        </div>
        <div class="zv-card-icon-slot">
          {% if cp.logo_dark %}
            <img class="zv-card-icon only-light" src="{{ cp.logo | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60" loading="lazy">
            <img class="zv-card-icon only-dark" src="{{ cp.logo_dark | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60" loading="lazy">
          {% else %}
            <img class="zv-card-icon" src="{{ cp.logo | relative_url }}" alt="{{ cp.name }} logo" width="60" height="60" loading="lazy">
          {% endif %}
        </div>
        <div class="zv-card-body">
          <h3 class="zv-card-title">{{ cp.name }}</h3>
          <p class="zv-card-desc">{{ cp.summary }}</p>
          <div class="pill-row">
            <span class="pill{% if cp.status_tone == 'warn' %} pill-accent-2{% elsif cp.status_tone == 'accent' %} pill-accent{% endif %}">{{ cp.status }}</span>
            <span class="pill">{{ cp.license }}</span>
          </div>
          <div class="zv-card-foot">
            <span class="hud-label text-accent">Explore ↗</span>
            <span class="hud-label text-faint">{{ cp.short_name }}</span>
          </div>
        </div>
      </a>
    {% endfor %}
  </div>
  <div class="bp-cell bp-cell-raised" style="border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
    <span class="hud-label text-muted">Climin AI Gateway is currently in pre-launch spec &amp; closed prep. Mothership Code &amp; Vibe are open-source MIT today.</span>
    <a class="btn btn-sm" href="{{ '/climin-ai/' | relative_url }}">Climin AI Overview →</a>
  </div>
</section>

<!-- 04 / AGENT SKILLS SPOTLIGHT -->
<section id="skills" data-rail>
  {% assign hhh_spot_tag = hhh_home_rel.latest.tag_name | default: "v1.3.0" | upcase %}
  {% assign hhh_spot_label = "HEY-HI-HELLO · " | append: hhh_spot_tag %}
  {% include v2/section-head.html index="04" title="Agent Skills" tag=hhh_spot_label %}
  {% assign hhh = site.data.skills | first %}
  <div class="bp-grid bp-cols-2">
    <div class="bp-cell-lg" style="display:flex;flex-direction:column;justify-content:center;gap:1.25rem;">
      <div style="display:flex;align-items:center;gap:0.9rem;">
        <img class="zv-card-icon" style="box-shadow:none;" src="{{ hhh.logo | relative_url }}" alt="hey-hi-hello logo" width="56" height="56" loading="lazy">
        <div>
          <span class="hud-label text-accent">{{ hhh.status }} · {{ hhh.license }}</span>
          <h2 class="font-display" style="margin:0.2rem 0 0;font-size:clamp(1.6rem,3vw,2.3rem);">{{ hhh.name }}</h2>
        </div>
      </div>
      <p class="text-muted" style="margin:0;max-width:52ch;">{{ hhh.summary }}</p>
      {% include v2/copy-box.html label="Install via npm" code="npm install -g hey-hi-hello && hey-hi-hello init" %}
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ hhh.url | relative_url }}">Full Skill Guide →</a>
        <a class="btn" href="{{ hhh.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
      </div>
    </div>
    <div class="bp-cell-lg bp-cell-sunken" style="display:flex;flex-direction:column;justify-content:center;">
      <div class="code-box">
        <div class="code-box-head">
          <span class="hud-label text-faint">Local Routing Demo (~129 ms warm)</span>
          <span class="pill pill-accent">{{ hhh_home_rel.latest.tag_name | default: "v1.3.0" }}</span>
        </div>
        <pre><code>$ /hey-hi-hello design an accessible settings dashboard

Task: design an accessible settings dashboard
Checked 163 skills, picked 2:

  • frontend-ui      (best match)   matched: design, accessible, settings
  • refero-design    (also useful)  matched: design, dashboard

# Vault unused skills safely (dry-run by default):
$ hey-hi-hello vault move --all
$ hey-hi-hello vault restore --all --yes</code></pre>
      </div>
    </div>
  </div>
</section>

<!-- 05 / ENGINEERING PRINCIPLES (3x2 Bento) -->
<section id="principles" data-rail>
  {% include v2/section-head.html index="05" title="Engineering Principles" tag="SHARED BY EVERY PROJECT" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
    <div class="bp-cell">
      <span class="hud-label text-accent">01</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Local-First Files</h3>
      <p class="zv-card-desc">Your projects, audio stems, recordings, network logs, and skill vaults live on your own disk in readable formats.</p>
    </div>
    <div class="bp-cell">
      <span class="hud-label text-accent">02</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Kernel-Checked IPC</h3>
      <p class="zv-card-desc">Zvirox desktop apps communicate over Unix sockets verified with Linux <code>SO_PEERCRED</code> instead of leaving open HTTP ports.</p>
    </div>
    <div class="bp-cell">
      <span class="hud-label text-accent">03</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Zero Prompt Storage</h3>
      <p class="zv-card-desc">Climin AI Gateway defaults to zero-data-retention commercial routing and keeps metadata-only ledgers — never prompt bodies.</p>
    </div>
    <div class="bp-cell">
      <span class="hud-label text-accent">04</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Open Interchange Specs</h3>
      <p class="zv-card-desc">Capture Event Track (<code>.cet.jsonl</code>), JSON schemas, and open licenses keep your recordings and pipelines free of lock-in.</p>
    </div>
    <div class="bp-cell">
      <span class="hud-label text-accent">05</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Reversible Safety</h3>
      <p class="zv-card-desc">SHA-256 quarantine vaults, hash-verified skill restoration, and per-turn git snapshots turn destructive actions into Undo.</p>
    </div>
    <div class="bp-cell">
      <span class="hud-label text-accent">06</span>
      <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Human-in-the-Loop</h3>
      <p class="zv-card-desc">Mutating agent tools, snapshot-bound PR merges, and multi-agent Force apply steps pause for your explicit review first.</p>
    </div>
  </div>
</section>

<!-- 06 / LATEST GUIDES -->
<section id="guides" data-rail>
  {% include v2/section-head.html index="06" title="Latest Guides" tag="TECHNICAL WRITING" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
    {% for post in site.posts limit: 3 %}
      <a class="zv-card" href="{{ post.url | relative_url }}">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">{{ forloop.index | prepend: '00' | slice: -2, 2 }}</span>
          <span class="hud-label text-faint">{{ post.date | date: "%Y-%m-%d" }}</span>
        </div>
        <div class="zv-card-body">
          <h3 class="zv-card-title">{{ post.title }}</h3>
          <p class="zv-card-desc">{{ post.description | default: post.excerpt | strip_html | truncate: 130 }}</p>
          <div class="zv-card-foot">
            <span class="hud-label text-accent">Read guide ↗</span>
            <span class="hud-label text-faint">{{ post.categories | first | default: "Guide" }}</span>
          </div>
        </div>
      </a>
    {% endfor %}
  </div>
  <div class="bp-cell-lg bp-cell-raised" style="border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem;">
    <div>
      <span class="hud-label eyebrow-accent">Ready to try it?</span>
      <h2 class="font-display" style="margin:0.4rem 0 0;font-size:clamp(1.6rem,3vw,2.4rem);">One portal for all <span class="font-serif-em">three pillars</span>.</h2>
    </div>
    <div class="btn-row">
      <a class="btn btn-primary" href="{{ '/downloads/' | relative_url }}">Open Download Portal ↗</a>
      <a class="btn" href="{{ '/guides/' | relative_url }}">Browse All Guides →</a>
    </div>
  </div>
</section>
