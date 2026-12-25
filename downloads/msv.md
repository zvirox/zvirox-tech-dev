---
layout: default
title: Download Mothership Vibe
description: Download native DEB, RPM, and Arch Linux packages for Mothership Vibe with automatic GitHub Releases sync, SHA-256 checksums, and install commands.
permalink: /downloads/msv/
redirect_from:
  - /downloads/mothership-vibe/
image: /assets/images/logos/mothership-vibe.png
---

{% assign msv_mp = site.data.release_manifest.projects | where: "id", "msv" | first %}
{% assign deb_asset = msv_mp.latest.assets | where: "rule_id", "deb" | first %}
{% assign rpm_asset = msv_mp.latest.assets | where: "rule_id", "rpm" | first %}
{% assign arch_asset = msv_mp.latest.assets | where: "rule_id", "arch" | first %}
{% assign msv_deb = deb_asset.name | default: "mothership-vibe_0.4.0_amd64.deb" %}
{% assign msv_rpm = rpm_asset.name | default: "mothership-vibe-0.4.0-1.x86_64.rpm" %}
{% assign msv_arch = arch_asset.name | default: "mothership-vibe-0.4.0-1-x86_64.pkg.tar.zst" %}
{% assign msv_tag = msv_mp.latest.tag_name | default: "v0.4.0" %}

{% include downloads/app-download-page.html app_id="msv" hide_tail=true %}

{% include v2/section-head.html index="03" title="Install Commands" tag="NATIVE LINUX PACKAGES" %}
<div class="bp-grid bp-cols-3">
  <div class="bp-cell" style="display:grid;gap:0.75rem;">
    <span class="hud-label text-accent">Ubuntu / Debian / Pop!_OS / Mint</span>
    {% assign deb_cmd = "sudo apt install ./" | append: msv_deb %}
    {% include v2/copy-box.html label="Install .deb" code=deb_cmd %}
  </div>
  <div class="bp-cell" style="display:grid;gap:0.75rem;">
    <span class="hud-label text-accent">Fedora / RHEL / openSUSE</span>
    {% assign rpm_cmd = "sudo dnf install ./" | append: msv_rpm %}
    {% include v2/copy-box.html label="Install .rpm" code=rpm_cmd %}
  </div>
  <div class="bp-cell" style="display:grid;gap:0.75rem;">
    <span class="hud-label text-accent">Arch Linux / Manjaro / EndeavourOS</span>
    {% assign arch_cmd = "sudo pacman -U ./" | append: msv_arch %}
    {% include v2/copy-box.html label="Install .pkg.tar.zst" code=arch_cmd %}
  </div>
</div>
<div class="bp-cell bp-cell-sunken" style="border-top:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
  <span class="hud-label text-muted">AppImage, Flatpak, and AUR builds are deprecated. Releases ship official .deb, .rpm, and .pkg.tar.zst packages exclusively.</span>
  <a class="hud-label text-accent" href="https://github.com/climin-ai/mothership-vibe/releases/tag/{{ msv_tag }}" target="_blank" rel="noopener noreferrer">{{ msv_tag }} Release Notes ↗</a>
</div>

{% include v2/section-head.html index="04" title="Verify Before Running" tag="SHA-256 INTEGRITY" %}
<div class="bp-grid bp-cols-2">
  <div class="bp-cell" style="display:grid;gap:0.75rem;">
    <span class="hud-label text-accent">Step 01</span>
    <h2 class="zv-card-title" style="margin:0;">Verify Checksums</h2>
    <p class="zv-card-desc" style="margin:0;">Compare <code>sha256sum</code> output against the digest on the package card above, or verify all assets with the release <code>SHA256SUMS</code> file.</p>
    {% include v2/copy-box.html label="Verify release SHA256SUMS" code="sha256sum -c SHA256SUMS" %}
  </div>
  <div class="bp-cell" style="display:grid;gap:0.75rem;align-content:start;">
    <span class="hud-label text-accent">Step 02</span>
    <h2 class="zv-card-title" style="margin:0;">Daily Auto-Sync &amp; Source Build</h2>
    <p class="zv-card-desc" style="margin:0;">This page syncs automatically from <code>climin-ai/mothership-vibe</code> on GitHub Releases every day at 06:00 AM IST. Prefer compiling locally? See the source build guide on the overview page.</p>
    <div class="btn-row">
      <a class="btn btn-sm" href="{{ '/climin-ai/mothership-vibe/#source' | relative_url }}">Build From Source →</a>
      <a class="btn btn-sm" href="https://github.com/climin-ai/mothership-vibe/releases" target="_blank" rel="noopener noreferrer">All Releases ↗</a>
    </div>
  </div>
</div>

{% include v2/share-strip.html %}
