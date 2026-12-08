---
layout: default
title: Agent Skills
description: Local-first skills, CLI routers, and SKILL.md capabilities built by Zvirox for Claude Code, Codex, OpenCode, Cursor, and Antigravity.
permalink: /skills/
redirect_from:
  - /agent-skills/
image: /assets/images/logos/hey-hi-hello.png
---

<div class="zv-container">

  <!-- HERO SECTION -->
  <section class="zv-about-hero">
    <div class="zv-about-hero-content">
      <div class="zv-card-category">Agent Skills · Local-first workflows</div>
      <h1 class="zv-about-hero-title">
        Skills that stay local <span>until your task needs them.</span>
      </h1>
      <p class="zv-about-hero-lead">
        Open-source routing tools and portable <code>SKILL.md</code> workflows designed for modern AI coding agents. Zero cloud accounts, zero prompt telemetry, and predictable local execution.
      </p>
      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:24px;">
        <a href="{{ '/skills/hey-hi-hello/' | relative_url }}" class="zv-button zv-button-primary">
          Explore Hey-Hi-Hello →
        </a>
        <a href="https://github.com/zvirox/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-button zv-button-secondary">
          GitHub Repository ↗
        </a>
      </div>
    </div>
  </section>

  <!-- CORE PRINCIPLES -->
  <section class="zv-section" aria-labelledby="skills-principles-heading">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Design discipline</div>
        <h2 id="skills-principles-heading" class="zv-section-title">How Zvirox Skills Work</h2>
      </div>
    </div>

    <div class="zv-features-grid">
      <div class="zv-feature-card">
        <div class="zv-feature-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <h3 class="zv-feature-title">Read-Only by Default</h3>
        <p class="zv-feature-desc">
          Skill discovery and ranking read local files without rewriting them or executing bundled scripts. Your prompts never leave your machine.
        </p>
      </div>

      <div class="zv-feature-card">
        <div class="zv-feature-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><polyline points="8 10 11 13 8 16"/><line x1="13" y1="16" x2="17" y2="16"/></svg>
        </div>
        <h3 class="zv-feature-title">Cross-Agent Adapters</h3>
        <p class="zv-feature-desc">
          Built around standard <code>SKILL.md</code> frontmatter and native prompt hooks across Claude Code, Codex, OpenCode, Antigravity, and Cursor.
        </p>
      </div>

      <div class="zv-feature-card">
        <div class="zv-feature-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="zv-feature-title">Token Budget Control</h3>
        <p class="zv-feature-desc">
          Stop paying per-turn context tokens for hundreds of dormant skills. Vault idle skills cleanly with SHA-256 verification and load only exact task matches.
        </p>
      </div>
    </div>
  </section>

  <!-- PUBLISHED SKILLS DIRECTORY -->
  <section class="zv-section" aria-labelledby="skills-catalog-heading">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Published package · Node.js &amp; SKILL.md</div>
        <h2 id="skills-catalog-heading" class="zv-section-title">Skill Directory</h2>
      </div>
      <span class="zv-dl-category-count">1 published suite · MIT Licensed</span>
    </div>

    <div class="zv-projects-grid">
      <article class="zv-card zv-project-card">
        <!-- Animated Mini Motion Thumbnail for Hey-Hi-Hello -->
        <div class="zv-project-visual zv-visual-hhh" aria-hidden="true">
          <div class="zv-visual-toolbar">
            <span class="zv-visual-badge"><span class="zv-dot zv-dot-emerald"></span> LOCAL SKILL ROUTER</span>
            <span class="zv-visual-code">NODE &gt;= 20.12</span>
          </div>
          <div class="zv-visual-hhh-body">
            <div class="zv-sc-hud-bar">
              <span>"design accessible settings dashboard"</span>
              <span style="color:#4ADE80;">TOP 3</span>
            </div>
            <div class="zv-hhh-score-list">
              <div class="zv-hhh-score-item">
                <span class="zv-hhh-score-name">frontend-ui</span>
                <span class="zv-hhh-score-track"><span class="zv-hhh-score-fill" style="width:92%;"></span></span>
                <span class="zv-hhh-score-num">92</span>
              </div>
              <div class="zv-hhh-score-item">
                <span class="zv-hhh-score-name">better-accessibility</span>
                <span class="zv-hhh-score-track"><span class="zv-hhh-score-fill zv-hhh-fill-alt" style="width:78%;"></span></span>
                <span class="zv-hhh-score-num">78</span>
              </div>
            </div>
          </div>
        </div>

        <div class="zv-card-body zv-project-card-body">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-bottom:12px;">
            <div class="zv-app-title-with-logo">
              <img
                src="{{ '/assets/images/logos/hey-hi-hello.png' | relative_url }}"
                alt="Hey-Hi-Hello logo"
                class="zv-app-logo-chip"
                width="40"
                height="40"
                loading="lazy"
              >
              <div>
                <div class="zv-card-category" style="margin-bottom:2px;">MIT · CLI + Skill Router</div>
                <h3 class="zv-card-title" style="margin:0;">
                  <a href="{{ '/skills/hey-hi-hello/' | relative_url }}">Hey-Hi-Hello</a>
                </h3>
              </div>
            </div>
            <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
              <span class="zv-badge zv-badge-stable zv-badge-sm">v0.3.0</span>
            </div>
          </div>

          <p class="zv-card-excerpt">
            Cross-agent skill discovery, local lexical ranking, reversible Skill Vault offloading, and automatic prompt-submit hooks for Claude Code, Codex, OpenCode, Antigravity, and Cursor.
          </p>

          <div class="zv-dl-app-formats" style="margin-bottom:14px;">
            <span class="zv-tag">npm package</span>
            <span class="zv-tag">SKILL.md</span>
            <span class="zv-tag">5 Agents</span>
            <span class="zv-tag">0 Network</span>
          </div>

          <div class="zv-project-card-footer">
            <div style="display:flex; gap:14px; align-items:center;">
              <a href="{{ '/skills/hey-hi-hello/' | relative_url }}" class="zv-section-link">Full Guide &amp; CLI →</a>
              <a href="https://www.npmjs.com/package/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-project-github-link">npm ↗</a>
            </div>
            <a href="https://github.com/zvirox/hey-hi-hello" target="_blank" rel="noopener noreferrer" class="zv-project-github-link">GitHub ↗</a>
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- SUPPORTED AGENTS OVERVIEW -->
  <section class="zv-section" aria-labelledby="skills-agents-heading">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Host coverage</div>
        <h2 id="skills-agents-heading" class="zv-section-title">Supported Coding Agents</h2>
      </div>
      <a href="{{ '/skills/hey-hi-hello/' | relative_url }}" class="zv-section-link">Setup details →</a>
    </div>

    <div class="zv-table-wrap">
      <table class="zv-table">
        <thead>
          <tr>
            <th>Coding Agent</th>
            <th>Entry Skill Root</th>
            <th>Automatic Prompt Hook</th>
            <th>Verification Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Claude Code</strong></td>
            <td><code>~/.claude/skills/hey-hi-hello/SKILL.md</code></td>
            <td><code>init --hook claude</code> (<code>UserPromptSubmit</code>)</td>
            <td>Verified headless Linux session (2026-12-07)</td>
          </tr>
          <tr>
            <td><strong>Codex</strong></td>
            <td><code>~/.codex/skills/hey-hi-hello/SKILL.md</code></td>
            <td><code>init --hook codex</code> (<code>UserPromptSubmit</code> + <code>/hooks</code> trust)</td>
            <td>Settings merge &amp; event contract test-verified</td>
          </tr>
          <tr>
            <td><strong>OpenCode</strong></td>
            <td><code>~/.config/opencode/skills/hey-hi-hello/SKILL.md</code></td>
            <td><code>init --hook opencode</code> (local prompt plugin)</td>
            <td>Built to official API; live-session test pending</td>
          </tr>
          <tr>
            <td><strong>Antigravity</strong></td>
            <td><code>~/.gemini/config/skills/hey-hi-hello/SKILL.md</code></td>
            <td><code>init --hook antigravity</code> (<code>PreInvocation</code> JSON)</td>
            <td>CLI contract &amp; symlink vault tested; live test pending</td>
          </tr>
          <tr>
            <td><strong>Cursor</strong></td>
            <td><code>~/.cursor/skills/hey-hi-hello/SKILL.md</code></td>
            <td>Manual <code>/hey-hi-hello</code> (prompt hook cannot inject)</td>
            <td>Entry skill &amp; discovery verified</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- QUICK INSTALL -->
  <section class="zv-section">
    <div class="zv-install-strip">
      <p class="zv-install-strip-title">Install Hey-Hi-Hello (Node.js &gt;= 20.12 required)</p>
      <div class="zv-install-cmd-list">
        <div class="zv-install-cmd-item">
          <span class="zv-install-cmd-distro">Global npm install</span>
          <code>npm install -g hey-hi-hello &amp;&amp; hey-hi-hello --version</code>
        </div>
        <div class="zv-install-cmd-item">
          <span class="zv-install-cmd-distro">Install entry skills into agents</span>
          <code>hey-hi-hello init --yes</code>
        </div>
        <div class="zv-install-cmd-item">
          <span class="zv-install-cmd-distro">Run once without installing</span>
          <code>npx hey-hi-hello rank "your task prompt"</code>
        </div>
      </div>
    </div>
  </section>

</div>
