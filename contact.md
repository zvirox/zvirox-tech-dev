---
layout: default
title: Contact
description: Reach Prakashpuri Gauswami (@zvirox), maintainer of Zvirox Apps Suite, hey-hi-hello, and the Climin AI coding stack.
permalink: /contact/
rail:
  - { id: "top", label: "Top" }
  - { id: "channels", label: "01 Channels" }
  - { id: "issues", label: "02 Issues" }
  - { id: "records", label: "03 Records" }
---

<section id="top" class="page-hero">
  <span class="hud-label eyebrow-accent">Get in Touch</span>
  <h1 class="font-display page-title">Contact <span class="font-serif-em">Zvirox.</span></h1>
  <p class="page-lead">
    Direct contact with Prakashpuri Gauswami (@zvirox) in Patan, Gujarat, India for licensing, bug reports, security disclosures, and product questions across all 12 projects.
  </p>
</section>

{% include v2/section-head.html id="channels" index="01" title="Direct Channels" tag="EMAIL & SECURITY" %}
<div id="channels" class="bp-grid bp-cols-3">
  <div class="bp-cell" style="display:flex;flex-direction:column;gap:0.9rem;">
    <span class="hud-label text-accent">01 / General</span>
    <h2 class="zv-card-title" style="margin:0;">General &amp; Commercial</h2>
    <p class="zv-card-desc">Project questions, AGPL-3.0 commercial dual-licensing, collaborations, or Climin AI inquiries.</p>
    <a class="btn btn-primary" style="margin-top:auto;width:fit-content;" href="mailto:info@zvirox.in">info@zvirox.in</a>
  </div>
  <div class="bp-cell" style="display:flex;flex-direction:column;gap:0.9rem;">
    <span class="hud-label text-accent">02 / Security</span>
    <h2 class="zv-card-title" style="margin:0;">Responsible Disclosure</h2>
    <p class="zv-card-desc">Vulnerability reports, IPC/sandbox findings, or confidential messages sent via encrypted email.</p>
    <a class="btn btn-primary" style="margin-top:auto;width:fit-content;" href="mailto:zvirox@proton.me">zvirox@proton.me</a>
  </div>
  <div class="bp-cell" style="display:flex;flex-direction:column;gap:0.9rem;">
    <span class="hud-label text-accent">03 / Support</span>
    <h2 class="zv-card-title" style="margin:0;">Sponsor Open Source</h2>
    <p class="zv-card-desc">Optional funding for ongoing Linux desktop, Android TV, and agent skill maintenance.</p>
    <div class="btn-row" style="margin-top:auto;">
      <a class="btn btn-sm" href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">Sponsors ↗</a>
      <a class="btn btn-sm" href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi ↗</a>
    </div>
  </div>
</div>

{% include v2/section-head.html id="issues" index="02" title="Repository Issue Trackers" tag="BUG REPORTS & PRs" %}
<div id="issues" class="bp-grid bp-cols-4">
  {% assign linux_products = site.data.download_products | where: "category", "linux" %}
  {% assign android_products = site.data.download_products | where: "category", "android" %}
  {% assign suite_products = linux_products | concat: android_products %}
  {% for p in suite_products %}
  <a class="zv-card" href="https://github.com/{{ p.repo }}/issues" target="_blank" rel="noopener noreferrer">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ p.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">{{ p.name }}</span>
      </div>
      <span class="hud-label text-accent">Issues ↗</span>
    </div>
  </a>
  {% endfor %}
  <a class="zv-card" href="https://github.com/climin-ai/mothership-vibe/issues" target="_blank" rel="noopener noreferrer">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ '/assets/images/logos/mothership-vibe.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">Mothership Vibe</span>
      </div>
      <span class="hud-label text-accent">Issues ↗</span>
    </div>
  </a>
  <a class="zv-card" href="https://github.com/climin-ai/mother-ship-code/issues" target="_blank" rel="noopener noreferrer">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ '/assets/images/logos/mothership-code.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">Mothership Code</span>
      </div>
      <span class="hud-label text-accent">Issues ↗</span>
    </div>
  </a>
  <a class="zv-card" href="https://github.com/zvirox/hey-hi-hello/issues" target="_blank" rel="noopener noreferrer">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ '/assets/images/logos/hey-hi-hello.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">hey-hi-hello</span>
      </div>
      <span class="hud-label text-accent">Issues ↗</span>
    </div>
  </a>
  <a class="zv-card" href="https://github.com/zvirox/capture-event-track/issues" target="_blank" rel="noopener noreferrer">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ '/assets/images/logos/cet.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">Capture Event Track</span>
      </div>
      <span class="hud-label text-accent">Issues ↗</span>
    </div>
  </a>
  <a class="zv-card" href="{{ '/climin-ai/gateway/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body" style="padding:1.1rem 1.25rem;gap:0.45rem;">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <img src="{{ '/assets/images/logos/climin-ai.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
        <span class="zv-card-title" style="font-size:0.98rem;">Climin AI Gateway</span>
      </div>
      <span class="hud-label text-faint">Coming Soon</span>
    </div>
  </a>
</div>

{% include v2/section-head.html id="records" index="03" title="Identity & Public Records" tag="VERIFIED MAINTAINER" %}
<div id="records" class="bp-table-wrap">
  <table class="bp-table">
    <tbody>
      <tr><th style="width:200px;">Maintainer</th><td>Prakashpuri Gauswami (@zvirox)</td></tr>
      <tr><th>Location</th><td>Patan, Gujarat, India</td></tr>
      <tr><th>Role Focus</th><td>SOC Analyst L1 / Blue Team Security Operations</td></tr>
      <tr><th>Official Website</th><td><a class="text-accent" href="https://zvirox.in">https://zvirox.in</a></td></tr>
      <tr><th>General Email</th><td><a class="text-accent" href="mailto:info@zvirox.in">info@zvirox.in</a></td></tr>
      <tr><th>Direct &amp; Security</th><td><a class="text-accent" href="mailto:zvirox@proton.me">zvirox@proton.me</a></td></tr>
      <tr><th>Support</th><td><a class="text-accent" href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">GitHub Sponsors ↗</a> · <a class="text-accent" href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi ↗</a></td></tr>
      <tr><th>GitHub Orgs</th><td><a class="text-accent" href="https://github.com/zvirox" target="_blank" rel="noopener noreferrer">github.com/zvirox ↗</a> · <a class="text-accent" href="https://github.com/climin-ai" target="_blank" rel="noopener noreferrer">github.com/climin-ai ↗</a></td></tr>
      <tr><th>Profiles</th><td><a class="text-accent" href="https://github.com/zvirox" target="_blank" rel="noopener noreferrer">GitHub</a> · <a class="text-accent" href="https://github.com/zvirox/zvirox-cyber-lab" target="_blank" rel="noopener noreferrer">Cyber Lab</a> · <a class="text-accent" href="https://x.com/prakxlife" target="_blank" rel="noopener noreferrer">X</a> · <a class="text-accent" href="https://www.linkedin.com/in/plgsevala" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a class="text-accent" href="https://www.youtube.com/@zvirox_in" target="_blank" rel="noopener noreferrer">YouTube</a></td></tr>
    </tbody>
  </table>
</div>
