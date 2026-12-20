---
layout: default
title: "FAQ — Zvirox Apps Suite, Your TV Friend, Skills & Climin AI"
description: "Straight answers about Zvirox local-first desktop apps, Your TV Friend launcher, hey-hi-hello CLI, and Climin AI."
permalink: /faq/
---

<section class="page-hero">
  <span class="hud-label eyebrow-accent">Frequently Asked Questions</span>
  <h1 class="font-display page-title">Straight <span class="font-serif-em">answers.</span></h1>
  <p class="page-lead">Direct answers covering local-first privacy, packaging, Android TV launcher scope, agent skill vaulting, and Climin AI's pre-launch status.</p>
</section>

{% include v2/section-head.html index="01" title="Apps Suite & Privacy" tag="LOCAL-FIRST" %}
<div>
  <details class="faq-item" open>
    <summary>Do Zvirox desktop apps require an account or send telemetry?</summary>
    <div class="faq-body">No. All six Linux desktop apps and Your TV Friend work offline with zero accounts, zero analytics beacons, and zero background cloud sync.</div>
  </details>
  <details class="faq-item">
    <summary>Does Your TV Friend include a debloater?</summary>
    <div class="faq-body">No. Your TV Friend (<code>Your UI</code>) is a focused, plain-Java <strong>launcher-only</strong> project for Android TV and Google TV 8.0–14 with five selectable looks, 26 languages, weather, photo screensaver, and crash-watchdog rollback. Debloating tools were removed to keep the project focused and safe.</div>
  </details>
  <details class="faq-item">
    <summary>Do I have to install Starship Control to use the other Linux apps?</summary>
    <div class="faq-body">No. Every app works completely standalone. Starship Control simply connects to them over local kernel-checked Unix sockets (<code>SO_PEERCRED</code>) when you want multi-app orchestration.</div>
  </details>
  <details class="faq-item">
    <summary>Why are some Linux apps tagged Beta?</summary>
    <div class="faq-body">We label releases honestly based on real testing status. Every beta release ships working <code>.deb</code>, <code>.rpm</code>, and <code>.pkg.tar.zst</code> packages with SHA-256 checksums, updated daily at 06:00 AM IST in the <a href="{{ '/downloads/' | relative_url }}" class="text-accent">Download Portal</a>.</div>
  </details>
</div>

{% include v2/section-head.html index="02" title="Skills & Climin AI" tag="AI CODING STACK" %}
<div>
  <details class="faq-item">
    <summary>Will hey-hi-hello delete my installed skills?</summary>
    <div class="faq-body">No. Vaulting is dry-run by default and never deletes files. Skills move into <code>~/.hey-hi-hello/vault</code> with a manifest, and <code>hey-hi-hello vault restore --all --yes</code> restores every entry with hash verification.</div>
  </details>
  <details class="faq-item">
    <summary>When will Climin AI Gateway launch?</summary>
    <div class="faq-body">Climin AI Gateway is currently in pre-launch spec &amp; closed preparation. The <a href="{{ '/climin-ai/gateway/' | relative_url }}" class="text-accent">Gateway page</a> previews its architecture, three curated coding profiles, and planned launch pricing (<code>$12 / $29 / $59 / $99</code>) — signup details will be announced at launch.</div>
  </details>
  <details class="faq-item">
    <summary>What is the difference between Mothership Code and Mothership Vibe?</summary>
    <div class="faq-body"><strong>Mothership Code</strong> (<code>v1.0.0</code>, MIT) runs in a browser on your own Linux VPS via Docker Compose + Caddy. <strong>Mothership Vibe</strong> (<code>v0.1.0</code>, MIT, in development) is a native Linux desktop app (Tauri 2 + Go + Python) that opens local folders and runs a parallel multi-agent Force in isolated git worktrees.</div>
  </details>
</div>
