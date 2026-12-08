---
layout: default
title: Hey-Hi-Hello — AI Agent Skill Router
description: Cross-agent skill discovery, local lexical ranking, Skill Vault token reduction, and automatic prompt-submit routing for Claude Code, Codex, OpenCode, Antigravity, and Cursor.
permalink: /skills/hey-hi-hello/
redirect_from:
  - /skills/hhh/
image: /assets/images/logos/hey-hi-hello.png
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Hey-Hi-Hello",
  "softwareVersion": "0.3.0",
  "operatingSystem": "Linux, macOS, Windows (Node.js >= 20.12.0)",
  "applicationCategory": "DeveloperApplication",
  "description": "Cross-agent skill discovery, local lexical ranking, reversible Skill Vault storage, and automatic prompt routing for AI coding agents.",
  "url": "https://zvirox.in/skills/hey-hi-hello/",
  "downloadUrl": "https://www.npmjs.com/package/hey-hi-hello",
  "license": "https://opensource.org/licenses/MIT",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Person",
    "name": "Prakashpuri Gauswami",
    "url": "https://zvirox.in/about/"
  }
}
</script>

<div class="zv-container">

  <article class="zv-post zv-project-page">
    <a class="zv-project-back" href="{{ '/skills/' | relative_url }}">&larr; All Agent Skills</a>

    <!-- LINEAR SPLIT HERO + MOTION STAGE -->
    <section class="zv-project-hero" aria-labelledby="skill-title">
      <header class="zv-project-intro">
        <div class="zv-app-title-with-logo" style="margin-bottom:16px;">
          <img
            src="{{ '/assets/images/logos/hey-hi-hello.png' | relative_url }}"
            alt="Hey-Hi-Hello logo"
            class="zv-app-logo-lg"
            width="56"
            height="56"
            loading="eager"
          >
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="zv-badge zv-badge-stable">v0.3.0</span>
              <span class="zv-badge zv-badge-version">MIT</span>
              <span class="zv-badge zv-badge-version">Node.js &gt;= 20.12</span>
            </div>
            <h1 class="zv-post-title" id="skill-title" style="margin:0;">Hey-Hi-Hello</h1>
          </div>
        </div>

        <p class="zv-post-description">
          Reads the <code>SKILL.md</code> skills already installed on your machine, ranks the few matches for your prompt locally, offloads idle skills into a reversible Vault, and feeds exact skill paths to your coding agent automatically.
        </p>

        <div class="zv-project-tags" aria-label="Supported Platforms and Technologies">
          <span class="zv-tag">TypeScript CLI</span>
          <span class="zv-tag">SKILL.md</span>
          <span class="zv-tag">Claude Code</span>
          <span class="zv-tag">Codex</span>
          <span class="zv-tag">OpenCode</span>
          <span class="zv-tag">Antigravity</span>
          <span class="zv-tag">Cursor</span>
        </div>

        <div class="zv-project-actions">
          <a href="#install" class="zv-button zv-button-primary">
            Install CLI →
          </a>
          <a href="https://github.com/zvirox/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-button zv-button-secondary">
            GitHub Repository ↗
          </a>
          <a href="https://www.npmjs.com/package/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-project-text-link">npm package ↗</a>
        </div>
      </header>

      <!-- Hero Motion Stage -->
      <figure class="zv-project-motion-stage" aria-hidden="true">
        <div class="zv-stage-topbar">
          <span class="zv-visual-badge"><span class="zv-dot zv-dot-emerald"></span> HEY-HI-HELLO · RANK &amp; VAULT</span>
          <span class="zv-visual-code">0 NETWORK CALLS</span>
        </div>
        <div class="zv-stage-canvas">
          <div class="zv-stage-panel" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; font-family:var(--zv-font-mono); font-size:11px; color:#A1A3AB; margin-bottom:10px;">
              <span>$ hey-hi-hello rank "audit api auth" --top 3</span>
              <span style="color:#38B6F0;">CACHED INDEX</span>
            </div>
            <div class="zv-hhh-stage-rows">
              <div class="zv-hhh-stage-row">
                <span class="zv-hhh-stage-id">security-audit</span>
                <span class="zv-hhh-stage-bar"><span class="zv-hhh-score-fill" style="width:94%;"></span></span>
                <span class="zv-hhh-stage-band">strong</span>
              </div>
              <div class="zv-hhh-stage-row">
                <span class="zv-hhh-stage-id">review-security</span>
                <span class="zv-hhh-stage-bar"><span class="zv-hhh-score-fill zv-hhh-fill-alt" style="width:76%;"></span></span>
                <span class="zv-hhh-stage-band">relevant</span>
              </div>
              <div class="zv-hhh-stage-row">
                <span class="zv-hhh-stage-id">vaulted skills (idle)</span>
                <span class="zv-hhh-stage-bar"><span style="display:block; height:100%; width:12%; background:#2C2E33;"></span></span>
                <span class="zv-hhh-stage-band" style="color:#7C7E87;">offloaded</span>
              </div>
            </div>
          </div>
          <div class="zv-stage-metrics-row">
            <div class="zv-stage-metric"><span>Warm Rank</span><strong>~129 ms</strong></div>
            <div class="zv-stage-metric"><span>Test Suite</span><strong>280 Passed</strong></div>
            <div class="zv-stage-metric"><span>Agents</span><strong>5 Supported</strong></div>
          </div>
        </div>
      </figure>
    </section>

    <!-- MEASURED NUMBERS -->
    <section class="zv-section" style="padding-top:12px;">
      <div class="zv-numbers-grid">
        <div class="zv-number-card">
          <span class="zv-number-val">11</span>
          <span class="zv-number-label">CLI Commands</span>
          <span class="zv-number-sub">rank, scan, vault, init, hook, update…</span>
        </div>
        <div class="zv-number-card">
          <span class="zv-number-val">5</span>
          <span class="zv-number-label">Coding Agents</span>
          <span class="zv-number-sub">Claude, Codex, OpenCode, Antigravity, Cursor</span>
        </div>
        <div class="zv-number-card">
          <span class="zv-number-val">~129 ms</span>
          <span class="zv-number-label">Warm Rank Median</span>
          <span class="zv-number-sub">275-skill Linux inventory (~245 ms cold)</span>
        </div>
        <div class="zv-number-card">
          <span class="zv-number-val">280</span>
          <span class="zv-number-label">Automated Tests</span>
          <span class="zv-number-sub">Ubuntu, macOS &amp; Windows CI</span>
        </div>
        <div class="zv-number-card">
          <span class="zv-number-val">0</span>
          <span class="zv-number-label">Background Calls</span>
          <span class="zv-number-sub">Only opt-in <code>update</code> hits npm</span>
        </div>
      </div>
    </section>

    <div class="zv-post-content zv-project-content">
      <h2>What Problem It Solves</h2>
      <p>
        Installing dozens of <code>SKILL.md</code> skills across coding agents creates two immediate problems:
      </p>
      <ul>
        <li><strong>Skill amnesia:</strong> Once you pass twenty or two hundred skills, neither you nor the model remembers the exact skill name when a matching task arrives.</li>
        <li><strong>Per-turn prompt tax:</strong> Coding agents read every natively installed skill's <code>name</code> and <code>description</code> on every single chat turn, burning context budget whether a skill applies or not.</li>
      </ul>
      <p>
        <strong>Hey-Hi-Hello</strong> fixes both locally. It indexes your skill directories into a fast cache, ranks only the relevant matches for your prompt, lets you move unused skills into a reversible <strong>Skill Vault</strong> with SHA-256 verification, and injects only matching <code>SKILL.md</code> file paths right when you submit a prompt.
      </p>

      <h2 id="install">Installation &amp; Setup</h2>
      <p>
        Requires <strong>Node.js 20.12 or newer</strong> with zero native C++ build dependencies (avoiding binary compile failures on Windows or locked-down Linux boxes).
      </p>

      <h3>1. Install the Global CLI (Recommended)</h3>
      <pre><code>npm install -g hey-hi-hello
hey-hi-hello --version</code></pre>

      <h3>2. Install Entry Skills Into Detected Agents</h3>
      <pre><code># Interactive setup wizard in your terminal
hey-hi-hello init

# Non-interactive install across all detected agents
hey-hi-hello init --yes

# Explicit agent selection + create ~/.hey-hi-hello/vault
hey-hi-hello init --agents claude,codex,opencode --vault</code></pre>

      <h3>3. Zero-Install Execution or Skills CLI</h3>
      <pre><code># Run a one-off rank query via npx without global install
npx hey-hi-hello rank "debug flaky playwright selector"

# Install the root entry SKILL.md directly
npx skills add zvirox/hey-hi-hello</code></pre>

      <h3>4. Build from Source</h3>
      <pre><code>git clone https://github.com/zvirox/hey-hi-hello.git
cd hey-hi-hello
npm ci
npm run build      # bundles src/cli.ts -&gt; dist/cli.js
npm run check      # typecheck + Biome lint + 280 Vitest tests
hey-hi-hello init --refresh</code></pre>

      <h2>Usage Examples</h2>

      <h3>Manual Prompt Routing (<code>/hey-hi-hello</code>)</h3>
      <p>
        Inside Claude Code, Codex, OpenCode, Cursor, or Antigravity, start a prompt with <code>/hey-hi-hello</code> followed by your plain task description:
      </p>
      <pre><code>/hey-hi-hello design an accessible settings dashboard</code></pre>
      <p>
        The entry skill executes <code>hey-hi-hello rank "&lt;your task&gt;" --json --top 3</code>, inspects the top selected entries, reads only those exact <code>SKILL.md</code> files, and ignores the remaining hundreds of dormant skills.
      </p>

      <h3>CLI Ranking Output &amp; Machine JSON</h3>
      <pre><code>$ hey-hi-hello rank "audit API dependencies and config parsing"
Task: audit API dependencies and config parsing
Checked 437 skills, picked 2:

  • security-audit   [unknown]  matched: audit, dependencies, config
  • review-security  [unknown]  matched: security, audit</code></pre>
      <p>
        Pass <code>--json</code> (with optional <code>--pretty</code>) for scripts or agent tool invocations. Every JSON document returns deterministic <code>selected[]</code>, <code>nearMisses[]</code> (top two near-threshold candidates for empty debugging), <code>deferred[]</code>, and <code>timing</code> telemetry:
      </p>
      <pre><code>hey-hi-hello rank "security audit an API" --json --pretty</code></pre>

      <h3>Explaining Decisions &amp; Auditing Inventory</h3>
      <pre><code># See why a specific skill matched or fell below minimum_score (55)
hey-hi-hello explain frontend-ui "make this table accessible on mobile"

# Read-only scan listing discovered roots, duplicates, and malformed frontmatter
hey-hi-hello scan

# Full skill inventory with scope (project/agent/global/shared/vault) and trust
hey-hi-hello inventory --json</code></pre>

      <h2>Automatic Prompt-Submit Hooks</h2>
      <p>
        Instead of typing <code>/hey-hi-hello</code> before every prompt, wire an automatic adapter hook so matching skills are injected only when your prompt scores above threshold. Hooks skip greetings and one-word prompts, dedupe identical prompts per session via SHA hashes (never saving prompt text), cap injections at 50 per session, enforce a 2 MB stdin cap, and <strong>fail silent</strong> (exit <code>0</code> with empty stdout on error) so a hook failure never blocks your prompt.
      </p>
      <pre><code># Claude Code (merges UserPromptSubmit hook into ~/.claude/settings.json with 0600 backup)
hey-hi-hello init --hook claude

# Codex (merges UserPromptSubmit hook into ~/.codex/hooks.json; approve via /hooks)
hey-hi-hello init --hook codex

# OpenCode (writes local prompt hook plugin into ~/.config/opencode/plugins/)
hey-hi-hello init --hook opencode

# Antigravity (merges PreInvocation command handler into ~/.gemini/config/hooks.json)
hey-hi-hello init --hook antigravity

# Remove any wired hook cleanly without touching unrelated settings
hey-hi-hello init --hook claude --remove</code></pre>

      <div class="zv-table-wrap">
        <table class="zv-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Adapter Path</th>
              <th>Delivery Mode</th>
              <th>Honest Status (v0.3.0)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Claude Code</strong></td>
              <td><code>~/.claude/settings.json</code></td>
              <td>Plain stdout context hint (up to 3 skills)</td>
              <td>Confirmed in headless Linux session (2026-12-07)</td>
            </tr>
            <tr>
              <td><strong>Codex</strong></td>
              <td><code>~/.codex/hooks.json</code></td>
              <td>Plain stdout context hint; requires <code>/hooks</code> trust</td>
              <td>Settings merge, backup, and Codex event test-verified</td>
            </tr>
            <tr>
              <td><strong>OpenCode</strong></td>
              <td><code>~/.config/opencode/plugins/</code></td>
              <td>Local plugin mutating prompt draft</td>
              <td>Built against plugin API; live-session test pending</td>
            </tr>
            <tr>
              <td><strong>Antigravity</strong></td>
              <td><code>~/.gemini/config/hooks.json</code></td>
              <td><code>PreInvocation</code> JSON <code>injectSteps</code></td>
              <td>CLI contract &amp; 216-link symlink vault tested; live session pending</td>
            </tr>
            <tr>
              <td><strong>Cursor</strong></td>
              <td><code>~/.cursor/skills/</code></td>
              <td>Manual <code>/hey-hi-hello</code> entry skill</td>
              <td><code>beforeSubmitPrompt</code> schema lacks context injection</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Architecture Pipeline</h2>
      <p>
        One local pass resolves roots deterministically (<code>Project &gt; Agent &gt; Global &gt; Shared &gt; Vault</code>), checks canonical symlink targets, scores metadata cleanly, and outputs either human text or structured JSON:
      </p>

      <!-- Architecture Schematic SVG -->
      <div class="zv-teardown-schematic" aria-label="Hey-Hi-Hello Local Routing Architecture">
        <div class="zv-teardown-header">
          <div class="zv-teardown-title-wrap">
            <span class="zv-teardown-category">SKILL ROUTER ARCHITECTURE</span>
            <span class="zv-teardown-subtitle">Single ESM Bundle · Read-Only Scanner · Reversible SHA-256 Vault</span>
          </div>
          <span class="zv-teardown-shield">0 NATIVE DEPS · 0 NETWORK</span>
        </div>
        <div class="zv-teardown-body">
          <svg class="zv-teardown-svg" viewBox="0 0 840 330" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Col 1: Input & Guard -->
            <rect x="20" y="20" width="235" height="240" rx="8" fill="#0B0C0E" stroke="#3355FF" stroke-opacity="0.55" stroke-width="1.5"/>
            <rect x="20" y="20" width="235" height="32" rx="8" fill="#14161D"/>
            <text x="137" y="40" font-family="monospace" font-size="11" font-weight="600" fill="#F5F5F6" text-anchor="middle">1. PROMPT &amp; GUARD</text>

            <rect x="35" y="68" width="205" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="90" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Manual or Hook Trigger</text>
            <text x="48" y="108" font-family="monospace" font-size="9.5" fill="#38B6F0">/hey-hi-hello | UserPromptSubmit</text>

            <rect x="35" y="134" width="205" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="156" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Session Recursion Guard</text>
            <text x="48" y="174" font-family="monospace" font-size="9.5" fill="#22C55E">Prompt hash dedupe · 50-turn cap</text>

            <rect x="35" y="200" width="205" height="46" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="220" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#F5F5F6">Fail-Silent Safety</text>
            <text x="48" y="236" font-family="monospace" font-size="9.5" fill="#8A8B91">2 MB stdin cap · exit 0 on err</text>

            <!-- Arrow 1 -> 2 -->
            <path d="M 255,140 L 295,140" stroke="#3355FF" stroke-width="2"/>
            <polygon points="300,140 290,135 290,145" fill="#3355FF"/>

            <!-- Col 2: Scanner & Ranker -->
            <rect x="300" y="20" width="245" height="240" rx="8" fill="#0B0C0E" stroke="#2C2E33" stroke-width="1.5"/>
            <rect x="300" y="20" width="245" height="32" rx="8" fill="#14161D"/>
            <text x="422" y="40" font-family="monospace" font-size="11" font-weight="600" fill="#F5F5F6" text-anchor="middle">2. INDEX CACHE &amp; RANKER</text>

            <rect x="315" y="68" width="215" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="328" y="90" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Canonical Scanner</text>
            <text x="328" y="108" font-family="monospace" font-size="9.5" fill="#38B6F0">realpathSync + trust provenance</text>

            <rect x="315" y="134" width="215" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="328" y="156" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Calibrated Coverage Scorer</text>
            <text x="328" y="174" font-family="monospace" font-size="9.5" fill="#22C55E">name 1.0 · tags .92 · desc .78</text>

            <rect x="315" y="200" width="215" height="46" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="328" y="220" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#F5F5F6">Budgets &amp; Dependencies</text>
            <text x="328" y="236" font-family="monospace" font-size="9.5" fill="#8A8B91">floor 55 · max 12,000 tokens</text>

            <!-- Arrow 2 -> 3 -->
            <path d="M 545,140 L 585,140" stroke="#22C55E" stroke-width="2"/>
            <polygon points="590,140 580,135 580,145" fill="#22C55E"/>

            <!-- Col 3: Vault & Output -->
            <rect x="590" y="20" width="230" height="240" rx="8" fill="#0B0C0E" stroke="#2C2E33" stroke-width="1.5"/>
            <rect x="590" y="20" width="230" height="32" rx="8" fill="#14161D"/>
            <text x="705" y="40" font-family="monospace" font-size="11" font-weight="600" fill="#38B6F0" text-anchor="middle">3. VAULT &amp; DELIVERY</text>

            <rect x="605" y="68" width="200" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="618" y="90" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">~/.hey-hi-hello/vault/</text>
            <text x="618" y="108" font-family="monospace" font-size="9.5" fill="#4ADE80">Atomic manifest + SHA-256</text>

            <rect x="605" y="134" width="200" height="54" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="618" y="156" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Symlink Farm Support</text>
            <text x="618" y="174" font-family="monospace" font-size="9.5" fill="#38B6F0">Preserves link targets lossless</text>

            <rect x="605" y="200" width="200" height="46" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="618" y="220" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#F5F5F6">Top Match Injection</text>
            <text x="618" y="236" font-family="monospace" font-size="9.5" fill="#8A8B91">--json | injectSteps | stdout</text>

            <!-- Bottom Invariant Strip -->
            <rect x="20" y="276" width="800" height="36" rx="6" fill="#0B0C0E" stroke="#22C55E" stroke-opacity="0.5" stroke-width="1"/>
            <text x="420" y="299" font-family="monospace" font-size="10.5" font-weight="600" fill="#4ADE80" text-anchor="middle">NEVER EXECUTES BUNDLED SKILL SCRIPTS · NEVER REWRITES SKILL.MD FILES · LOSSLESS RESTORE</text>
          </svg>
        </div>
      </div>

      <h2>The Skill Vault (Token Savings &amp; Lossless Restore)</h2>
      <p>
        Every skill sitting inside an agent's native skill folder consumes prompt tokens on every turn. <code>hey-hi-hello vault</code> moves inactive skills into <code>~/.hey-hi-hello/vault/</code> while keeping them discoverable to <code>rank</code> by real path. Every move is recorded in <code>manifest.json</code> with content hashes so restoration is byte-identical.
      </p>
      <pre><code># Preview what will move (dry run by default; zero files touched)
hey-hi-hello vault move --all

# Move all skills except the entry skill and pinned favorites
hey-hi-hello vault move --all --keep hey-hi-hello systematic-debugging --yes

# Scope vault operations to one agent (e.g. Antigravity symlink farm or OpenCode)
hey-hi-hello vault move --all --agent antigravity --yes

# Check native vs vaulted counts and estimated per-turn tokens saved
hey-hi-hello status

# Restore every vaulted skill back to its exact original path (hash-verified)
hey-hi-hello vault restore --all --yes</code></pre>
      <p>
        On maintainer Linux verification runs, vaulting 442 installed skills reduced estimated native skill tokens per turn from <code>28,567</code> to <code>156</code> (restoring all 5,395 entries byte-identically), and across a full five-agent v0.3.0 workspace (1,485 of 1,490 skills vaulted), estimated per-turn injection dropped from <code>~184,559</code> to <code>~195</code> tokens while preserving routing access to every vaulted skill.
      </p>

      <h2>Complete CLI Command Reference</h2>
      <div class="zv-table-wrap">
        <table class="zv-table">
          <thead>
            <tr>
              <th>Command</th>
              <th>Mutates Disk?</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>rank "&lt;prompt&gt;"</code></td>
              <td>Read-only (writes index cache)</td>
              <td>Scores skills, enforces budgets/dependencies, outputs top matches &amp; paths</td>
            </tr>
            <tr>
              <td><code>scan</code></td>
              <td>Read-only</td>
              <td>Discovers <code>SKILL.md</code> across roots, detects malformed files &amp; collisions</td>
            </tr>
            <tr>
              <td><code>init</code></td>
              <td>Yes (with flags/wizard)</td>
              <td>Installs entry skill, creates vault, wires/removes agent hooks, refreshes stamps (<code>--refresh</code>)</td>
            </tr>
            <tr>
              <td><code>vault move | restore</code></td>
              <td>Dry run by default (<code>--yes</code> applies)</td>
              <td>Offloads idle skills to vault and restores exact originals with SHA-256 checks</td>
            </tr>
            <tr>
              <td><code>status</code></td>
              <td>Read-only</td>
              <td>Reports native vs vaulted counts, estimated token savings, and config/privacy state</td>
            </tr>
            <tr>
              <td><code>inventory</code></td>
              <td>Read-only</td>
              <td>Lists every discovered skill with scope, trust level, agent, and vault status</td>
            </tr>
            <tr>
              <td><code>explain &lt;skill&gt; "&lt;prompt&gt;"</code></td>
              <td>Read-only</td>
              <td>Shows exact score breakdown, matched fields/terms, or exclusion reason</td>
            </tr>
            <tr>
              <td><code>config</code></td>
              <td>Read-only</td>
              <td>Prints resolved configuration, active config file path, and expanded vault location</td>
            </tr>
            <tr>
              <td><code>doctor</code></td>
              <td>Read-only</td>
              <td>Verifies config validity, entry skill stamps, hook execution, vault manifest integrity, and cache</td>
            </tr>
            <tr>
              <td><code>hook</code></td>
              <td>Session hash log</td>
              <td>Internal stdin/stdout adapter invoked automatically by agent prompt hooks</td>
            </tr>
            <tr>
              <td><code>update</code></td>
              <td>Upgrades package (opt-in network)</td>
              <td>Checks npm (<code>--check</code> / <code>--dry-run</code>), upgrades install, and runs <code>init --refresh</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Common Flags &amp; Exit Codes</h3>
      <ul>
        <li><strong>Output &amp; ranking flags:</strong> <code>--json</code>, <code>--pretty</code>, <code>--top &lt;n&gt;</code>, <code>--min-score &lt;0-100&gt;</code>, <code>--strict-trust</code>, <code>--cwd &lt;dir&gt;</code>, <code>--custom &lt;paths...&gt;</code>, <code>--config &lt;file&gt;</code>, <code>--no-cache</code>.</li>
        <li><strong>Exit codes:</strong> <code>0</code> Success · <code>1</code> Update failed · <code>2</code> Usage/config error (fail-closed) · <code>3</code> Internal error.</li>
      </ul>

      <h2>Configuration (<code>config.yaml</code>) &amp; Trust Provenance</h2>
      <p>
        Configuration is optional; defaults load directly when no file exists. Overrides check <code>--config &lt;file&gt;</code>, then <code>HEY_HI_HELLO_CONFIG</code>, then platform defaults (<code>$XDG_CONFIG_HOME/hey-hi-hello/config.yaml</code> on Linux, <code>~/Library/Application Support/hey-hi-hello/config.yaml</code> on macOS, <code>%APPDATA%\hey-hi-hello\config.yaml</code> on Windows).
      </p>
      <pre><code>mode: manual
vault:
  enabled: true
  path: ~/.hey-hi-hello/vault
visibility:
  level: transparent     # minimal | transparent | verbose
  show_scores: false
  show_reasons: true
  show_activation_status: true
  show_trust: true
dependencies:
  rust-development:
    - testing-strategy
    - error-handling
safety:
  default_trust: unknown
  strict_trust: false
  trusted_directories:
    - ~/.agents/skills
  disabled_directories: []
ranking:
  strategy: bm25
  minimum_score: 55
  primary_limit: 5
  supporting_limit: 3
  max_activated: 8
  max_context_tokens: 12000</code></pre>

      <h2>Honest Trade-Offs &amp; Measured Accuracy</h2>
      <p>
        Rather than hiding limitations behind cherry-picked benchmarks, <code>docs/VERIFICATION.md</code> publishes both eval scores from the repository:
      </p>
      <ul>
        <li><strong>Tuning vs. held-out lexical recall:</strong> <code>npm run eval</code> achieves <strong>96% top-3</strong> on the 50-prompt tuning set and <strong>33% top-3</strong> on a blind 30-prompt held-out set where conversational phrasing has little lexical overlap with a skill's <code>SKILL.md</code> wording. Inspect empty queries immediately with <code>rank --json</code> (which exposes <code>nearMisses</code>) or <code>explain</code>.</li>
        <li><strong>Platform verification:</strong> Linux workflows are extensively verified on live inventories, and all 280 automated tests run across Ubuntu, macOS, and Windows CI on every push. Interactive real-hardware checks on macOS and Windows remain unverified in the wild.</li>
      </ul>

      <h2>Upgrading &amp; Diagnostics</h2>
      <pre><code># Check npm for newer releases without changing files
hey-hi-hello update --check

# Upgrade to latest, refresh installed agent entry skills/hooks, print rollback
hey-hi-hello update --yes

# Verify entire setup (config, entry skill stamps, hooks, vault manifest hashes)
hey-hi-hello doctor</code></pre>
    </div>

    <nav class="zv-project-navigation" aria-label="Skill navigation">
      <a href="{{ '/skills/' | relative_url }}" class="zv-project-back" style="margin-bottom:0;">
        &larr; All Agent Skills
      </a>
      <a href="https://github.com/zvirox/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-project-text-link">
        View Source on GitHub ↗
      </a>
    </nav>

  </article>

</div>
