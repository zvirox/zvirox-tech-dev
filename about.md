---
layout: default
title: About Zvirox & Maintainer
description: Prakashpuri Gauswami (@zvirox) builds local-first desktop apps, an Android TV launcher, a self-hosted web app, Climin AI Gateway, and hey-hi-hello from Patan, Gujarat, India.
permalink: /about/
---

{% assign linux_products = site.data.download_products | where: "category", "linux" %}
{% assign android_products = site.data.download_products | where: "category", "android" %}
{% assign msv = site.data.climin_ai.products | where: "id", "mothership-vibe" | first %}
{% assign msc = site.data.climin_ai.products | where: "id", "mothership-code" | first %}
{% assign cag = site.data.climin_ai.products | where: "id", "gateway" | first %}
{% assign hhh = site.data.skills | first %}
{% assign cet = site.data.specs | first %}

<div class="zv-container">

  <!-- HERO SECTION -->
  <section class="zv-about-hero">
    <div class="zv-about-hero-content">
      <div class="zv-card-category">Maintainer · Blue Team · Patan, Gujarat</div>
      <h1 class="zv-about-hero-title">
        Hi, I'm Prakashpuri Gauswami <span>(@zvirox)</span>
      </h1>
      <p class="zv-about-hero-lead">
        Cybersecurity analyst and solo builder in Patan, Gujarat. I direct AI coding agents to ship 7 Linux desktop apps, 1 Android TV launcher, 1 self-hosted web app, 1 commercial SaaS, 1 agent skill, and 2 supporting repos for open telemetry and internal release management.
      </p>
    </div>
  </section>

  <!-- MAINTAINER STORY (HUMANIZED PROSE) -->
  <section class="zv-about-intro">
    <div class="zv-content">
      <p>
        I hold a BCA degree and spend most days studying Blue Team operations, SOC triage, SIEM monitoring, and threat detection. Before switching to security and Linux tooling, I spent 7+ years in banking and compliance operations at Axis Bank, Kotak Mahindra Bank, and ICICI Bank, holding a 99% compliance audit score. Bank audits leave habits behind. Every destructive button in my apps asks first, writes a log you can read, and keeps a way back.
      </p>

      <p>
        Working with coding agents lets one person build real desktop software on evenings and weekends under <a href="https://zvirox.in">zvirox.in</a>. Building it teaches me security faster than slides ever did, because I end up inspecting Linux Unix socket peer credentials, privilege boundaries, sandbox jails, and package checksums on my own machine. I also wanted audio, video, and recording tools on Linux that stay on my own drive. No cloud lock-in.
      </p>

      <p class="zv-about-philosophy">
        <strong>How the work is funded:</strong> The desktop apps, Android TV launcher, self-hosted web app, and agent skill are free and open source with zero ads and zero telemetry. Climin AI Gateway is my upcoming commercial SaaS, and open-source work gets optional backing through <a href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">GitHub Sponsors</a> and <a href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi</a>.
      </p>
    </div>
  </section>

  <!-- DEFENSIVE HOMELAB -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Security practice</div>
        <h2 class="zv-section-title">Homelab &amp; Daily Stack</h2>
      </div>
    </div>

    <div class="bp-grid bp-cols-3" style="border:1px solid var(--line);">
      <div class="bp-cell">
        <span class="hud-label text-accent">01 / SIEM</span>
        <h3 class="zv-card-title" style="margin:0.65rem 0 0.5rem;">Logs &amp; Endpoints</h3>
        <p class="zv-card-desc">A KVM/QEMU lab running Wazuh SIEM. I pull in Windows Sysmon and Linux audit logs, tune noisy rules, and practice alert triage daily.</p>
      </div>
      <div class="bp-cell">
        <span class="hud-label text-accent">02 / Network</span>
        <h3 class="zv-card-title" style="margin:0.65rem 0 0.5rem;">Packets &amp; Hardening</h3>
        <p class="zv-card-desc">Wireshark, Nmap, DNS, DHCP, and SSH hardening. That habit built Net Watch Pro.</p>
      </div>
      <div class="bp-cell">
        <span class="hud-label text-accent">03 / Stack</span>
        <h3 class="zv-card-title" style="margin:0.65rem 0 0.5rem;">OS &amp; Languages</h3>
        <p class="zv-card-desc">Arch, Fedora, Ubuntu, and Kali. Code spans Rust, Java, Python, TypeScript, Tauri 2, React 19, Aya eBPF, and GStreamer.</p>
      </div>
    </div>
  </section>

  <!-- 12 BIG CARDS: 3 PER ROW x 4 ROWS -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Complete lineup</div>
        <h2 class="zv-section-title">What I Build</h2>
        <p class="text-muted" style="margin:0.4rem 0 0;font-size:0.95rem;">
          7 Linux desktop apps · 1 Android TV launcher · 1 self-hosted web app · 1 commercial SaaS · 1 agent skill · 2 supporting repos.
        </p>
      </div>
      <a href="{{ '/downloads/' | relative_url }}" class="zv-section-link">Download Portal →</a>
    </div>

    <div class="bp-grid bp-cols-3" style="border:1px solid var(--line);" data-reveal-group>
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
          <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
            <div style="display:flex;align-items:center;gap:0.95rem;">
              <img src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
              <div style="min-width:0;">
                <div class="hud-label text-faint">{{ product.license }} · Linux Desktop</div>
                <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ product.project_url | relative_url }}">{{ product.name }}</a></h3>
              </div>
            </div>
            <p class="zv-card-desc" style="font-size:0.94rem;">{{ product.description }}</p>
            <div class="zv-card-foot">
              <a href="{{ product.project_url | relative_url }}" class="hud-label text-accent">Overview →</a>
              <a href="https://github.com/{{ product.repo }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
            </div>
          </div>
        </div>
      {% endfor %}

      <!-- 07: Mothership Vibe (7th Desktop App) -->
      {% assign msv_rel = site.data.release_manifest.projects | where: "id", "msv" | first %}
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">07</span>
          {% if msv_rel.status == 'available' and msv_rel.latest %}
            <span class="pill{% if msv_rel.latest.prerelease %} pill-accent-2{% else %} pill-accent{% endif %}">{% if msv_rel.latest.prerelease %}Beta{% else %}Stable{% endif %}</span>
          {% else %}
            <span class="pill pill-accent">In Dev</span>
          {% endif %}
        </div>
        <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
          <div style="display:flex;align-items:center;gap:0.95rem;">
            <img src="{{ msv.logo | relative_url }}" alt="{{ msv.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint">{{ msv.license }} · Linux Desktop</div>
              <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ msv.url | relative_url }}">{{ msv.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.94rem;">{{ msv.summary }}</p>
          <div class="zv-card-foot">
            <a href="{{ msv.url | relative_url }}" class="hud-label text-accent">Overview →</a>
            <a href="{{ msv.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>

      <!-- 08: Your TV Friend (Android TV) -->
      {% for product in android_products %}
        {% assign rel = site.data.release_manifest.projects | where: "id", product.id | first %}
        <div class="zv-card">
          <div class="zv-card-bar"></div>
          <div class="zv-card-head">
            <span class="zv-card-idx">08</span>
            <span class="pill pill-accent">Stable</span>
          </div>
          <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
            <div style="display:flex;align-items:center;gap:0.95rem;">
              <img src="{{ product.logo | relative_url }}" alt="{{ product.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
              <div style="min-width:0;">
                <div class="hud-label text-faint">{{ product.license }} · Android TV</div>
                <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ product.project_url | relative_url }}">{{ product.name }}</a></h3>
              </div>
            </div>
            <p class="zv-card-desc" style="font-size:0.94rem;">{{ product.description }}</p>
            <div class="zv-card-foot">
              <a href="{{ product.project_url | relative_url }}" class="hud-label text-accent">Overview →</a>
              <a href="https://github.com/{{ product.repo }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
            </div>
          </div>
        </div>
      {% endfor %}

      <!-- 09: Mothership Code (Self-Hosted Web App) -->
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">09</span>
          <span class="pill pill-accent">v1.0.0</span>
        </div>
        <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
          <div style="display:flex;align-items:center;gap:0.95rem;">
            <img src="{{ msc.logo | relative_url }}" alt="{{ msc.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint">{{ msc.license }} · Self-Hosted Web App</div>
              <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ msc.url | relative_url }}">{{ msc.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.94rem;">{{ msc.summary }}</p>
          <div class="zv-card-foot">
            <a href="{{ msc.url | relative_url }}" class="hud-label text-accent">VPS Guide →</a>
            <a href="{{ msc.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>

      <!-- 10: Climin AI Gateway (Commercial SaaS) -->
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">10</span>
          <span class="pill pill-accent-2">Coming Soon</span>
        </div>
        <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
          <div style="display:flex;align-items:center;gap:0.95rem;">
            <img src="{{ cag.logo | relative_url }}" alt="{{ cag.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint">Commercial SaaS</div>
              <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ cag.url | relative_url }}">{{ cag.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.94rem;">{{ cag.summary }}</p>
          <div class="zv-card-foot">
            <a href="{{ cag.url | relative_url }}" class="hud-label text-accent">Product Spec →</a>
            <span class="hud-label text-faint">SaaS</span>
          </div>
        </div>
      </div>

      <!-- 11: hey-hi-hello (Agent Skill) -->
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">11</span>
          {% assign hhh_ab_rel = site.data.release_manifest.projects | where: "id", "hhh" | first %}
          <span class="pill pill-accent">{{ hhh_ab_rel.latest.tag_name | default: "v1.3.0" }}</span>
        </div>
        <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
          <div style="display:flex;align-items:center;gap:0.95rem;">
            <img src="{{ hhh.logo | relative_url }}" alt="{{ hhh.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint">{{ hhh.license }} · Agent Skill</div>
              <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ hhh.url | relative_url }}">{{ hhh.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.94rem;">{{ hhh.summary }}</p>
          <div class="zv-card-foot">
            <a href="{{ hhh.url | relative_url }}" class="hud-label text-accent">Skill Guide →</a>
            <a href="{{ hhh.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>

      <!-- 12: Capture Event Track (Open Spec) -->
      <div class="zv-card">
        <div class="zv-card-bar"></div>
        <div class="zv-card-head">
          <span class="zv-card-idx">12</span>
          <span class="pill">Open Spec</span>
        </div>
        <div class="zv-card-body" style="padding:1.5rem 1.5rem 1.65rem;gap:0.95rem;">
          <div style="display:flex;align-items:center;gap:0.95rem;">
            <img src="{{ cet.logo | relative_url }}" alt="{{ cet.name }} logo" width="52" height="52" style="object-fit:contain;flex-shrink:0;" loading="lazy">
            <div style="min-width:0;">
              <div class="hud-label text-faint">{{ cet.version }} · Supporting Repo</div>
              <h3 class="zv-card-title" style="font-size:1.3rem;margin:0.15rem 0 0;"><a href="{{ cet.url | relative_url }}">{{ cet.name }}</a></h3>
            </div>
          </div>
          <p class="zv-card-desc" style="font-size:0.94rem;">{{ cet.summary }}</p>
          <div class="zv-card-foot">
            <a href="{{ cet.url | relative_url }}" class="hud-label text-accent">Read Spec →</a>
            <a href="{{ cet.repo_url }}" target="_blank" rel="noopener noreferrer" class="hud-label text-faint">GitHub ↗</a>
          </div>
        </div>
      </div>
    </div>

    <p class="hud-label text-faint" style="margin:1rem 0 0;">
      One more private-style repo runs internal packaging and release automation.
    </p>
  </section>

  <!-- PUBLIC RECORDS & CONTACT -->
  <section class="zv-section">
    <div class="zv-section-header">
      <div>
        <div class="zv-card-category">Public records</div>
        <h2 class="zv-section-title">Identity &amp; Contact</h2>
      </div>
    </div>

    <div class="bp-table-wrap" style="border:1px solid var(--line);">
      <table class="bp-table">
        <tbody>
          <tr><th style="width:200px;">Maintainer</th><td>Prakashpuri Gauswami (@zvirox)</td></tr>
          <tr><th>Location</th><td>Patan, Gujarat, India</td></tr>
          <tr><th>Role Focus</th><td>SOC Analyst L1 / Blue Team Security Operations</td></tr>
          <tr><th>General Email</th><td><a class="text-accent" href="mailto:info@zvirox.in">info@zvirox.in</a></td></tr>
          <tr><th>Direct &amp; Security</th><td><a class="text-accent" href="mailto:zvirox@proton.me">zvirox@proton.me</a></td></tr>
          <tr><th>Support</th><td><a class="text-accent" href="https://github.com/sponsors/zvirox" target="_blank" rel="noopener noreferrer">GitHub Sponsors ↗</a> · <a class="text-accent" href="https://ko-fi.com/zvirox" target="_blank" rel="noopener noreferrer">Ko-fi ↗</a></td></tr>
          <tr><th>Profiles</th><td><a class="text-accent" href="https://github.com/zvirox" target="_blank" rel="noopener noreferrer">GitHub</a> · <a class="text-accent" href="https://github.com/zvirox/zvirox-cyber-lab" target="_blank" rel="noopener noreferrer">Cyber Lab</a> · <a class="text-accent" href="https://x.com/prakxlife" target="_blank" rel="noopener noreferrer">X</a> · <a class="text-accent" href="https://www.linkedin.com/in/plgsevala" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a class="text-accent" href="https://www.youtube.com/@zvirox_in" target="_blank" rel="noopener noreferrer">YouTube</a></td></tr>
        </tbody>
      </table>
    </div>
  </section>

</div>
