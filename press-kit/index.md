---
layout: default
title: "Press Kit — Zvirox Logos, Icons & Brand Palette"
description: "Download official Zvirox wordmarks, all 7 app logos, hey-hi-hello, Climin AI, Mothership logos, and verified Light/Dark palette tokens."
permalink: /press-kit/
---

<section class="page-hero">
  <span class="hud-label eyebrow-accent">Brand &amp; Media Assets</span>
  <h1 class="font-display page-title">Press <span class="font-serif-em">Kit.</span></h1>
  <p class="page-lead">Official wordmarks, product icons, and exact verified Light ("Halftone Cyan") and Dark ("Crimson") hex tokens for articles, videos, and community posts.</p>
</section>

{% include v2/section-head.html index="01" title="Wordmarks & Ecosystem Logos" tag="PNG ASSETS" %}
<div class="bp-grid bp-cols-4">
  <div class="bp-cell" style="text-align:center;">
    <div style="background:#FFFFFF;padding:1.25rem;border:1px solid var(--line);margin-bottom:0.75rem;">
      <img src="{{ '/assets/images/zvirox-logo.png' | relative_url }}" alt="Zvirox Light Logo" style="height:40px;width:auto;margin:0 auto;">
    </div>
    <div class="hud-label text-strong">Zvirox (Light)</div>
  </div>
  <div class="bp-cell" style="text-align:center;">
    <div style="background:#160709;padding:1.25rem;border:1px solid var(--line);margin-bottom:0.75rem;">
      <img src="{{ '/assets/images/zvirox-logo-dark.png' | relative_url }}" alt="Zvirox Dark Logo" style="height:40px;width:auto;margin:0 auto;">
    </div>
    <div class="hud-label text-strong">Zvirox (Dark)</div>
  </div>
  <div class="bp-cell" style="text-align:center;">
    <div style="background:var(--bg-raised);padding:1.25rem;border:1px solid var(--line);margin-bottom:0.75rem;">
      <img src="{{ '/assets/images/logos/climin-ai.png' | relative_url }}" alt="Climin AI Gateway Logo" style="height:48px;width:auto;margin:0 auto;">
    </div>
    <div class="hud-label text-strong">Climin AI Gateway</div>
  </div>
  <div class="bp-cell" style="text-align:center;">
    <div style="background:var(--bg-raised);padding:1.25rem;border:1px solid var(--line);margin-bottom:0.75rem;">
      <img src="{{ '/assets/images/logos/mothership-code.png' | relative_url }}" alt="Mothership Code Logo" style="height:48px;width:auto;margin:0 auto;">
    </div>
    <div class="hud-label text-strong">Mothership Code</div>
  </div>
</div>

{% include v2/section-head.html index="02" title="App, Skill & Spec Icons" tag="10 PRODUCTS" %}
<div class="bp-grid bp-cols-4">
  {% assign linux_products = site.data.download_products | where: "category", "linux" %}
  {% assign android_products = site.data.download_products | where: "category", "android" %}
  {% assign suite_products = linux_products | concat: android_products %}
  {% for p in suite_products %}
  <div class="bp-cell" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
    <img src="{{ p.logo | relative_url }}" alt="{{ p.name }}" width="64" height="64" style="object-fit:contain;">
    <div class="hud-label text-strong">{{ p.name }}</div>
    <a class="hud-label text-accent" href="{{ p.logo | relative_url }}" download>PNG ↓</a>
  </div>
  {% endfor %}
  {% assign hhh = site.data.skills | first %}
  <div class="bp-cell" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
    <img src="{{ hhh.logo | relative_url }}" alt="hey-hi-hello" width="64" height="64" style="object-fit:contain;">
    <div class="hud-label text-strong">{{ hhh.name }}</div>
    <a class="hud-label text-accent" href="{{ hhh.logo | relative_url }}" download>PNG ↓</a>
  </div>
  {% assign cet = site.data.specs | first %}
  <div class="bp-cell" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
    <img src="{{ cet.logo | relative_url }}" alt="Capture Event Track" width="64" height="64" style="object-fit:contain;">
    <div class="hud-label text-strong">{{ cet.name }}</div>
    <a class="hud-label text-accent" href="{{ cet.logo | relative_url }}" download>PNG ↓</a>
  </div>
  <div class="bp-cell" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
    <img src="{{ '/assets/images/logos/mothership-vibe.png' | relative_url }}" alt="Mothership Vibe" width="64" height="64" style="object-fit:contain;">
    <div class="hud-label text-strong">Mothership Vibe</div>
    <a class="hud-label text-accent" href="{{ '/assets/images/logos/mothership-vibe.png' | relative_url }}" download>PNG ↓</a>
  </div>
</div>

{% include v2/section-head.html index="03" title="Brand Color Tokens" tag="VERIFIED HEX SWATCHES" %}
<div class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <div class="hud-label text-accent" style="margin-bottom:0.85rem;">Light Mode — Halftone Cyan</div>
    <div style="display:grid;gap:0.5rem;">
      {% assign light_sw = "#FFFFFF|Background,#EEF6FF|Surface Tint,#FF5CAE|Accent Pink,#00A3D9|Primary Cyan,#0B3D91|Ink Blue" | split: "," %}
      {% for sw in light_sw %}
        {% assign parts = sw | split: "|" %}
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span style="width:32px;height:32px;background:{{ parts[0] }};border:1px solid var(--line-strong);flex-shrink:0;"></span>
          <code style="font-family:var(--font-mono);font-size:0.85rem;">{{ parts[0] }}</code>
          <span class="hud-label text-faint">{{ parts[1] }}</span>
        </div>
      {% endfor %}
    </div>
  </div>
  <div class="bp-cell">
    <div class="hud-label text-accent" style="margin-bottom:0.85rem;">Dark Mode — Crimson</div>
    <div style="display:grid;gap:0.5rem;">
      {% assign dark_sw = "#160709|Background,#251012|Surface,#E8263C|Primary Crimson,#F2D7B6|Accent Champagne,#FBECEE|Text Blush" | split: "," %}
      {% for sw in dark_sw %}
        {% assign parts = sw | split: "|" %}
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span style="width:32px;height:32px;background:{{ parts[0] }};border:1px solid var(--line-strong);flex-shrink:0;"></span>
          <code style="font-family:var(--font-mono);font-size:0.85rem;">{{ parts[0] }}</code>
          <span class="hud-label text-faint">{{ parts[1] }}</span>
        </div>
      {% endfor %}
    </div>
  </div>
</div>
