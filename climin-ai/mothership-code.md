---
layout: default
title: "Mothership Code — Self-Hosted AI Coding Agent for Your VPS"
description: "Mothership Code v1.0.0 (MIT): single-admin browser-based AI coding agent running on your own Linux VPS with Docker Compose, Caddy HTTPS, seven sandboxed tools, and snapshot-bound PR review."
permalink: /climin-ai/mothership-code/
rail:
  - { id: "top", label: "Top" }
  - { id: "highlights", label: "01 Features" }
  - { id: "quickstart", label: "02 Deploy" }
  - { id: "security", label: "03 Security" }
---

{% assign mc = site.data.climin_ai.products | where: "id", "mothership-code" | first %}

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent">v1.0.0 · MIT</span>
        <span class="pill">Self-Hosted VPS</span>
        <span class="pill">Docker Compose + Caddy</span>
      </div>
      <h1 class="font-display page-title">Mothership <span class="font-serif-em">Code.</span></h1>
      <p class="page-lead">{{ mc.summary }}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#quickstart">Deploy on VPS ↓</a>
        <a class="btn" href="{{ mc.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
        <a class="btn" href="{{ '/climin-ai/mothership-vibe/' | relative_url }}">Compare w/ Vibe →</a>
      </div>
    </div>
    <div class="bp-cell bp-cell-raised" style="border:1px solid var(--line-strong);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;text-align:center;">
      <img src="{{ mc.logo | relative_url }}" alt="Mothership Code logo" width="84" height="84" style="object-fit:contain;">
      <div class="hud-label text-accent">Single-Admin VPS · Caddy Auto-HTTPS</div>
      <div class="pill-row" style="justify-content:center;">
        <span class="pill">TypeScript</span>
        <span class="pill">Node 22</span>
        <span class="pill">React 19</span>
        <span class="pill">Docker Compose</span>
      </div>
    </div>
  </div>
</section>

{% include v2/section-head.html id="highlights" index="01" title="Core Features" tag="6 CAPABILITIES" %}
<div id="highlights" class="bp-grid bp-cols-3" data-reveal-group>
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Seven Sandboxed Tools</h2>
    <p class="zv-card-desc"><code>list_files</code>, <code>read_file</code>, <code>write_file</code>, <code>search_code</code>, <code>run_command</code>, <code>git_diff</code>, and read-only <code>web_fetch</code> with canonical path jails protecting <code>.git</code> and <code>.env</code>.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Four Coding Modes</h2>
    <p class="zv-card-desc"><code>build</code> implements, <code>plan</code> and <code>ask</code> stay read-only at the tool layer, and <code>/next</code> runs the next unchecked task from <code>PLAN.md</code>.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Code &amp; Chat Modes</h2>
    <p class="zv-card-desc">Code Mode handles cloned repos, diff review, and PRs. Chat Mode works repo-free with a docked Markdown Document Canvas.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">04</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Snapshot-Bound PRs</h2>
    <p class="zv-card-desc">Diffs bind to exact path + hash snapshots so stale reviews cannot ship. Discard, commit, and open a GitHub PR straight from the card.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">05</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Live Streaming Stats</h2>
    <p class="zv-card-desc">SSE token streaming, per-step token totals, throughput readout, context ring, and per-session reasoning effort selector.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">06</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Single-Admin Appliance</h2>
    <p class="zv-card-desc">No signups, no multi-tenant control plane, no external database. Works with Fireworks Nexus, custom OpenAI-compatible APIs, and Climin AI Gateway (when launched).</p>
  </div>
</div>

{% include v2/section-head.html id="quickstart" index="02" title="VPS Quickstart" tag="UBUNTU 24.04 / DEBIAN 12" %}
<div id="quickstart" class="bp-cell-lg" style="display:grid;gap:1.25rem;">
  <p class="text-muted" style="margin:0;max-width:65ch;">
    Recommended minimum: 2 vCPU, 4 GB RAM, 20+ GB SSD, Docker Compose plugin, and a DNS A record pointing at your VPS for automatic Caddy HTTPS.
  </p>
  {% include v2/copy-box.html label="1. Clone & configure .env" code="git clone https://github.com/climin-ai/mother-ship-code.git
cd mother-ship-code
cp .env.example .env && chmod 600 .env
openssl rand -hex 32   # MOTHERSHIP_ENCRYPTION_KEY
openssl rand -hex 32   # MOTHERSHIP_JWT_SECRET" %}
  {% include v2/copy-box.html label="2. Launch stack & verify health" code="docker compose up -d --build
docker compose ps
curl -fsS https://your-domain.example/healthz
curl -fsS https://your-domain.example/api/v1/health" %}
</div>

{% include v2/section-head.html id="security" index="03" title="Three-Service Security Model" tag="ISOLATED SIDECAR" %}
<div id="security" class="bp-grid bp-cols-3">
  <div class="bp-cell">
    <span class="hud-label text-accent">app</span>
    <h3 class="zv-card-title" style="margin:0.5rem 0 0.4rem;">API &amp; Web SPA</h3>
    <p class="zv-card-desc">Node 22, non-root, read-only root filesystem, zero published host ports. Encrypts API keys and GitHub tokens with AES-256-GCM.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">runner</span>
    <h3 class="zv-card-title" style="margin:0.5rem 0 0.4rem;">Command Sidecar</h3>
    <p class="zv-card-desc">Mounts only <code>/workspaces</code> and <code>/cache</code> — no database volume, no app secrets. Shell execution is disabled by default.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">caddy</span>
    <h3 class="zv-card-title" style="margin:0.5rem 0 0.4rem;">TLS Ingress</h3>
    <p class="zv-card-desc">Only container exposing ports 80/443 with automatic Let's Encrypt HTTPS and <code>HttpOnly; Secure; SameSite=Strict</code> session cookies.</p>
  </div>
</div>

{% include v2/share-strip.html %}
