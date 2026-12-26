---
layout: default
title: "FAQ — Common & Per-Project Questions Across All 12 Projects"
description: "Frequently asked questions covering privacy, licensing, downloads, and every project in the Zvirox Apps Suite, Climin AI stack, and hey-hi-hello CLI."
permalink: /faq/
rail:
  - { id: "top", label: "Top" }
  - { id: "common", label: "01 Common" }
  - { id: "suite", label: "02 Suite" }
  - { id: "climin", label: "03 Climin" }
  - { id: "skills", label: "04 Skills" }
---

{% assign msv = site.data.climin_ai.products | where: "id", "mothership-vibe" | first %}
{% assign msc = site.data.climin_ai.products | where: "id", "mothership-code" | first %}
{% assign cag = site.data.climin_ai.products | where: "id", "gateway" | first %}
{% assign hhh = site.data.skills | first %}
{% assign cet = site.data.specs | first %}

<section id="top" class="page-hero">
  <span class="hud-label eyebrow-accent">Help &amp; Reference</span>
  <h1 class="font-display page-title">Frequently asked <span class="font-serif-em">questions.</span></h1>
  <p class="page-lead">Direct answers for common questions plus dedicated FAQs for every single project across Zvirox Apps Suite, Climin AI, and Agent Skills.</p>
  <div class="pill-row">
    <a class="pill" href="#common">Common</a>
    <a class="pill" href="#suite">Apps Suite (8)</a>
    <a class="pill" href="#climin">Climin AI (3)</a>
    <a class="pill" href="#skills">Skills (1)</a>
  </div>
</section>

<!-- 01 / COMMON & SITE-WIDE -->
<section id="common" data-rail>
  {% include v2/section-head.html index="01" title="Common Questions" tag="ALL PROJECTS" %}
  <div>
    <details class="faq-item" open>
      <summary>Do Zvirox apps require accounts or send telemetry?</summary>
      <div class="faq-body">No. All 7 Linux desktop apps, Your TV Friend, hey-hi-hello, and Capture Event Track run locally with zero accounts, zero analytics beacons, and zero background cloud sync.</div>
    </details>
    <details class="faq-item">
      <summary>Can I use Zvirox software for commercial client or YouTube work?</summary>
      <div class="faq-body">Yes. Open-source licenses govern source code, not the videos, audio, recordings, or exports you create. You own everything you make. See <a class="text-accent" href="{{ '/licensing/' | relative_url }}">Licensing</a> for AGPL-3.0 commercial dual-license terms.</div>
    </details>
    <details class="faq-item">
      <summary>How do I verify downloaded installers before running them?</summary>
      <div class="faq-body">Every release card in the <a class="text-accent" href="{{ '/downloads/' | relative_url }}">Download Portal</a> displays a copyable SHA-256 hash. Compare it locally using <code>sha256sum &lt;file&gt;</code> or <code>sha256sum -c SHA256SUMS --ignore-missing</code>. Steps are listed on the <a class="text-accent" href="{{ '/linux/' | relative_url }}">Linux Setup Guide</a>.</div>
    </details>
    <details class="faq-item">
      <summary>How often are download links updated?</summary>
      <div class="faq-body">A daily GitHub Actions job scans tagged public releases every morning at 06:00 AM IST and updates the site manifest automatically.</div>
    </details>
    <details class="faq-item">
      <summary>Where should I report bugs or security issues?</summary>
      <div class="faq-body">Open an issue in the matching repository listed on <a class="text-accent" href="{{ '/contact/' | relative_url }}">Contact</a>. For sensitive security reports, email <a class="text-accent" href="mailto:zvirox@proton.me">zvirox@proton.me</a>.</div>
    </details>
  </div>
</section>

<!-- 02 / ZVIROX APPS SUITE (8 PROJECT-WISE BLOCKS) -->
<section id="suite" data-rail>
  {% include v2/section-head.html index="02" title="Zvirox Apps Suite" tag="PROJECT-WISE FAQ (8)" %}

  <!-- Starship Control -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/starship-control.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/sc/' | relative_url }}">Starship Control (SC) →</a>
  </div>
  <details class="faq-item">
    <summary>Do I have to install Starship Control to use the other Linux apps?</summary>
    <div class="faq-body">No. Every desktop app runs completely standalone. Starship Control connects to them over local Unix sockets (<code>SO_PEERCRED</code>) only when you want cross-app automation.</div>
  </details>
  <details class="faq-item">
    <summary>Does Starship Control work offline without paid API keys?</summary>
    <div class="faq-body">Yes. You can run local GGUF models via its managed <code>llama-server</code> sidecar (Vulkan/ROCm optional) or plug in optional cloud keys when you want.</div>
  </details>
  <details class="faq-item">
    <summary>Can Starship Control modify files or kill processes automatically?</summary>
    <div class="faq-body">Read-only inspection runs freely. Mutating or destructive actions pause for explicit human confirmation before executing.</div>
  </details>

  <!-- Screen Studio Pro -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/screen-studio-pro.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/ssp/' | relative_url }}">Screen Studio Pro (SSP) →</a>
  </div>
  <details class="faq-item">
    <summary>Does Screen Studio Pro work on Wayland as well as X11?</summary>
    <div class="faq-body">Yes. It captures monitors, windows, and regions through PipeWire and <code>xdg-desktop-portal</code> with native Wayland and X11 support.</div>
  </details>
  <details class="faq-item">
    <summary>What recording features are included?</summary>
    <div class="faq-body">Dual-channel microphone and desktop audio meters, webcam overlay, hardware encoding (VAAPI/NVENC/x264), crash-resilient muxing, and optional <code>.cet.jsonl</code> sidecar telemetry.</div>
  </details>

  <!-- Easy Edits Pro -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/easy-edits-pro.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/eep/' | relative_url }}">Easy Edits Pro (EEP) →</a>
  </div>
  <details class="faq-item">
    <summary>Does Easy Edits Pro destroy or overwrite my source video clips?</summary>
    <div class="faq-body">No. Edits are non-destructive and stored in a Rust-owned transactional project core powered by GStreamer pipelines.</div>
  </details>
  <details class="faq-item">
    <summary>When do I need a commercial license for Easy Edits Pro?</summary>
    <div class="faq-body">Only if you embed or redistribute modified Easy Edits Pro source code inside a closed-source product without complying with AGPL-3.0. Creating and selling videos is always free.</div>
  </details>

  <!-- Audio Labs Pro -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/audio-labs-pro.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/alp/' | relative_url }}">Audio Labs Pro (ALP) →</a>
  </div>
  <details class="faq-item">
    <summary>Do Audio Labs Pro voice models run offline?</summary>
    <div class="faq-body">Yes. Synthesis, transcription, and noise cleanup run locally in an isolated ONNX/GGUF process. The app contacts the network only when you choose to download optional model weights.</div>
  </details>
  <details class="faq-item">
    <summary>Which audio plugin formats are supported?</summary>
    <div class="faq-body">Supports CLAP and LV2 plugins alongside PipeWire, ALSA, and PulseAudio backends.</div>
  </details>

  <!-- Agentic Tuneup Pro -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/agentic-tuneup-pro.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/atp/' | relative_url }}">Agentic Tuneup Pro (ATP) →</a>
  </div>
  <details class="faq-item">
    <summary>Does Agentic Tuneup Pro permanently delete files on cleanup?</summary>
    <div class="faq-body">No. Cleaned caches and stale build folders move into a reversible SHA-256 quarantine vault so you can undo mistakes instead of losing data instantly.</div>
  </details>
  <details class="faq-item">
    <summary>Which Linux package managers does it track?</summary>
    <div class="faq-body">It inspects <code>apt</code>, <code>dnf</code>, <code>pacman</code>, and Flatpak inventories in one interface alongside systemd and process health views.</div>
  </details>

  <!-- Net Watch Pro -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/net-watch-pro.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/nwp/' | relative_url }}">Net Watch Pro (NWP) →</a>
  </div>
  <details class="faq-item">
    <summary>What kernel version does Net Watch Pro need?</summary>
    <div class="faq-body">Linux kernel 5.8+ is required for Aya eBPF per-app socket attribution. Older kernels gracefully fall back to interface-level bandwidth totals.</div>
  </details>
  <details class="faq-item">
    <summary>Does Net Watch Pro upload traffic history or DNS records?</summary>
    <div class="faq-body">No. It stores 90 days of hourly and daily byte rollups inside local SQLite strictly on your own disk.</div>
  </details>

  <!-- Your TV Friend -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ '/assets/images/logos/your-tv-friend.png' | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ '/projects/ytf/' | relative_url }}">Your TV Friend (YTF) →</a>
  </div>
  <details class="faq-item">
    <summary>Does Your TV Friend include a debloater?</summary>
    <div class="faq-body">No. Your TV Friend (<code>Your UI</code>) is a <strong>launcher-only</strong> project written in plain Java for Android TV and Google TV 8.0–14. Debloating tools were removed to keep it safe and focused.</div>
  </details>
  <details class="faq-item">
    <summary>What happens if a launcher update crashes on my TV?</summary>
    <div class="faq-body">A built-in crash watchdog rolls back Home handover safely so your television stays usable. It also ships 5 switchable looks, 26 languages, real TV inputs, weather, and a photo screensaver.</div>
  </details>

  <!-- Capture Event Track -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ cet.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ cet.url | relative_url }}">Capture Event Track (CET) →</a>
  </div>
  <details class="faq-item">
    <summary>Is Capture Event Track an app you download and install?</summary>
    <div class="faq-body">No. CET is an open JSON Lines sidecar specification (<code>.cet.jsonl</code>) written by Screen Studio Pro and consumed by Easy Edits Pro and Starship Control. That is why it lives under Specs rather than the Download Portal.</div>
  </details>
  <details class="faq-item">
    <summary>Does a CET file record passwords or typed text?</summary>
    <div class="faq-body">No. Typed text is off by default, password fields are strictly never recorded, and key events capture generic classes only unless you explicitly opt into named shortcuts.</div>
  </details>
</section>

<!-- 03 / CLIMIN AI STACK (3 PROJECT-WISE BLOCKS) -->
<section id="climin" data-rail>
  {% include v2/section-head.html index="03" title="Climin AI Stack" tag="PROJECT-WISE FAQ (3)" %}

  <!-- Climin AI Gateway -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ cag.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ cag.url | relative_url }}">Climin AI Gateway (CAG) →</a>
  </div>
  <details class="faq-item">
    <summary>When will Climin AI Gateway launch and why is it not in Downloads?</summary>
    <div class="faq-body">Climin AI Gateway is an upcoming commercial SaaS cloud API, not a downloadable binary. Its <a class="text-accent" href="{{ cag.url | relative_url }}">product page</a> previews the three curated coding profiles and planned monthly tiers ($12 Lite / $29 Dev / $59 Pro / $99 Max).</div>
  </details>
  <details class="faq-item">
    <summary>Will Climin AI Gateway store my prompts or source code?</summary>
    <div class="faq-body">No. New accounts default to zero-data-retention (ZDR) commercial upstream endpoints, and the gateway stores metadata-only usage ledgers instead of prompt or completion bodies.</div>
  </details>

  <!-- Mothership Code -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ msc.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ msc.url | relative_url }}">Mothership Code (MSC) →</a>
  </div>
  <details class="faq-item">
    <summary>Why is Mothership Code not listed on the Download Portal?</summary>
    <div class="faq-body">Mothership Code is a self-hosted web app deployed directly onto your own Linux VPS with Docker Compose and Caddy HTTPS. Full setup and health-check steps live on its <a class="text-accent" href="{{ msc.url | relative_url }}">VPS Guide</a>.</div>
  </details>
  <details class="faq-item">
    <summary>Does it require a separate database or multi-tenant signup?</summary>
    <div class="faq-body">No. It runs as a single-admin appliance behind one HTTPS ingress with AES-256-GCM encrypted keys and an isolated command-runner sidecar.</div>
  </details>

  <!-- Mothership Vibe -->
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ msv.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ msv.url | relative_url }}">Mothership Vibe (MSV) →</a>
  </div>
  <details class="faq-item">
    <summary>How is Mothership Vibe different from Mothership Code?</summary>
    <div class="faq-body">Mothership Code runs in a browser on your VPS. Mothership Vibe is its native Linux desktop sibling (Tauri 2 + Go + Python + React 19) that opens local folders and coordinates a parallel multi-agent Force across isolated git worktrees.</div>
  </details>
  <details class="faq-item">
    <summary>Where do I download packaged installers for Mothership Vibe?</summary>
    <div class="faq-body">Official native <code>.deb</code>, <code>.rpm</code>, and <code>.pkg.tar.zst</code> packages are available on the <a class="text-accent" href="{{ '/downloads/msv/' | relative_url }}">Mothership Vibe download page</a>, synced daily from GitHub Releases at 06:00 AM IST with SHA-256 checksums. AppImage, Flatpak, and AUR builds are deprecated.</div>
  </details>
</section>

<!-- 04 / AGENT SKILLS -->
<section id="skills" data-rail>
  {% assign hhh_faq_rel = site.data.release_manifest.projects | where: "id", "hhh" | first %}
  {% assign hhh_faq_tag = hhh_faq_rel.latest.tag_name | default: "v1.3.0" | upcase %}
  {% assign hhh_faq_label = "HEY-HI-HELLO (" | append: hhh_faq_tag | append: ")" %}
  {% include v2/section-head.html index="04" title="Agent Skills" tag=hhh_faq_label %}
  <div style="border-bottom:1px solid var(--line);padding:1rem 1.5rem;background:var(--bg-raised);display:flex;align-items:center;gap:0.75rem;">
    <img src="{{ hhh.logo | relative_url }}" alt="" width="28" height="28" style="object-fit:contain;">
    <a class="hud-label text-strong" href="{{ hhh.url | relative_url }}">hey-hi-hello →</a>
  </div>
  <details class="faq-item">
    <summary>Will hey-hi-hello delete my installed skills?</summary>
    <div class="faq-body">No. Vault moves are dry-run by default and never delete files. Everything moves into <code>~/.hey-hi-hello/vault</code> with a manifest, and <code>hey-hi-hello vault restore --all --yes</code> restores every skill with hash verification.</div>
  </details>
  <details class="faq-item">
    <summary>Which AI coding agents are supported?</summary>
    <div class="faq-body">Entry skills work with Claude Code, Codex, OpenCode, Antigravity, and Cursor. Automatic prompt hooks work on Claude Code, Codex, OpenCode, and Antigravity; Cursor stays manual because its hook cannot inject context.</div>
  </details>
  <details class="faq-item">
    <summary>Does hey-hi-hello slow down prompts or phone home?</summary>
    <div class="faq-body">Warm CLI runs finish in ~129 ms (~13 ms in-process ranking) on a 275-skill reference machine and make zero network calls unless you explicitly run <code>hey-hi-hello update</code>.</div>
  </details>
</section>

<div class="bp-cell bp-cell-raised" style="border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
  <span class="hud-label text-muted">Still have a question?</span>
  <a class="btn btn-sm" href="{{ '/contact/' | relative_url }}">Contact Zvirox →</a>
</div>
