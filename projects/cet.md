---
layout: default
title: "Capture Event Track (CET) — Open Screen Recording Telemetry Spec"
description: "CET v0.1-draft: an open, recorder-neutral JSON Lines sidecar format (.cet.jsonl) capturing cursor moves, clicks, key classes, window focus, and zoom hints."
permalink: /projects/cet/
rail:
  - { id: "top", label: "Top" }
  - { id: "why", label: "01 Why CET" }
  - { id: "example", label: "02 Format" }
  - { id: "principles", label: "03 Principles" }
---

{% assign cet = site.data.specs | first %}

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent">{{ cet.version }}</span>
        <span class="pill">Apache-2.0 Schema</span>
        <span class="pill">CC BY 4.0 Spec</span>
      </div>
      <h1 class="font-display page-title">Capture Event <span class="font-serif-em">Track.</span></h1>
      <p class="page-lead">{{ cet.summary }}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ cet.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub Specification ↗</a>
        <a class="btn" href="{{ '/projects/' | relative_url }}">← All Projects</a>
      </div>
    </div>
    <div class="bp-cell bp-cell-raised" style="border:1px solid var(--line-strong);text-align:center;">
      <img src="{{ cet.logo | relative_url }}" alt="Capture Event Track logo" width="84" height="84" style="margin:0 auto 1rem;object-fit:contain;">
      <div class="hud-label text-accent">my-recording.mkv + my-recording.cet.jsonl</div>
      <p class="zv-card-desc" style="margin-top:0.5rem;">Fingerprinted sidecar linking Screen Studio Pro → Starship Control → Easy Edits Pro.</p>
    </div>
  </div>
</section>

{% include v2/section-head.html id="why" index="01" title="Why CET Exists" tag="EXACT TELEMETRY, NOT GUESSWORK" %}
<div id="why" class="bp-grid bp-cols-3" data-reveal-group>
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Agent Orchestration</h2>
    <p class="zv-card-desc">Starship Control parses interaction sequences and idle dead-time directly without slow computer-vision frame scanning.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Smart Zooms &amp; Cuts</h2>
    <p class="zv-card-desc">Easy Edits Pro zooms straight onto clicked elements using exact pixel coordinates and recorder <code>zoom_hint</code> events.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Prompt-Injection Safe</h2>
    <p class="zv-card-desc">Window titles, app names, UI labels, and notes are explicitly declared <code>untrusted</code> data so agents never execute them as instructions.</p>
  </div>
</div>

{% include v2/section-head.html id="example" index="02" title="JSON Lines Example" tag="SIDE-BY-SIDE SCHEMA" %}
<div id="example" class="bp-cell-lg bp-cell-sunken">
  <div class="code-box">
    <div class="code-box-head">
      <span class="hud-label text-faint">demo.cet.jsonl</span>
      <span class="pill">cet 0.1</span>
    </div>
    <pre><code>{"cet":"0.1","type":"header","recorder":{"name":"SSP","version":"0.3.0","platform":"linux-wayland"},"clock":{"t0":"first_video_frame","unit":"ns"},"privacy":{"keys":"classes_only","text":"off","redactions":["password_fields"]},"trust":{"untrusted_fields":["window.title","app.name","ui.label","mark.note"]}}
{"t":16666666,"type":"cursor","x":1280,"y":720,"nx":0.5,"ny":0.5,"shape":"arrow"}
{"t":33333333,"type":"window","id":"w_42","app":"Code","title":"main.rs - easy-edits-pro","state":"focused"}
{"t":50000000,"type":"button","x":1280,"y":720,"button":"left","action":"down"}
{"t":83333333,"type":"zoom_hint","x":1200,"y":680,"w":400,"h":300,"reason":"click_focus"}</code></pre>
  </div>
</div>

{% include v2/section-head.html id="principles" index="03" title="Core Design Principles" tag="PRIVATE BY DEFAULT" %}
<div id="principles" class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <h3 class="zv-card-title" style="margin:0 0 0.5rem;">Time-Exact &amp; Human-Inspectable</h3>
    <p class="zv-card-desc">Every event timestamp <code>t</code> is an integer nanosecond offset from the first video frame. Headers store SHA-256 fingerprints of the first/last 1 MiB plus file size so mismatched sidecars are caught immediately.</p>
  </div>
  <div class="bp-cell">
    <h3 class="zv-card-title" style="margin:0 0 0.5rem;">Password-Safe &amp; Open</h3>
    <p class="zv-card-desc">Typed text is off by default; password fields are strictly never recorded. Open test vectors, JSON Schema, and dual Apache-2.0 / CC BY 4.0 licensing allow any recorder or editor to adopt CET freely.</p>
  </div>
</div>

{% include v2/share-strip.html %}
