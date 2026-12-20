---
layout: default
title: Guides & Engineering Notes
description: Technical guides, system architecture notes, network protocol explainers, and local AI engineering write-ups from Zvirox.
permalink: /guides/
redirect_from:
  - /articles/
  - /articles/index.html
rail:
  - { id: "top", label: "Top" }
  - { id: "topics", label: "01 Topics" }
  - { id: "all", label: "02 All Guides" }
---

<section id="top" class="page-hero">
  <span class="hud-label eyebrow-accent">Documentation · Systems · Linux · AI</span>
  <h1 class="font-display page-title">Guides &amp; <span class="font-serif-em">notes.</span></h1>
  <p class="page-lead">Practical explanations of network protocols, Linux tooling, local voice AI, and agentic coding workflows written by the maintainer.</p>
</section>

{% include v2/section-head.html id="topics" index="01" title="Explore by Topic" tag="CATEGORY HUBS" %}
<div id="topics" class="bp-grid bp-cols-4">
  <a class="zv-card" href="{{ '/categories/voice-audio-ai/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      <span class="hud-label text-accent">01</span>
      <h2 class="zv-card-title" style="font-size:1.15rem;">Voice &amp; Audio AI</h2>
      <p class="zv-card-desc">Local TTS, cloning, and privacy-first offline audio tooling.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Explore ↗</span></div>
    </div>
  </a>
  <a class="zv-card" href="{{ '/categories/ai/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      <span class="hud-label text-accent">02</span>
      <h2 class="zv-card-title" style="font-size:1.15rem;">AI &amp; Coding Agents</h2>
      <p class="zv-card-desc">Model-agnostic BYOK agents, MCP servers, and local workflows.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Explore ↗</span></div>
    </div>
  </a>
  <a class="zv-card" href="{{ '/categories/networking/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      <span class="hud-label text-accent">03</span>
      <h2 class="zv-card-title" style="font-size:1.15rem;">Networking</h2>
      <p class="zv-card-desc">DNS, DHCP, SSH, and OSI fundamentals from the terminal up.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Explore ↗</span></div>
    </div>
  </a>
  <a class="zv-card" href="{{ '/categories/linux/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      <span class="hud-label text-accent">04</span>
      <h2 class="zv-card-title" style="font-size:1.15rem;">Linux Systems</h2>
      <p class="zv-card-desc">Desktop apps, Wayland capture, packaging, and local security.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Explore ↗</span></div>
    </div>
  </a>
</div>

{% include v2/section-head.html id="all" index="02" title="All Published Guides" tag="REVERSE CHRONOLOGICAL" %}
<div id="all" class="bp-grid bp-cols-3" data-reveal-group>
  {% for post in site.posts %}
  <a class="zv-card" href="{{ post.url | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-head">
      <span class="zv-card-idx">{{ forloop.index | prepend: '00' | slice: -2, 2 }}</span>
      <span class="hud-label text-faint">{{ post.date | date: "%Y-%m-%d" }}</span>
    </div>
    <div class="zv-card-body">
      <h2 class="zv-card-title" style="font-size:1.15rem;">{{ post.title }}</h2>
      <p class="zv-card-desc">{{ post.description | default: post.excerpt | strip_html | truncate: 140 }}</p>
      <div class="zv-card-foot">
        <span class="hud-label text-accent">Read guide ↗</span>
        <span class="hud-label text-faint">{{ post.categories | first | default: "Guide" }}</span>
      </div>
    </div>
  </a>
  {% endfor %}
</div>
