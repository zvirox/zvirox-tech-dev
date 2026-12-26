---
layout: default
title: "Agent Skills — Local-First AI Coding Agent Utilities"
description: "Open-source skills and local CLI routers for AI coding agents, led by hey-hi-hello v1.3.0."
permalink: /skills/
rail:
  - { id: "top", label: "Top" }
  - { id: "catalog", label: "01 Catalog" }
  - { id: "why", label: "02 Why Vault" }
---

<section id="top" class="page-hero">
  <div class="pill-row">
    <span class="pill pill-accent">Pillar 02</span>
    <span class="pill">Open Source · MIT</span>
  </div>
  <h1 class="font-display page-title">Agent <span class="font-serif-em">Skills.</span></h1>
  <p class="page-lead">
    Small, local-first tools that make Claude Code, Codex, OpenCode, Antigravity, and Cursor sharper — without dumping hundreds of idle skill descriptions into every prompt.
  </p>
</section>

{% include v2/section-head.html id="catalog" index="01" title="Published Skills" tag="INSTALL VIA NPM" %}
<div id="catalog" class="bp-grid bp-cols-2" data-reveal-group>
  {% for sk in site.data.skills %}
  <a class="zv-card" href="{{ sk.url | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-head">
      <span class="zv-card-idx">{{ sk.index }}</span>
      <span class="hud-label text-faint">{{ sk.status }}</span>
    </div>
    <div class="zv-card-media">
      <div class="zv-media-blueprint">
        {% assign sk_rel = site.data.release_manifest.projects | where: "repo", sk.repo | first %}
        <span class="hud-label text-faint">Local Lexical Rank + Vault</span>
        <span class="pill pill-accent">{{ sk_rel.latest.tag_name | default: sk.version | prepend: "" }}</span>
      </div>
    </div>
    <div class="zv-card-icon-slot">
      <img class="zv-card-icon" src="{{ sk.logo | relative_url }}" alt="{{ sk.name }} logo" width="60" height="60">
    </div>
    <div class="zv-card-body">
      <h2 class="zv-card-title">{{ sk.name }}</h2>
      <p class="zv-card-desc">{{ sk.summary }}</p>
      <div class="pill-row">
        {% for a in sk.agents %}<span class="pill">{{ a }}</span>{% endfor %}
      </div>
      <div class="zv-card-foot">
        <span class="hud-label text-accent">Full documentation ↗</span>
        <span class="hud-label text-faint">{{ sk.license }}</span>
      </div>
    </div>
  </a>
  {% endfor %}

  <div class="bp-cell bp-cell-raised" style="display:flex;flex-direction:column;justify-content:center;gap:1rem;">
    <span class="hud-label text-faint">02 / Next Up</span>
    <h2 class="zv-card-title" style="margin:0;">More Focused Skills Coming</h2>
    <p class="zv-card-desc" style="margin:0;">Each skill follows the same rule: read-only scanning, zero background network calls, reversible file moves, and honest measurements.</p>
    <div>
      <a class="btn btn-sm" href="{{ '/downloads/#skills' | relative_url }}">Install hey-hi-hello ↗</a>
    </div>
  </div>
</div>

{% include v2/section-head.html id="why" index="02" title="Why Route & Vault Skills?" tag="TOKEN EFFICIENCY" %}
<div id="why" class="bp-grid bp-cols-3">
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Find What You Forgot</h3>
    <p class="zv-card-desc">Once you install 100+ <code>SKILL.md</code> files across several agents, lexical ranking finds the right 2–3 automatically.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Stop Paying Every Turn</h3>
    <p class="zv-card-desc">Moving unused skills into <code>~/.hey-hi-hello/vault</code> keeps them discoverable by the router while cutting prompt injection overhead.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Lossless &amp; Reversible</h3>
    <p class="zv-card-desc">Dry-run by default. Nothing is deleted. <code>vault restore --all --yes</code> restores every file with hash verification.</p>
  </div>
</div>
