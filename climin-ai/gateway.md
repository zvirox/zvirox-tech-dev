---
layout: default
title: "Climin AI Gateway — Product Spec & Planned Pricing (Coming Soon)"
description: "Pre-launch specification and planned subscription tiers for Climin AI Gateway: dual-protocol OpenAI and Anthropic proxy, three curated coding profiles, and zero prompt storage."
permalink: /climin-ai/gateway/
rail:
  - { id: "top", label: "Top" }
  - { id: "profiles", label: "01 Profiles" }
  - { id: "pricing", label: "02 Pricing" }
  - { id: "highlights", label: "03 Spec" }
  - { id: "demo", label: "04 API Demo" }
  - { id: "family", label: "05 Stack" }
---

<section id="top" class="page-hero">
  <div class="page-hero-split">
    <div>
      <div class="pill-row">
        <span class="pill pill-accent-2">Coming Soon · Launching Soon</span>
        <span class="pill">Product Spec v1.0</span>
        <span class="pill">No Waitlist Link Yet</span>
      </div>
      <h1 class="font-display page-title">Climin AI <span class="font-serif-em">Gateway.</span></h1>
      <p class="page-lead">
        Predictable daily coding hours. Tested models for OpenCode, Goose, Claude Code, Mothership Code, and Mothership Vibe — one API key, zero surprise bills.
      </p>
      <p class="hud-label text-muted" style="margin-bottom:1.5rem;">
        Status: Pre-launch product demonstration &amp; specification. Public domain &amp; signup portal will be announced at launch.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#pricing">View Planned Pricing ↓</a>
        <a class="btn" href="{{ '/climin-ai/' | relative_url }}">← Climin AI Hub</a>
      </div>
    </div>
    <div class="bp-cell bp-cell-raised" style="border:1px solid var(--line-strong);display:flex;flex-direction:column;gap:1rem;">
      <div style="display:flex;align-items:center;gap:0.75rem;">
        <img src="{{ '/assets/images/logos/climin-ai.png' | relative_url }}" alt="Climin AI logo" width="48" height="48" style="object-fit:contain;">
        <div>
          <div class="hud-label text-accent">Pre-Launch Preview</div>
          <div class="font-display" style="font-size:1.25rem;">Zero Prompt Storage</div>
        </div>
      </div>
      <div class="bp-grid bp-cols-2" style="border:1px solid var(--line);">
        <div style="padding:0.85rem;">
          <div class="hud-label text-faint">Protocols</div>
          <div class="font-display" style="font-size:1.15rem;margin-top:0.2rem;">OpenAI + Anthropic</div>
        </div>
        <div style="padding:0.85rem;">
          <div class="hud-label text-faint">Profiles</div>
          <div class="font-display" style="font-size:1.15rem;margin-top:0.2rem;">3 Curated</div>
        </div>
        <div style="padding:0.85rem;">
          <div class="hud-label text-faint">Max Context</div>
          <div class="font-display" style="font-size:1.15rem;margin-top:0.2rem;">Up to 1M Tokens</div>
        </div>
        <div style="padding:0.85rem;">
          <div class="hud-label text-faint">Privacy Default</div>
          <div class="font-display" style="font-size:1.15rem;margin-top:0.2rem;">ZDR Commercial</div>
        </div>
      </div>
    </div>
  </div>
</section>

{% include v2/section-head.html id="profiles" index="01" title="Three Curated Profiles" tag="LAB-QUALIFIED ROUTING" %}
<div id="profiles" class="bp-grid bp-cols-3" data-reveal-group>
  {% for prof in site.data.climin_ai.profiles %}
  <div class="bp-cell">
    <span class="pill pill-accent">{{ prof.context }}</span>
    <h2 class="zv-card-title" style="margin:0.85rem 0 0.45rem;font-family:var(--font-mono);font-size:1rem;">{{ prof.id }}</h2>
    <p class="zv-card-desc" style="margin-bottom:0.9rem;">{{ prof.role }}</p>
    <div style="border-top:1px solid var(--line);padding-top:0.75rem;display:grid;gap:0.35rem;">
      <div class="hud-label text-faint">Plans: <span class="text-strong">{{ prof.tier }}</span></div>
      <div class="hud-label text-faint">Ref Burn: <span class="text-accent">{{ prof.burn }}</span></div>
    </div>
  </div>
  {% endfor %}
</div>

{% include v2/section-head.html id="pricing" index="02" title="Planned Launch Pricing" tag="COMING SOON · USD BASE" %}
<div id="pricing" class="bp-grid bp-cols-4" data-reveal-group>
  {% for tier in site.data.climin_ai.pricing_tiers %}
  <div class="plan-card" data-highlight="{{ tier.highlight }}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
      <span class="hud-label text-accent">{{ tier.index }} / {{ tier.name }}</span>
      {% if tier.highlight %}<span class="pill pill-accent">Popular</span>{% endif %}
    </div>
    <div>
      <div class="plan-price">${{ tier.price_usd }}<small>/ month</small></div>
      <div class="hud-label text-muted" style="margin-top:0.4rem;">{{ tier.daily_hours }}</div>
    </div>
    <p class="zv-card-desc">{{ tier.audience }}</p>
    <ul class="plan-list">
      <li><span>Monthly pool</span><strong>{{ tier.monthly_credits }} cr</strong></li>
      <li><span>Context limit</span><strong>{{ tier.context }}</strong></li>
      <li><span>Concurrency</span><strong>{{ tier.concurrency }}</strong></li>
      <li><span>Target mix</span><strong>{{ tier.mix }}</strong></li>
    </ul>
    <div style="margin-top:auto;padding-top:0.75rem;">
      <span class="pill pill-accent-2" style="width:100%;justify-content:center;padding:0.55rem;">Launching Soon</span>
    </div>
  </div>
  {% endfor %}
</div>
<div class="bp-cell bp-cell-raised" style="border-top:1px solid var(--line);">
  <p class="hud-label text-muted" style="margin:0;line-height:1.6;">
    Note: Planned launch pricing shown in tax-exclusive USD (local EUR/INR estimates calculated at checkout via Merchant of Record). 1 Climin Credit = $0.001 internal compute unit; heavier sessions draw hours proportionally faster. Subject to final beta calibration before public launch.
  </p>
</div>

{% include v2/section-head.html id="highlights" index="03" title="Architecture Highlights" tag="SPECIFICATION V1.0" %}
{% assign gw = site.data.climin_ai.products | where: "id", "gateway" | first %}
<div id="highlights" class="bp-grid bp-cols-3" data-reveal-group>
  {% for h in gw.highlights %}
  <div class="bp-cell">
    <span class="hud-label text-accent">{{ h.num }}</span>
    <h3 class="zv-card-title" style="margin:0.65rem 0 0.45rem;">{{ h.title }}</h3>
    <p class="zv-card-desc">{{ h.body }}</p>
  </div>
  {% endfor %}
</div>

{% include v2/section-head.html id="demo" index="04" title="Client Config Demo" tag="PLACEHOLDER ENDPOINT" %}
<div id="demo" class="bp-grid bp-cols-2">
  <div class="bp-cell">
    <h3 class="zv-card-title" style="margin:0 0 0.5rem;">Anthropic-Compatible Clients</h3>
    <p class="zv-card-desc" style="margin:0 0 1rem;">Works with Claude Code and thinking-block passthrough once launched. Endpoint URL will be published at launch.</p>
    {% include v2/copy-box.html label="Example env (placeholder URL)" code="export ANTHROPIC_BASE_URL=<gateway-base-url>
export ANTHROPIC_API_KEY=clm_live_your_key" %}
  </div>
  <div class="bp-cell">
    <h3 class="zv-card-title" style="margin:0 0 0.5rem;">OpenAI-Compatible Clients</h3>
    <p class="zv-card-desc" style="margin:0 0 1rem;">Works with OpenCode, Goose, Mothership Code, Mothership Vibe, and Starship Control via one API key.</p>
    {% include v2/copy-box.html label="Example env (placeholder URL)" code="export OPENAI_BASE_URL=<gateway-base-url>/v1
export OPENAI_API_KEY=clm_live_your_key" %}
  </div>
</div>

{% include v2/section-head.html id="family" index="05" title="Companion Agents" tag="AVAILABLE ON GITHUB" %}
<div id="family" class="bp-grid bp-cols-2">
  <a class="zv-card" href="{{ '/climin-ai/mothership-code/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      <span class="hud-label text-accent">v1.0.0 · MIT</span>
      <h3 class="zv-card-title">Mothership Code</h3>
      <p class="zv-card-desc">Self-hosted browser coding agent for your own Linux VPS. Works with any OpenAI-compatible API today.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Open page ↗</span></div>
    </div>
  </a>
  <a class="zv-card" href="{{ '/climin-ai/mothership-vibe/' | relative_url }}">
    <div class="zv-card-bar"></div>
    <div class="zv-card-body">
      {% assign msv_gw_rel = site.data.release_manifest.projects | where: "id", "msv" | first %}
      <span class="hud-label text-accent">{{ msv_gw_rel.latest.tag_name | default: "v0.4.0" }} · MIT · DEB · RPM · Arch</span>
      <h3 class="zv-card-title">Mothership Vibe</h3>
      <p class="zv-card-desc">Native Linux desktop sibling with local folders and a multi-agent Coordinator + Workers Force.</p>
      <div class="zv-card-foot"><span class="hud-label text-accent">Open page ↗</span></div>
    </div>
  </a>
</div>

{% include v2/share-strip.html %}
