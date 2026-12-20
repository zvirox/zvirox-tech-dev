---
layout: default
title: "Download Portal — Zvirox Apps Suite, Climin AI & Skills"
description: "Unified download and install portal for all 6 Linux desktop apps (.deb, .rpm, .pkg.tar.zst), Your TV Friend (Android TV APK), Climin AI (Gateway spec, Mothership Code, Mothership Vibe), hey-hi-hello CLI, and CET spec."
permalink: /downloads/
rail:
  - { id: "top", label: "Top" }
  - { id: "linux-apps", label: "01 Linux" }
  - { id: "android-tv", label: "02 TV" }
  - { id: "climin-ai", label: "03 Climin" }
  - { id: "skills", label: "04 Skills" }
  - { id: "specs", label: "05 Specs" }
---

<section id="top" class="page-hero">
  <div class="pill-row">
    <span class="pill pill-accent">Verified Builds</span>
    <span class="pill">Daily Sync · 06:00 AM IST</span>
    <span class="pill">SHA-256 Checksums</span>
  </div>
  <h1 class="font-display page-title">Download <span class="font-serif-em">Portal.</span></h1>
  <p class="page-lead">
    Every release across all three pillars in one place: native Linux packages, Android TV APK, self-hosted Docker Compose deploy, desktop agent source, npm CLI, and open telemetry schemas.
  </p>
  <div class="hud-label text-faint">
    Release manifest last scanned: {{ site.data.release_manifest.generated_at | date: "%Y-%m-%d %H:%M UTC" }}
  </div>
</section>

<!-- Interactive Pillar Filter Tabs -->
<div class="tab-bar" role="tablist" aria-label="Filter downloads by category" data-filter-group="portal">
  <button type="button" class="tab-btn" role="tab" aria-selected="true" data-filter-value="all">All (12)</button>
  <button type="button" class="tab-btn" role="tab" aria-selected="false" data-filter-value="linux">Linux Apps (6)</button>
  <button type="button" class="tab-btn" aria-selected="false" role="tab" data-filter-value="android">Android TV (1)</button>
  <button type="button" class="tab-btn" aria-selected="false" data-filter-value="climin">Climin AI (3)</button>
  <button type="button" class="tab-btn" aria-selected="false" data-filter-value="skills">Skills (1)</button>
  <button type="button" class="tab-btn" aria-selected="false" data-filter-value="specs">Specs (1)</button>
</div>

<!-- 01 / LINUX DESKTOP APPS (6) -->
<section id="linux-apps" data-filter-target="portal" data-category="linux" data-rail>
  {% include v2/section-head.html index="01" title="Linux Desktop Apps" tag="DEB · RPM · PKG.TAR.ZST" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
    {% assign linux_apps = site.data.download_products | where: "category", "linux" %}
    {% for product in linux_apps %}
      {% assign mp = site.data.release_manifest.projects | where: "id", product.id | first %}
      <a class="zv-card" href="{{ product.download_url | relative_url }}">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">{{ forloop.index | prepend: '00' | slice: -2, 2 }}</span>
          <span class="hud-label text-faint">
            {% if mp.latest.tag_name %}{{ mp.latest.tag_name }}{% else %}In Dev{% endif %}
          </span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="44" height="44" style="object-fit:contain;border:1px solid var(--line);padding:4px;background:var(--bg);">
            <div style="min-width:0;">
              <h2 class="zv-card-title" style="font-size:1.15rem;">{{ product.name }}</h2>
              <span class="hud-label text-faint">{{ product.license }}</span>
            </div>
          </div>
          <p class="zv-card-desc">{{ product.tagline }}</p>
          <div class="pill-row">
            <span class="pill">DEB</span>
            <span class="pill">RPM</span>
            <span class="pill">Arch</span>
            {% if mp.latest.prerelease %}<span class="pill pill-accent-2">Beta</span>{% elsif mp.latest %}<span class="pill pill-accent">Stable</span>{% endif %}
          </div>
          <div class="zv-card-foot">
            <span class="hud-label text-accent">Open Download Page ↗</span>
            <span class="hud-label text-faint">SHA-256</span>
          </div>
        </div>
      </a>
    {% endfor %}
  </div>
</section>

<!-- 02 / ANDROID TV APP (1) -->
<section id="android-tv" data-filter-target="portal" data-category="android" data-rail>
  {% include v2/section-head.html index="02" title="Android TV & Google TV" tag="PLAIN JAVA APK" %}
  {% assign ytf = site.data.download_products | where: "id", "ytf" | first %}
  {% assign ytf_m = site.data.release_manifest.projects | where: "id", "ytf" | first %}
  <div class="bp-grid bp-cols-2">
    <a class="zv-card" href="{{ ytf.download_url | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">07</span>
        <span class="hud-label text-faint">{% if ytf_m.latest.tag_name %}{{ ytf_m.latest.tag_name }}{% else %}Stable{% endif %}</span>
      </div>
      <div class="zv-card-body">
        <div style="display:flex;align-items:center;gap:0.85rem;">
          <img src="{{ ytf.logo | relative_url }}" alt="Your TV Friend logo" width="52" height="52" style="object-fit:contain;border:1px solid var(--line);padding:4px;background:var(--bg);">
          <div>
            <h2 class="zv-card-title">{{ ytf.name }}</h2>
            <span class="hud-label text-faint">{{ ytf.license }} · Android TV 8.0–14</span>
          </div>
        </div>
        <p class="zv-card-desc">{{ ytf.description }}</p>
        <div class="pill-row">
          <span class="pill pill-accent">Stable</span>
          <span class="pill">Launcher Only</span>
          <span class="pill">Zero WebViews</span>
        </div>
        <div class="zv-card-foot">
          <span class="hud-label text-accent">Download APK ↗</span>
          <span class="hud-label text-faint">SHA-256</span>
        </div>
      </div>
    </a>
    <div class="bp-cell bp-cell-raised" style="display:flex;flex-direction:column;justify-content:center;gap:1rem;">
      <span class="hud-label eyebrow-accent">Linux Package Help</span>
      <h3 class="zv-card-title" style="margin:0;">Need Debian, Fedora, or Arch install commands?</h3>
      <p class="zv-card-desc" style="margin:0;">See our Wayland, PipeWire, GStreamer, and SHA-256 verification walkthrough covering every desktop package.</p>
      <div>
        <a class="btn" href="{{ '/linux/' | relative_url }}">Open Linux Setup Guide →</a>
      </div>
    </div>
  </div>
</section>

<!-- 03 / CLIMIN AI (3) -->
<section id="climin-ai" data-filter-target="portal" data-category="climin" data-rail>
  {% include v2/section-head.html index="03" title="Climin AI Stack" tag="API · SELF-HOST · DESKTOP" %}
  <div class="bp-grid bp-cols-3" data-reveal-group>
    {% for cp in site.data.climin_ai.products %}
    <div class="zv-card">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">{{ cp.index }}</span>
        <span class="hud-label text-faint">{{ cp.delivery }}</span>
      </div>
      <div class="zv-card-body">
        <div style="display:flex;align-items:center;gap:0.75rem;">
          {% if cp.logo_dark %}
            <img class="only-light" src="{{ cp.logo | relative_url }}" alt="" width="44" height="44" style="object-fit:contain;border:1px solid var(--line);padding:4px;">
            <img class="only-dark" src="{{ cp.logo_dark | relative_url }}" alt="" width="44" height="44" style="object-fit:contain;border:1px solid var(--line);padding:4px;">
          {% else %}
            <img src="{{ cp.logo | relative_url }}" alt="" width="44" height="44" style="object-fit:contain;border:1px solid var(--line);padding:4px;">
          {% endif %}
          <div>
            <h2 class="zv-card-title" style="font-size:1.15rem;">{{ cp.name }}</h2>
            <span class="pill{% if cp.status_tone == 'warn' %} pill-accent-2{% elsif cp.status_tone == 'accent' %} pill-accent{% endif %}">{{ cp.status }}</span>
          </div>
        </div>
        <p class="zv-card-desc">{{ cp.summary }}</p>

        {% if cp.id == 'gateway' %}
          {% include v2/copy-box.html label="Placeholder env (Coming Soon)" code="export OPENAI_BASE_URL=<gateway-base-url>/v1" %}
        {% elsif cp.id == 'mothership-code' %}
          {% include v2/copy-box.html label="VPS Docker Deploy" code="git clone https://github.com/climin-ai/mother-ship-code.git" %}
        {% else %}
          {% include v2/copy-box.html label="Build From Source" code="git clone https://github.com/climin-ai/mothership-vibe.git" %}
        {% endif %}

        <div class="zv-card-foot">
          <a class="hud-label text-accent" href="{{ cp.url | relative_url }}">Open Page →</a>
          {% if cp.repo_url %}
            <a class="hud-label text-faint" href="{{ cp.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          {% else %}
            <span class="hud-label text-faint">Launching Soon</span>
          {% endif %}
        </div>
      </div>
    </div>
    {% endfor %}
  </div>
</section>

<!-- 04 / AGENT SKILLS (1) -->
<section id="skills" data-filter-target="portal" data-category="skills" data-rail>
  {% include v2/section-head.html index="04" title="Agent Skills" tag="NPM CLI" %}
  {% assign hhh = site.data.skills | first %}
  <div class="bp-grid bp-cols-2">
    <div class="bp-cell">
      <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:0.85rem;">
        <img src="{{ hhh.logo | relative_url }}" alt="hey-hi-hello logo" width="48" height="48" style="border:1px solid var(--line);padding:4px;">
        <div>
          <h2 class="zv-card-title" style="margin:0;">{{ hhh.name }}</h2>
          <span class="hud-label text-accent">v{{ hhh.version }} · {{ hhh.license }} · Node.js &gt;= 20.12</span>
        </div>
      </div>
      <p class="zv-card-desc" style="margin-bottom:1rem;">{{ hhh.summary }}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ hhh.url | relative_url }}">Full Guide →</a>
        <a class="btn" href="https://www.npmjs.com/package/hey-hi-hello" target="_blank" rel="noopener noreferrer">npm ↗</a>
        <a class="btn" href="{{ hhh.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </div>
    <div class="bp-cell bp-cell-sunken" style="display:flex;flex-direction:column;justify-content:center;gap:0.85rem;">
      {% include v2/copy-box.html label="Global install" code="npm install -g hey-hi-hello" %}
      {% include v2/copy-box.html label="Initialize entry skill" code="hey-hi-hello init" %}
    </div>
  </div>
</section>

<!-- 05 / OPEN SPECS & PACKAGING -->
<section id="specs" data-filter-target="portal" data-category="specs" data-rail>
  {% include v2/section-head.html index="05" title="Open Specs & Packaging" tag="SCHEMAS & CI" %}
  {% assign cet = site.data.specs | first %}
  <div class="bp-grid bp-cols-2">
    <a class="zv-card" href="{{ cet.url | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-body">
        <span class="hud-label text-accent">{{ cet.version }} · {{ cet.license }}</span>
        <h2 class="zv-card-title">{{ cet.name }}</h2>
        <p class="zv-card-desc">{{ cet.tagline }}</p>
        <div class="zv-card-foot"><span class="hud-label text-accent">Read Spec ↗</span></div>
      </div>
    </a>
    <a class="zv-card" href="https://github.com/zvirox/release-workflows" target="_blank" rel="noopener noreferrer">
      <div class="zv-card-bar"></div>
      <div class="zv-card-body">
        <span class="hud-label text-accent">CI / CD Pipeline · v1</span>
        <h2 class="zv-card-title">release-workflows</h2>
        <p class="zv-card-desc">Shared reusable GitHub Actions workflow packaging all 6 Linux desktop apps with <code>nfpm</code> (<code>.deb</code>, <code>.rpm</code>, <code>.pkg.tar.zst</code>) and SHA-256 digests.</p>
        <div class="zv-card-foot"><span class="hud-label text-accent">View on GitHub ↗</span></div>
      </div>
    </a>
  </div>
</section>
