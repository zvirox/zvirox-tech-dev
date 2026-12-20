---
layout: default
title: "Linux Install & Verification Guide — DEB, RPM, Arch & Wayland"
description: "How to install and verify Zvirox Linux desktop apps across Debian/Ubuntu, Fedora/RHEL/openSUSE, and Arch/Manjaro/CachyOS using SHA-256 checksums."
permalink: /linux/
rail:
  - { id: "top", label: "Top" }
  - { id: "install", label: "01 Install" }
  - { id: "verify", label: "02 Verify" }
  - { id: "reqs", label: "03 Runtime" }
---

<section id="top" class="page-hero">
  <div class="pill-row">
    <span class="pill pill-accent">x86_64 Linux</span>
    <span class="pill">Wayland &amp; X11</span>
    <span class="pill">nfpm Packaging</span>
  </div>
  <h1 class="font-display page-title">Linux Setup <span class="font-serif-em">Guide.</span></h1>
  <p class="page-lead">
    All six Zvirox desktop apps ship as native <code>.deb</code>, <code>.rpm</code>, and <code>.pkg.tar.zst</code> packages built through our shared <code>release-workflows</code> pipeline. No AppImage bloat or third-party PPAs required.
  </p>
</section>

{% include v2/section-head.html id="install" index="01" title="Install by Distribution" tag="LOCAL PACKAGE MANAGER" %}
<div id="install" class="bp-grid bp-cols-3">
  <div class="bp-cell" style="display:grid;gap:0.9rem;">
    <span class="hud-label text-accent">Debian / Ubuntu / Pop!_OS / Mint</span>
    <h2 class="zv-card-title" style="margin:0;">DEB Package</h2>
    {% include v2/copy-box.html label="apt install" code="sudo apt install ./<app>_amd64.deb" %}
  </div>
  <div class="bp-cell" style="display:grid;gap:0.9rem;">
    <span class="hud-label text-accent">Fedora / RHEL / openSUSE</span>
    <h2 class="zv-card-title" style="margin:0;">RPM Package</h2>
    {% include v2/copy-box.html label="dnf install" code="sudo dnf install ./<app>.x86_64.rpm" %}
  </div>
  <div class="bp-cell" style="display:grid;gap:0.9rem;">
    <span class="hud-label text-accent">Arch / Manjaro / CachyOS</span>
    <h2 class="zv-card-title" style="margin:0;">Arch Package</h2>
    {% include v2/copy-box.html label="pacman -U" code="sudo pacman -U ./<app>.pkg.tar.zst" %}
  </div>
</div>

{% include v2/section-head.html id="verify" index="02" title="Verify Integrity" tag="BEFORE INSTALLING" %}
<div id="verify" class="bp-cell-lg" style="display:grid;gap:1.15rem;">
  <p class="text-muted" style="margin:0;max-width:66ch;">
    Every release publishes SHA-256 checksums alongside the binaries (and displays them right on each <a href="{{ '/downloads/' | relative_url }}" class="text-accent">Download Portal</a> card).
  </p>
  {% include v2/copy-box.html label="Verify SHA-256 digest" code="sha256sum <downloaded-file>
# Or against the release SHA256SUMS file:
sha256sum -c SHA256SUMS --ignore-missing" %}
</div>

{% include v2/section-head.html id="reqs" index="03" title="Runtime Notes" tag="AUDIO · CAPTURE · EBPF" %}
<div id="reqs" class="bp-table-wrap">
  <table class="bp-table">
    <thead>
      <tr><th>App</th><th>Key Linux Subsystem Requirements</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Starship Control</strong></td><td>Wayland or X11; Vulkan/ROCm optional for local GGUF inference</td></tr>
      <tr><td><strong>Screen Studio Pro</strong></td><td>PipeWire + <code>xdg-desktop-portal</code> (desktop backend for your compositor)</td></tr>
      <tr><td><strong>Easy Edits Pro</strong></td><td>GStreamer 1.x codecs + GPU driver for WebGPU/compositing</td></tr>
      <tr><td><strong>Audio Labs Pro</strong></td><td>PipeWire / ALSA / PulseAudio backend (CLAP &amp; LV2 plugin support)</td></tr>
      <tr><td><strong>Agentic Tuneup Pro</strong></td><td><code>systemd</code> / PolicyKit for optional system package changes</td></tr>
      <tr><td><strong>Net Watch Pro</strong></td><td>Linux kernel 5.8+ for Aya eBPF socket attribution (interface fallback on older kernels)</td></tr>
    </tbody>
  </table>
</div>
