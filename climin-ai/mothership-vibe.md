---
layout: default
title: "Mothership Vibe — Linux Desktop AI Coding Agent with Multi-Agent Force"
description: "Mothership Vibe (MIT): native Linux Tauri 2 + Go + Python + React 19 AI coding agent with local-folder workspaces, kernel sandboxing, and a parallel Coordinator + Workers Force. Native .deb, .rpm, and .pkg.tar.zst packages."
permalink: /climin-ai/mothership-vibe/
rail:
  - { id: "top", label: "Top" }
  - { id: "force", label: "01 Force" }
  - { id: "safety", label: "02 Safety" }
  - { id: "stack", label: "03 Stack" }
  - { id: "source", label: "04 Build" }
---

{% assign mv = site.data.climin_ai.products | where: "id", "mothership-vibe" | first %}
{% assign mv_rel = site.data.release_manifest.projects | where: "id", "msv" | first %}
{% assign mv_tag = mv_rel.latest.tag_name | default: mv.version %}

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent">{{ mv_tag }} · MIT</span>
        {% if mv_rel.latest.prerelease %}
          <span class="pill pill-accent-2">Beta</span>
        {% elsif mv_rel.latest %}
          <span class="pill pill-accent">Stable</span>
        {% endif %}
        <span class="pill">Linux Wayland &amp; X11</span>
      </div>
      <h1 class="font-display page-title">Mothership <span class="font-serif-em">Vibe.</span></h1>
      <p class="page-lead">{{ mv.summary }}</p>
      <p class="hud-label text-muted" style="margin-bottom:1.5rem;">
        Desktop sibling of Mothership Code. Native <code>.deb</code>, <code>.rpm</code>, and <code>.pkg.tar.zst</code> packages sync daily from GitHub Releases with SHA-256 checksums.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{{ '/downloads/msv/' | relative_url }}">Download {{ mv_tag }} ↗</a>
        <a class="btn" href="{{ mv.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
        <a class="btn" href="{{ '/climin-ai/mothership-code/' | relative_url }}">Compare w/ Code →</a>
      </div>
    </div>
    <div class="bp-cell bp-cell-raised" style="border:1px solid var(--line-strong);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;text-align:center;">
      <img src="{{ mv.logo | relative_url }}" alt="Mothership Vibe logo" width="84" height="84" style="object-fit:contain;">
      <div class="hud-label text-accent">Native Desktop · Zero Cloud VPS Needed</div>
      <div class="pill-row" style="justify-content:center;">
        <span class="pill">Rust + Tauri 2</span>
        <span class="pill">Go 1.27</span>
        <span class="pill">Python 3.12+</span>
        <span class="pill">SQLite FTS5</span>
      </div>
    </div>
  </div>
</section>

{% include v2/section-head.html id="force" index="01" title="Multi-Agent Force" tag="COORDINATOR + 1–8 WORKERS" %}
<div id="force" class="bp-cell-lg bp-cell-sunken">
  <div class="code-box">
    <div class="code-box-head">
      <span class="hud-label text-faint">How Force Executes Safely</span>
      <span class="pill">Isolated git worktrees</span>
    </div>
    <pre><code>  Goal + Worker Count (1–8)
            │
            ▼
   [ Coordinator Session ]
     ├──► Worker 1  (git worktree: vibe/force-&lt;run&gt;/w1)
     ├──► Worker 2  (git worktree: vibe/force-&lt;run&gt;/w2)
     └──► Worker N  (git worktree: vibe/force-&lt;run&gt;/wN)
            │
            ▼  Shared append-only board.jsonl (@mentions + budgets)
   [ Per-Worker Diff Review ]  ──►  Explicit "Apply Selected Workers"
            │
            ▼
   [ Main Working Tree Snapshot ]  ──►  Commit ──► GitHub Pull Request</code></pre>
  </div>
</div>

{% include v2/section-head.html id="safety" index="02" title="Six Core Safety Guarantees" tag="LOCAL-FIRST SECURITY" %}
<div id="safety" class="bp-grid bp-cols-3" data-reveal-group>
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Loopback Only</h2>
    <p class="zv-card-desc">Go and Python sidecars bind <code>127.0.0.1</code> on random ports with per-launch bearer tokens, Host checks, and timing-safe comparison.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Folder Jail</h2>
    <p class="zv-card-desc">All 7 file tools canonicalize symlinks inside the opened workspace folder and block writes to <code>.git/</code> and <code>.env*</code>.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Kernel Sandbox</h2>
    <p class="zv-card-desc"><code>run_command</code> is off by default; when enabled it uses denylist, timeout, env scrubbing, and optional <code>bwrap</code> + Landlock + seccomp.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">04</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Per-Turn Snapshots</h2>
    <p class="zv-card-desc">Captures a git tree snapshot before every turn. One-click <strong>Revert this turn</strong> restores both working tree and index.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">05</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">OS Keyring Secrets</h2>
    <p class="zv-card-desc">Master key stays in the OS keyring; provider keys and GitHub PATs are AES-256-GCM encrypted at rest and never returned by API.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">06</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Explicit Approvals</h2>
    <p class="zv-card-desc"><code>allow</code> / <code>ask</code> / <code>deny</code> permission rules plus explicit Force apply ensure nothing merges silently.</p>
  </div>
</div>

{% include v2/section-head.html id="stack" index="03" title="Polyglot Stack & Roadmap" tag="HONEST STATUS" %}
<div id="stack" class="bp-table-wrap">
  <table class="bp-table">
    <thead>
      <tr>
        <th>Layer</th>
        <th>Technology</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Desktop Shell</td><td>Tauri 2 (Rust), OS keyring, sidecar supervision</td><td><span class="pill pill-accent">Complete</span></td></tr>
      <tr><td>Agent API</td><td>Go 1.27 + <code>chi</code> + pure-Go SQLite (WAL + FTS5)</td><td><span class="pill pill-accent">Complete</span></td></tr>
      <tr><td>Web UI</td><td>React 19 + Vite + Tailwind CSS 4 + shadcn/ui</td><td><span class="pill pill-accent">Complete</span></td></tr>
      <tr><td>Automation</td><td>Python 3.12+ FastAPI (<code>/next</code> PLAN.md workflows)</td><td><span class="pill">In Progress</span></td></tr>
      <tr><td>Cockpit &amp; Vibe Mode</td><td>Guided idea → plan → build → preview → ship</td><td><span class="pill pill-accent-2">Planned (Phase 7)</span></td></tr>
      <tr><td>Linux Packages</td><td><code>.deb</code>, <code>.rpm</code>, <code>.pkg.tar.zst</code> (AppImage/Flatpak/AUR deprecated)</td><td><span class="pill pill-accent">Live ({{ mv_tag }})</span></td></tr>
    </tbody>
  </table>
</div>

{% include v2/section-head.html id="source" index="04" title="Build From Source" tag="LINUX PREREQUISITES" %}
<div id="source" class="bp-cell-lg" style="display:grid;gap:1.25rem;">
  <p class="text-muted" style="margin:0;max-width:65ch;">
    Requires Rust stable, Node.js 22+, pnpm, <code>git</code>, <code>ripgrep</code>, and Tauri Linux dependencies (<code>libwebkit2gtk-4.1-dev</code>, <code>libgtk-3-dev</code>, <code>libayatana-appindicator3-dev</code>).
  </p>
  {% include v2/copy-box.html label="Clone & build web + desktop" code="git clone https://github.com/climin-ai/mothership-vibe.git
cd mothership-vibe
pnpm install
pnpm build:web
pnpm dev:desktop" %}
</div>

{% include v2/share-strip.html %}
