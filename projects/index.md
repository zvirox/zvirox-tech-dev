---
layout: default
title: "Zvirox Apps Suite — Linux Desktop Apps, Android TV & CET Spec"
description: "Explore all six native Linux desktop apps (Starship Control, Screen Studio Pro, Easy Edits Pro, Audio Labs Pro, Agentic Tuneup Pro, Net Watch Pro), Your TV Friend for Android TV, and the open Capture Event Track spec."
permalink: /projects/
rail:
  - { id: "top", label: "Top" }
  - { id: "lineup", label: "01 Lineup" }
  - { id: "principles", label: "02 Craft" }
---

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent">Pillar 01</span>
        <span class="pill">6 Linux · Android TV · CET Spec</span>
      </div>
      <h1 class="font-display page-title">Zvirox <span class="font-serif-em">Apps Suite.</span></h1>
      <p class="page-lead">
        Native Rust + Tauri 2 desktop apps built for Wayland and X11 Linux, a plain-Java launcher for Android TV, and an open telemetry sidecar specification that connects capture, AI orchestration, and editing without lock-in.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ '/downloads/' | relative_url }}">Download Portal ↗</a>
        <a class="btn" href="{{ '/linux/' | relative_url }}">Linux Install Guide →</a>
      </div>
    </div>

    <!-- 8-Tile Icon Dock (4x2) -->
    {% assign linux_products = site.data.download_products | where: "category", "linux" %}
    {% assign android_products = site.data.download_products | where: "category", "android" %}
    {% assign suite_products = linux_products | concat: android_products %}
    <div class="icon-dock" aria-label="Quick app jumps">
      {% for product in suite_products %}
      <a class="icon-dock-item" href="{{ product.project_url | relative_url }}">
        {% if product.logo %}
          <img src="{{ product.logo | relative_url }}" alt="{{ product.name }}" width="42" height="42">
        {% else %}
          <span class="zv-card-monogram" style="width:42px;height:42px;box-shadow:none;">{{ product.id | upcase }}</span>
        {% endif %}
        <span class="icon-dock-label">{{ product.id | upcase }}</span>
      </a>
      {% endfor %}
      <a class="icon-dock-item" href="{{ '/projects/cet/' | relative_url }}">
        <img src="{{ '/assets/images/logos/cet.png' | relative_url }}" alt="Capture Event Track" width="42" height="42">
        <span class="icon-dock-label">CET</span>
      </a>
    </div>
  </div>
</section>

{% include v2/section-head.html id="lineup" index="01" title="Full Lineup" tag="PICK AN APP TO EXPLORE" %}
<div id="lineup" class="bp-grid bp-cols-4" data-reveal-group>
  {% for product in suite_products %}
    {% assign manifest_p = site.data.release_manifest.projects | where: "id", product.id | first %}
    {% assign idx_num = forloop.index | prepend: '00' | slice: -2, 2 %}
    <a class="zv-card" href="{{ product.project_url | relative_url }}">
      <div class="zv-card-bar"></div>
      <div class="zv-card-head">
        <span class="zv-card-idx">{{ idx_num }}</span>
        <span class="hud-label text-faint">{% if product.id == 'sc' %}Flagship{% elsif product.category == 'android' %}Android TV{% else %}Linux Desktop{% endif %}</span>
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
        <h2 class="zv-card-title">{{ product.name }}</h2>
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
      <h2 class="zv-card-title">{{ cet.name }}</h2>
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

{% include v2/section-head.html id="principles" index="02" title="Shared Guarantees" tag="EVERY APP STANDS ALONE" %}
<div id="principles" class="bp-grid bp-cols-3" data-reveal-group>
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Standalone or Orchestrated</h3>
    <p class="zv-card-desc">Run every Linux app completely on its own, or let Starship Control drive read-only inspection and approved edits over local Unix sockets.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Uniform Packaging</h3>
    <p class="zv-card-desc">Built via automated <code>nfpm</code> GitHub Actions emitting <code>.deb</code>, <code>.rpm</code>, <code>.pkg.tar.zst</code>, and <code>SHA256SUMS</code>.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Zero Telemetry</h3>
    <p class="zv-card-desc">No analytics beacons, no sign-in walls, no background cloud sync. Everything stays on your disk until you choose to export or share.</p>
  </div>
</div>

{% include v2/share-strip.html %}
