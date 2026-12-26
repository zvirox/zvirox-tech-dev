---
layout: default
title: "hey-hi-hello v1.3.0 — Cross-Agent AI Skill Router & Vault"
description: "Cross-agent skill discovery, local lexical ranking (~129 ms warm), automatic hooks, and a reversible hash-verified Skill Vault for Claude Code, Codex, OpenCode, Antigravity, and Cursor."
permalink: /skills/hey-hi-hello/
redirect_from:
  - /skills/hhh/
image: /assets/images/logos/hey-hi-hello.png
rail:
  - { id: "top", label: "Top" }
  - { id: "features", label: "01 Features" }
  - { id: "install", label: "02 Install" }
  - { id: "agents", label: "03 Hooks" }
  - { id: "vault", label: "04 Vault" }
  - { id: "cli", label: "05 Commands" }
---

{% assign hhh = site.data.skills | first %}
{% assign hhh_rel = site.data.release_manifest.projects | where: "id", "hhh" | first %}
{% assign hhh_tag = hhh_rel.latest.tag_name | default: "v1.3.0" %}
{% assign hhh_ver = hhh_tag | remove_first: "v" %}

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "hey-hi-hello",
  "softwareVersion": "{{ hhh_ver }}",
  "operatingSystem": "Linux, macOS, Windows (Node.js >= 20.12.0)",
  "applicationCategory": "DeveloperApplication",
  "description": "Cross-agent skill discovery, local lexical ranking, reversible Skill Vault storage, and automatic prompt routing for AI coding agents.",
  "url": "https://zvirox.in/skills/hey-hi-hello/",
  "downloadUrl": "https://www.npmjs.com/package/hey-hi-hello",
  "license": "https://opensource.org/licenses/MIT",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  "author": { "@type": "Person", "name": "Prakashpuri Gauswami", "url": "https://zvirox.in/about/" }
}
</script>

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
        <img class="zv-card-icon" style="box-shadow:none;" src="{{ hhh.logo | relative_url }}" alt="hey-hi-hello logo" width="60" height="60">
        <div class="pill-row">
          <span class="pill pill-accent">{{ hhh_tag }}</span>
          <span class="pill">{{ hhh.license }}</span>
          <span class="pill">npm CLI</span>
        </div>
      </div>
      <h1 class="font-display page-title">hey-hi-hello</h1>
      <p class="page-lead">{{ hhh.tagline }}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#install">Install CLI ↓</a>
        <a class="btn" href="{{ hhh.repo_url }}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
        <a class="btn" href="https://www.npmjs.com/package/hey-hi-hello" target="_blank" rel="noopener noreferrer">npm Package ↗</a>
      </div>
    </div>
    <div class="code-box">
      <div class="code-box-head">
        <span class="hud-label text-faint">Warm run ~129 ms · In-process ~13 ms</span>
        <span class="pill">0 network calls</span>
      </div>
      <pre><code>$ /hey-hi-hello design an accessible settings dashboard

Task: design an accessible settings dashboard
Checked 163 skills, picked 2:

  • frontend-ui      (best match)   matched: design, accessible, settings
  • refero-design    (also useful)  matched: design, dashboard</code></pre>
    </div>
  </div>
</section>

{% include v2/section-head.html id="features" index="01" title="Core Features" tag="LOCAL LEXICAL RANKING" %}
<div id="features" class="bp-grid bp-cols-3" data-reveal-group>
  <div class="bp-cell">
    <span class="hud-label text-accent">01</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Read-Only Scanning</h2>
    <p class="zv-card-desc">Discovers <code>SKILL.md</code> files across <code>~/.claude/skills</code>, <code>~/.agents/skills</code>, <code>~/.cursor/skills</code>, <code>~/.config/opencode/skills</code>, <code>~/.gemini/config/skills</code>, and project folders.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">02</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Explainable Ranking</h2>
    <p class="zv-card-desc">Weights names higher than descriptions, boosts rare words and phrases, understands synonyms (<code>a11y</code>, <code>k8s</code>), and exposes <code>explain &lt;skill&gt; "&lt;task&gt;"</code>.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">03</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Fail-Silent Hooks</h2>
    <p class="zv-card-desc">Auto-routes every prompt on Claude Code, Codex, OpenCode, and Antigravity — skips greetings, deduplicates prompts, and backs up settings before edits.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">04</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Reversible Vault</h2>
    <p class="zv-card-desc">Moves unused skills to <code>~/.hey-hi-hello/vault</code> so they stop costing tokens on every turn while remaining discoverable by the router.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">05</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">JSON Automation</h2>
    <p class="zv-card-desc">Supports <code>--json</code> across commands (except hook stdout) so scripts, editors, and agents can query skill inventories cleanly.</p>
  </div>
  <div class="bp-cell">
    <span class="hud-label text-accent">06</span>
    <h2 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">Offline-First Updates</h2>
    <p class="zv-card-desc">Never contacts the network on its own. Only <code>hey-hi-hello update</code> talks to npm when you explicitly run it; <code>init --refresh</code> works offline.</p>
  </div>
</div>

{% include v2/section-head.html id="install" index="02" title="Installation" tag="NODE.JS >= 20.12" %}
<div id="install" class="bp-cell-lg" style="display:grid;gap:1.15rem;">
  {% include v2/copy-box.html label="Global install & interactive setup" code="npm install -g hey-hi-hello
hey-hi-hello init" %}
  {% include v2/copy-box.html label="Scriptable non-interactive setup" code="hey-hi-hello init --yes
hey-hi-hello status" %}
</div>

{% include v2/section-head.html id="agents" index="03" title="Agent Hook Matrix" tag="MANUAL + AUTOMATIC" %}
<div id="agents" class="bp-table-wrap">
  <table class="bp-table">
    <thead>
      <tr>
        <th>Coding Agent</th>
        <th>Entry Skill (<code>/hey-hi-hello</code>)</th>
        <th>Automatic Prompt Hook</th>
        <th>Setup Command</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Claude Code</strong></td><td><span class="pill pill-accent">Yes</span></td><td><span class="pill pill-accent">Yes</span></td><td><code>hey-hi-hello init --hook claude</code></td></tr>
      <tr><td><strong>Codex</strong></td><td><span class="pill pill-accent">Yes</span></td><td><span class="pill pill-accent">Yes (trust via /hooks)</span></td><td><code>hey-hi-hello init --hook codex</code></td></tr>
      <tr><td><strong>OpenCode</strong></td><td><span class="pill pill-accent">Yes</span></td><td><span class="pill pill-accent">Yes</span></td><td><code>hey-hi-hello init --hook opencode</code></td></tr>
      <tr><td><strong>Antigravity</strong></td><td><span class="pill pill-accent">Yes</span></td><td><span class="pill pill-accent">Yes</span></td><td><code>hey-hi-hello init --hook antigravity</code></td></tr>
      <tr><td><strong>Cursor</strong></td><td><span class="pill pill-accent">Yes</span></td><td><span class="pill">Manual only</span></td><td><code>hey-hi-hello init</code></td></tr>
    </tbody>
  </table>
</div>

{% include v2/section-head.html id="vault" index="04" title="Token-Saving Skill Vault" tag="HASH-VERIFIED RESTORE" %}
<div id="vault" class="bp-cell-lg" style="display:grid;gap:1.15rem;">
  <p class="text-muted" style="margin:0;max-width:68ch;">
    Dry-run is the default — nothing moves until you pass <code>--yes</code>. Keep critical skills native with <code>--keep &lt;ids...&gt;</code>. Example from the project's 28-skill test setup: <code>~930 tok → ~39 tok</code> estimated per turn (run <code>status</code> for your own real count).
  </p>
  {% include v2/copy-box.html label="Preview, vault, and restore losslessly" code="hey-hi-hello vault move --all
hey-hi-hello vault move --all --yes
hey-hi-hello vault restore --all --yes" %}
</div>

{% include v2/section-head.html id="cli" index="05" title="Command Reference" tag="QUICK CHEATSHEET" %}
<div id="cli" class="bp-table-wrap">
  <table class="bp-table">
    <thead>
      <tr><th>Command</th><th>Purpose</th></tr>
    </thead>
    <tbody>
      <tr><td><code>hey-hi-hello init</code></td><td>Install entry skill across detected agents (wizard or <code>--yes</code>)</td></tr>
      <tr><td><code>hey-hi-hello init --hook &lt;agent&gt; [--remove]</code></td><td>Enable or cleanly revert automatic prompt routing hook</td></tr>
      <tr><td><code>hey-hi-hello rank "&lt;task&gt;"</code></td><td>Find and rank the best matching skills with matched terms and paths</td></tr>
      <tr><td><code>hey-hi-hello explain &lt;skill&gt; "&lt;task&gt;"</code></td><td>Show why a specific skill did or did not match a prompt</td></tr>
      <tr><td><code>hey-hi-hello inventory</code></td><td>List every discovered skill with location and trust level</td></tr>
      <tr><td><code>hey-hi-hello status</code></td><td>Show native vs. vaulted counts and estimated per-turn token delta</td></tr>
      <tr><td><code>hey-hi-hello update</code></td><td>Upgrade npm-global install and refresh entry skills &amp; hooks</td></tr>
    </tbody>
  </table>
</div>

{% include v2/share-strip.html %}
