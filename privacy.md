---
layout: default
title: Privacy Policy
description: Privacy statement covering zvirox.in, all 7 Linux desktop apps, Your TV Friend, Mothership Code, Climin AI Gateway, hey-hi-hello, and CET.
permalink: /privacy/
rail:
  - { id: "top", label: "Top" }
  - { id: "site", label: "01 Website" }
  - { id: "apps", label: "02 Apps" }
  - { id: "climin", label: "03 Climin AI" }
  - { id: "skills", label: "04 Skill & Spec" }
  - { id: "legal", label: "05 Contact" }
---

<section id="top" class="page-hero">
  <span class="hud-label eyebrow-accent">Privacy &amp; Data Handling</span>
  <h1 class="font-display page-title">Privacy <span class="font-serif-em">policy.</span></h1>
  <p class="page-lead">
    Plain facts about what runs locally, what hits the network, and what Zvirox never collects across every product.
  </p>
</section>

{% include v2/section-head.html id="site" index="01" title="The Website (zvirox.in)" tag="STATIC GITHUB PAGES" %}
<div id="site" class="bp-cell-lg">
  <div class="prose" style="margin:0;">
    <ul>
      <li><strong>No tracking cookies or analytics:</strong> No Google Analytics, ad networks, or tracking pixels.</li>
      <li><strong>Self-hosted assets:</strong> Fonts and scripts load from <code>zvirox.in</code> itself with a strict Content Security Policy.</li>
      <li><strong>Theme preference:</strong> Your browser stores only <code>zvirox-theme</code> (<code>"light"</code> or <code>"dark"</code>) in local <code>localStorage</code>.</li>
      <li><strong>Hosting logs:</strong> Standard HTTP routing and DDoS logs are processed by GitHub Pages under GitHub's privacy statement.</li>
      <li><strong>Email inquiries:</strong> Messages sent to <code>info@zvirox.in</code> or <code>zvirox@proton.me</code> are used solely to reply to you.</li>
    </ul>
  </div>
</div>

{% include v2/section-head.html id="apps" index="02" title="Desktop Apps & Android TV" tag="8 LOCAL-FIRST APPS" %}
<div id="apps" class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Starship Control (Linux)</h2>
    <p class="zv-card-desc">Local SQLite storage and optional local GGUF inference via <code>llama-server</code>. Connects to sibling apps over kernel-checked Unix sockets (<code>SO_PEERCRED</code>). External cloud requests happen only when you add your own API key and send a prompt.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Screen Studio Pro (Linux)</h2>
    <p class="zv-card-desc">Captures video, audio, and webcam streams locally via PipeWire and <code>xdg-desktop-portal</code>. Recordings, muxed output, and optional <code>.cet.jsonl</code> sidecars stay on your disk. Zero telemetry.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Easy Edits Pro (Linux)</h2>
    <p class="zv-card-desc">Rust, Tauri 2, React 19, and GStreamer pipelines run locally. Timelines, media renders, and project files never leave your drive. Zero accounts and zero telemetry.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Audio Labs Pro (Linux)</h2>
    <p class="zv-card-desc">Rust, Tauri 2, and React 19 audio studio. Voice cloning, STT, and stem separation run locally via ONNX/GGUF. Network access occurs only when you explicitly download optional model weights.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Agentic Tuneup Pro (Linux)</h2>
    <p class="zv-card-desc">Scans caches and packages locally and moves cleaned files to a reversible SHA-256 quarantine vault. Zero telemetry and no remote file uploads.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Net Watch Pro (Linux)</h2>
    <p class="zv-card-desc">Aya eBPF daemon tracks socket byte counters and stores 90 days of rollups inside local SQLite on your disk. No traffic logs leave your machine.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Mothership Vibe (Linux)</h2>
    <p class="zv-card-desc">Loopback-only local sidecars with per-launch bearer tokens, OS keyring master key, and AES-256-GCM encrypted provider keys/PATs. Code leaves your machine only when sent to your configured LLM API or pushed to GitHub by you.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Your TV Friend (Android TV)</h2>
    <p class="zv-card-desc">Plain-Java launcher with zero telemetry and zero ads. Optional <code>tools/photos.py</code> strips EXIF/GPS before push. Optional widgets connect directly from your TV to Open-Meteo, Binance ticker, or TMDB only if enabled.</p>
  </div>
</div>

{% include v2/section-head.html id="climin" index="03" title="Mothership Code & Climin AI Gateway" tag="SELF-HOSTED + SAAS" %}
<div id="climin" class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Mothership Code (Self-Hosted Web App)</h2>
    <p class="zv-card-desc">Runs solely on your own Linux VPS behind Caddy HTTPS. Repositories, encrypted API keys (AES-256-GCM), GitHub tokens, and admin sessions stay on your server. Zvirox receives zero data from your instance.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Climin AI Gateway (Coming Soon)</h2>
    <p class="zv-card-desc">Pre-launch commercial API designed around zero-data-retention (ZDR) commercial upstream routing. Planned policy: metadata-only usage ledgers, zero prompt or completion body storage. Final privacy notice will publish prior to public launch.</p>
  </div>
</div>

{% include v2/section-head.html id="skills" index="04" title="Agent Skill & Open Spec" tag="CLI + FORMAT" %}
<div id="skills" class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">hey-hi-hello (CLI Skill Router)</h2>
    <p class="zv-card-desc">Scans skill folders locally and read-only. Never calls the network on its own. Only <code>hey-hi-hello update</code> contacts npm when you explicitly run it.</p>
  </div>
  <div class="bp-cell">
    <h2 class="zv-card-title" style="margin:0 0 0.5rem;">Capture Event Track (CET Spec)</h2>
    <p class="zv-card-desc">Typed text is off by default, password fields are never recorded, and key events log generic classes unless you opt in. Environment strings are marked <code>untrusted</code> for agent safety.</p>
  </div>
</div>

{% include v2/section-head.html id="legal" index="05" title="Privacy Inquiries & Legal Framework" tag="DECEMBER 2026" %}
<div id="legal" class="bp-cell-lg">
  <div class="prose" style="margin:0;">
    <p>
      Questions about data handling or privacy requests can be sent to Prakashpuri Gauswami at <a href="mailto:info@zvirox.in">info@zvirox.in</a> or <a href="mailto:zvirox@proton.me">zvirox@proton.me</a>. Zvirox operates from Patan, Gujarat, India, and respects applicable privacy frameworks including India's Digital Personal Data Protection Act, 2023 (DPDP Act).
    </p>
    <p class="hud-label text-faint">Last updated: December 2026</p>
  </div>
</div>
