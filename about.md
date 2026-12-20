---
layout: default
title: About Zvirox & Maintainer
description: Prakashpuri Gauswami (@zvirox) — Cybersecurity Analyst, SOC Practitioner, and open-source Linux & Android TV software builder in Gujarat, India.
permalink: /about/
---

{% assign linux_products = site.data.download_products | where: "category", "linux" %}
{% assign android_products = site.data.download_products | where: "category", "android" %}

<div class="zv-container">

  <!-- HERO SECTION -->
  <section class="zv-about-hero">
    <div class="zv-about-hero-content">
      <div class="zv-card-category">Maintainer · Cyber Defender · Gujarat, India</div>
      <h1 class="zv-about-hero-title">
        Hi, I'm Prakashpuri Gauswami <span>(@zvirox)</span>
      </h1>
      <p class="zv-about-hero-lead">
        Cybersecurity Analyst, SOC Practitioner, and Agentic AI Builder in Patan, Gujarat, India. I build 7 Linux desktop apps (including Mothership Vibe), 1 Android TV launcher, 1 self-hosted web app (Mothership Code), 1 commercial SaaS (Climin AI Gateway, coming soon), 1 AI agent skill, and 2 supporting repos for open telemetry and internal release management.
      </p>
    </div>
  </section>

  <!-- MAINTAINER & MISSION -->
  <section class="zv-about-intro">
    <div class="zv-content">
      <p>
        I hold a Bachelor of Computer Applications (BCA) degree and spend my time focused on <strong>Blue Team operations, SOC analysis, SIEM monitoring, and threat detection</strong>.
      </p>

      <p>
        Before focusing full-time on defensive security and local Linux software, I worked for <strong>7+ years in banking and compliance operations</strong> across Axis Bank, Kotak Mahindra Bank, and ICICI Bank, holding a <strong>99% compliance audit score</strong> and working under strict operational controls. That background shaped how I build tools today: every destructive action needs a confirmation gate, clear audit logs, and zero silent side effects.
      </p>

      <p>
        As an <strong>agentic AI builder and vibe coder</strong>, I direct AI coding agents to architect and ship real working applications under <a href="https://zvirox.in">zvirox.in</a> for three reasons:
      </p>

      <ul>
        <li>
          <strong>Hands-On System Security:</strong> Building real desktop apps forces me to inspect IPC channels, kernel Unix socket peer credentials, privilege boundaries, and package integrity pipelines first-hand.
        </li>
        <li>
          <strong>Tools I Actually Use:</strong> I love creating audio and video on Linux without paying cloud subscriptions or shipping raw footage to third-party servers.
        </li>
        <li>
          <strong>Local-First Open Source:</strong> Giving fellow Linux and Android TV users fast utilities that run privately on their own drives.
        </li>
      </ul>

      <p class="zv-about-philosophy">
        <strong>Independent &amp; Local-First:</strong> Core desktop apps, Android TV software, and skills are open-source with zero ads and zero telemetry. Climin AI Gateway is an upcoming commercial SaaS, and open-source work is supported by <a href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">GitHub Sponsors</a> and <a href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi</a>.
      </p>
    </div>
  </section>

  <!-- CYBERSECURITY & DEFENSIVE HOMELAB -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Security operations</div>
        <h2 class="zv-section-title">Defensive Homelab &amp; Toolkit</h2>
      </div>
    </div>

    <div class="zv-features-grid">
      <div class="zv-feature-card">
        <h3 class="zv-feature-title">SIEM &amp; Endpoint Telemetry</h3>
        <p class="zv-feature-desc">
          Virtualized multi-node KVM/QEMU security lab running <strong>Wazuh SIEM</strong> to collect centralized logs, investigate <strong>Windows Sysmon</strong> telemetry, and audit Linux system events.
        </p>
      </div>
      <div class="zv-feature-card">
        <h3 class="zv-feature-title">Network &amp; Protocol Analysis</h3>
        <p class="zv-feature-desc">
          Packet inspection in <strong>Wireshark</strong>, host discovery and port enumeration with <strong>Nmap</strong>, and practical TCP/IP, DNS, DHCP, and SSH hardening diagnostics.
        </p>
      </div>
      <div class="zv-feature-card">
        <h3 class="zv-feature-title">OS Hardening &amp; Stack</h3>
        <p class="zv-feature-desc">
          Daily driver administration across Arch Linux, Fedora, Ubuntu, and Kali Linux alongside Rust, Java, Python, TypeScript, Tauri 2, React 19, Aya eBPF, and GStreamer.
        </p>
      </div>
    </div>
  </section>

  <!-- COMPLETE PORTFOLIO (7 DESKTOP + 1 ANDROID TV + SAAS + VPS + SKILL + SUPPORTING) -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Complete portfolio</div>
        <h2 class="zv-section-title">What I Build</h2>
        <p class="text-muted" style="margin:0.4rem 0 0;font-size:0.92rem;">
          7 Linux desktop apps (including Mothership Vibe) · 1 Android TV app · 1 self-hosted web app · 1 commercial SaaS · 1 agent skill · 2 supporting repos.
        </p>
      </div>
      <a href="{{ '/downloads/' | relative_url }}" class="zv-section-link">Download Portal →</a>
    </div>

    {% assign msv = site.data.climin_ai.products | where: "id", "mothership-vibe" | first %}
    {% assign msc = site.data.climin_ai.products | where: "id", "mothership-code" | first %}
    {% assign cag = site.data.climin_ai.products | where: "id", "gateway" | first %}
    {% assign hhh = site.data.skills | first %}
    {% assign cet = site.data.specs | first %}

    <!-- Primary 4x2 Grid: 7 Desktop Apps + 1 Android TV App (all 8 slots filled!) -->
    <div class="bp-grid bp-cols-4" style="border:1px solid var(--line);" data-reveal-group>
      {% for product in linux_products %}
        {% assign rel = site.data.release_manifest.projects | where: "id", product.id | first %}
        <div class="zv-card">
          <div class="zv-card-bar"></div>
          <div class="zv-card-head">
            <span class="zv-card-idx">{{ forloop.index | prepend: '00' | slice: -2, 2 }}</span>
            {% if rel.status == 'available' and rel.latest %}
              <span class="pill{% if rel.latest.prerelease %} pill-accent-2{% else %} pill-accent{% endif %}">{% if rel.latest.prerelease %}Beta{% else %}Stable{% endif %}</span>
            {% endif %}
          </div>
          <div class="zv-card-body">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <img src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
              <div style="min-width:0;">
                <div class="hud-label text-faint" style="font-size:0.6rem;">{{ product.license }} · Linux</div>
                <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ product.project_url | relative_url }}">{{ product.name }}</a></h3>
              </div>
            </div>
            <p class="zv-card-desc" style="font-size:0.85rem;">{{ product.tagline }}</p>
            <div class="zv-card-foot">
              <a href="{{ product.project_url | relative_url }}" class="hud-label text-accent">Overview →</a>
              <a href="https://github.com/{{ product.repo }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
            </div>
          </div>
        </div>
      {% endfor %}

      {% for product in android_products %}
        {% assign rel = site.data.release_manifest.projects | where: "id", product.id | first %}
        <div class="zv-card">
          <div class="zv-card-bar"></div>
          <div class="zv-card-head">
            <span class="zv-card-idx">07</span>
            {% if rel.status == 'available' and rel.latest %}
              <span class="pill pill-accent">Stable</span>
            {% endif %}
          </div>
          <div class="zv-card-body">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <img src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
              <div style="min-width:0;">
                <div class="hud-label text-faint" style="font-size:0.6rem;">{{ product.license }} · Android TV</div>
                <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ product.project_url | relative_url }}">{{ product.name }}</a></h3>
              </div>
            </div>
            <p class="zv-card-desc" style="font-size:0.85rem;">{{ product.tagline }}</p>
            <div class="zv-card-foot">
              <a href="{{ product.project_url | relative_url }}" class="hud-label text-accent">Overview →</a>
              <a href="https://github.com/{{ product.repo }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
            </div>
          </div>
        </div>
      {% endfor %}

      <!-- 8th Slot: Mothership Vibe (7th Desktop App) -->
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">08</span>
          <span class="pill pill-accent">In Dev</span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ msv.logo | relative_url }}" alt="{{ msv.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint" style="font-size:0.6rem;">{{ msv.license }} · Linux</div>
              <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ msv.url | relative_url }}">{{ msv.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.85rem;">Native Linux desktop AI coding agent with a multi-agent Force in isolated git worktrees.</p>
          <div class="zv-card-foot">
            <a href="{{ msv.url | relative_url }}" class="hud-label text-accent">Overview →</a>
            <a href="{{ msv.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Second Row: Commercial SaaS, Self-Hosted VPS, Agent Skill & Open Spec -->
    <div class="bp-grid bp-cols-4" style="border:1px solid var(--line);margin-top:1.5rem;" data-reveal-group>
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">09</span>
          <span class="pill pill-accent-2">Coming Soon</span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ cag.logo | relative_url }}" alt="{{ cag.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint" style="font-size:0.6rem;">Commercial SaaS</div>
              <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ cag.url | relative_url }}">{{ cag.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.85rem;">Dual-protocol AI coding inference gateway with predictable daily coding hours and zero prompt storage.</p>
          <div class="zv-card-foot">
            <a href="{{ cag.url | relative_url }}" class="hud-label text-accent">Product Spec →</a>
            <span class="hud-label text-faint">SaaS</span>
          </div>
        </div>
      </div>

      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">10</span>
          <span class="pill pill-accent">v1.0.0</span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ msc.logo | relative_url }}" alt="{{ msc.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint" style="font-size:0.6rem;">{{ msc.license }} · Self-Hosted</div>
              <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ msc.url | relative_url }}">{{ msc.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.85rem;">Browser-based single-admin AI coding agent running on your own Linux VPS via Docker Compose.</p>
          <div class="zv-card-foot">
            <a href="{{ msc.url | relative_url }}" class="hud-label text-accent">VPS Guide →</a>
            <a href="{{ msc.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>

      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">11</span>
          <span class="pill pill-accent">v{{ hhh.version }}</span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ hhh.logo | relative_url }}" alt="{{ hhh.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint" style="font-size:0.6rem;">{{ hhh.license }} · Agent Skill</div>
              <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ hhh.url | relative_url }}">{{ hhh.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.85rem;">Local lexical skill router and reversible token-saving vault for AI coding agents.</p>
          <div class="zv-card-foot">
            <a href="{{ hhh.url | relative_url }}" class="hud-label text-accent">Skill Guide →</a>
            <a href="{{ hhh.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>

      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">12</span>
          <span class="pill">Open Spec</span>
        </div>
        <div class="zv-card-body">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="{{ cet.logo | relative_url }}" alt="{{ cet.name }} logo" width="36" height="36" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint" style="font-size:0.6rem;">{{ cet.version }} · Spec</div>
              <h3 class="zv-card-title" style="font-size:1.05rem;margin:0.1rem 0 0;"><a href="{{ cet.url | relative_url }}">{{ cet.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.85rem;">Open JSON Lines sidecar format for screen recording telemetry connecting SSP, SSC, and EEP.</p>
          <div class="zv-card-foot">
            <a href="{{ cet.url | relative_url }}" class="hud-label text-accent">Read Spec →</a>
            <a href="{{ cet.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>
    </div>

    <p class="hud-label text-faint" style="margin:1rem 0 0;">
      Note: An additional internal packaging/CI repository handles automated builds for internal management and is kept separate from public product pages.
    </p>
  </section>

  <!-- VERIFICATION BLOCK -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Public records</div>
        <h2 class="zv-section-title">Career Focus &amp; Identity</h2>
      </div>
    </div>

    <div class="zv-verification-box">
      <div class="zv-verification-row">
        <span class="zv-verification-label">Maintainer</span>
        <span class="zv-verification-value">Prakashpuri Gauswami (@zvirox)</span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">Location</span>
        <span class="zv-verification-value">Patan, Gujarat, India</span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">Role Focus</span>
        <span class="zv-verification-value">SOC Analyst L1 / Blue Team Security Operations</span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">General Email</span>
        <span class="zv-verification-value"><a href="mailto:info@zvirox.in">info@zvirox.in</a></span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">Direct &amp; Security</span>
        <span class="zv-verification-value"><a href="mailto:zvirox@proton.me">zvirox@proton.me</a></span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">Sponsor</span>
        <span class="zv-verification-value">
          <a href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">GitHub Sponsors ↗</a> ·
          <a href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi ↗</a>
        </span>
      </div>
      <div class="zv-verification-row">
        <span class="zv-verification-label">Social &amp; Lab Profiles</span>
        <span class="zv-verification-value">
          <a href="https://github.com/zvirox" target="_blank" rel="noopener noreferrer">GitHub</a> ·
          <a href="https://github.com/zvirox/zvirox-cyber-lab" target="_blank" rel="noopener noreferrer">Cyber Lab</a> ·
          <a href="https://x.com/prakxlife" target="_blank" rel="noopener noreferrer">X</a> ·
          <a href="https://www.linkedin.com/in/plgsevala" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·
          <a href="https://www.youtube.com/@zvirox_in" target="_blank" rel="noopener noreferrer">YouTube</a>
        </span>
      </div>
    </div>
  </section>

</div>
