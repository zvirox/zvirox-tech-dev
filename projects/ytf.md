---
layout: default
title: Your TV Friend
description: Your UI — a native Android TV and Google TV launcher in five selectable looks, built in plain Java with zero WebViews and zero telemetry.
permalink: /projects/ytf/
redirect_from:
  - /projects/your-tv-friend/
image: "/assets/images/logos/your-tv-friend.png"
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Your TV Friend",
  "operatingSystem": "Android TV",
  "applicationCategory": "UtilitiesApplication",
  "description": "Your UI — a native Android TV and Google TV launcher written in plain Java, with five selectable looks, real TV inputs, weather, photo screensaver, crash-watchdog rollback, and 26 languages.",
  "url": "https://zvirox.in/projects/ytf/",
  "downloadUrl": "https://zvirox.in/downloads/ytf/",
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
    <a class="zv-project-back" href="{{ '/projects/' | relative_url }}">&larr; All projects</a>

    {% assign ytf_tags = "Java,Android TV,Google TV,26 Languages,5 Visual Looks" | split: "," %}
    {% include projects/project-hero.html app_id="ytf" tags=ytf_tags %}

    <div class="zv-post-content zv-project-content">
      <h2>Overview</h2>
      <p>
        <strong>Your TV Friend</strong> develops <strong>Your UI</strong> (<code>io.yourtv.home</code>), a native launcher for Android TV and Google TV written in plain Java with zero WebViews, zero accounts, and zero telemetry. It replaces ad-heavy stock home screens on Android 8.0 through Android 14 and 4K televisions while keeping navigation predictable across five live-switchable looks.
      </p>

      <h2>System &amp; Process Architecture</h2>
      <p>
        Your UI splits drawing surfaces, accessibility key capture, overlay scheduling, and Home-role handover across isolated Android processes so a UI hiccup never strands the television:
      </p>

      <!-- Architecture Teardown Diagram -->
      <div class="zv-teardown-schematic" aria-label="Your UI Launcher Architecture">
        <div class="zv-teardown-header">
          <div class="zv-teardown-title-wrap">
            <span class="zv-teardown-category">LAUNCHER ARCHITECTURE</span>
            <span class="zv-teardown-subtitle">Plain Java Canvas · 4 Isolated Processes · Watchdog Home Handover</span>
          </div>
          <span class="zv-teardown-shield">PLAIN JAVA · ZERO WEBVIEWS</span>
        </div>
        <div class="zv-teardown-body">
          <svg class="zv-teardown-svg" viewBox="0 0 840 360" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Column 1: Host Build & Media Helpers -->
            <rect x="20" y="20" width="220" height="270" rx="8" fill="#0B0C0E" stroke="#2C2E33" stroke-width="1.5"/>
            <rect x="20" y="20" width="220" height="34" rx="8" fill="#14161D"/>
            <text x="130" y="42" font-family="monospace" font-size="11" font-weight="600" fill="#F5F5F6" text-anchor="middle">1. HOST TOOLS (tools/)</text>

            <rect x="35" y="70" width="190" height="58" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="92" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">tv.py &amp; b64push.py</text>
            <text x="48" y="109" font-family="monospace" font-size="9.5" fill="#38B6F0">48 KB chunked push + md5sum</text>
            <text x="48" y="121" font-family="monospace" font-size="9" fill="#8A8B91">No android-tools required</text>

            <rect x="35" y="140" width="190" height="58" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="162" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">photos.py (My Photos)</text>
            <text x="48" y="179" font-family="monospace" font-size="9.5" fill="#22C55E">16:9 crop 2112x1188 JPEG</text>
            <text x="48" y="191" font-family="monospace" font-size="9" fill="#8A8B91">Strips EXIF &amp; GPS metadata</text>

            <rect x="35" y="210" width="190" height="62" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="48" y="232" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">build-and-install.sh</text>
            <text x="48" y="249" font-family="monospace" font-size="9.5" fill="#3355FF">Probes SDK &amp; proves launch</text>
            <text x="48" y="261" font-family="monospace" font-size="9" fill="#8A8B91">Optional Home role or App-Only</text>

            <!-- Arrow 1 -> 2 -->
            <path d="M 240,150 L 290,150" stroke="#3355FF" stroke-width="2"/>
            <polygon points="295,150 285,145 285,155" fill="#3355FF"/>
            <text x="267" y="140" font-family="monospace" font-size="9" fill="#8A8B91" text-anchor="middle">ADB</text>

            <!-- Column 2: Process Isolation & Watchdog -->
            <rect x="295" y="20" width="250" height="270" rx="8" fill="#0B0C0E" stroke="#3355FF" stroke-opacity="0.5" stroke-width="1.5"/>
            <rect x="295" y="20" width="250" height="34" rx="8" fill="#14161D"/>
            <text x="420" y="42" font-family="monospace" font-size="11" font-weight="600" fill="#F5F5F6" text-anchor="middle">2. PROCESS ISOLATION</text>

            <rect x="310" y="70" width="220" height="62" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="323" y="92" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">:main (App + Watchdog)</text>
            <text x="323" y="109" font-family="monospace" font-size="9.5" fill="#22C55E">3 crashes in 5m -&gt; revert Home</text>
            <text x="323" y="122" font-family="monospace" font-size="9" fill="#8A8B91">Survives :home process death</text>

            <rect x="310" y="144" width="220" height="60" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="323" y="166" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">:keys (RemoteKeyService)</text>
            <text x="323" y="182" font-family="monospace" font-size="9.5" fill="#38B6F0">Accessibility remapping</text>
            <text x="323" y="194" font-family="monospace" font-size="9" fill="#8A8B91">Works across streaming apps</text>

            <rect x="310" y="216" width="220" height="56" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="323" y="238" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">:sleep (SleepOverlay)</text>
            <text x="323" y="255" font-family="monospace" font-size="9.5" fill="#7C5CE6">Live countdown timer pill</text>

            <!-- Arrow 2 -> 3 -->
            <path d="M 545,150 L 595,150" stroke="#22C55E" stroke-width="2"/>
            <polygon points="600,150 590,145 590,155" fill="#22C55E"/>
            <text x="572" y="140" font-family="monospace" font-size="9" fill="#22C55E" text-anchor="middle">:home</text>

            <!-- Column 3: Your UI Canvas Surface -->
            <rect x="600" y="20" width="220" height="270" rx="8" fill="#0B0C0E" stroke="#2C2E33" stroke-width="1.5"/>
            <rect x="600" y="20" width="220" height="34" rx="8" fill="#14161D"/>
            <text x="710" y="42" font-family="monospace" font-size="11" font-weight="600" fill="#38B6F0" text-anchor="middle">3. YOUR UI (:home)</text>

            <rect x="615" y="70" width="190" height="62" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="628" y="92" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Five Selectable Looks</text>
            <text x="628" y="109" font-family="monospace" font-size="9.5" fill="#38B6F0">Glass · M3 · Win · Neon · Retro</text>
            <text x="628" y="122" font-family="monospace" font-size="9" fill="#8A8B91">Same geometry + 2s fade</text>

            <rect x="615" y="144" width="190" height="60" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="628" y="166" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Inputs, Shelf &amp; Picks</text>
            <text x="628" y="182" font-family="monospace" font-size="9.5" fill="#22C55E">HDMI 1-3 · AV · USB · TMDB</text>
            <text x="628" y="194" font-family="monospace" font-size="9" fill="#8A8B91">5-column All Apps drawer</text>

            <rect x="615" y="216" width="190" height="56" rx="5" fill="#111213" stroke="#2C2E33"/>
            <text x="628" y="238" font-family="sans-serif" font-size="12" font-weight="600" fill="#F5F5F6">Ambient &amp; 26 Locales</text>
            <text x="628" y="255" font-family="monospace" font-size="9.5" fill="#8A8B91">Ken Burns photos + clock</text>

            <!-- Bottom Verification Strip -->
            <rect x="20" y="305" width="800" height="36" rx="6" fill="#0B0C0E" stroke="#22C55E" stroke-opacity="0.5" stroke-width="1"/>
            <text x="420" y="328" font-family="monospace" font-size="10.5" font-weight="600" fill="#4ADE80" text-anchor="middle">NORMAL ANDROID APK · APP-ONLY SAFE OR WATCHDOG-GUARDED HOME HANDOVER · 0 ACCOUNTS</text>
          </svg>
        </div>
      </div>

      <h2>Five Visual Looks, One Launcher Engine</h2>
      <p>
        Under <strong>Settings &rsaquo; Theme</strong>, the home screen switches live between five visual styles using a 2-second day/night crossfade. Switching looks updates color tokens, surface treatments, and tile shapes without altering D-pad focus rules, icon geometry, or spring motion:
      </p>
      <ul>
        <li><strong>Glass UI (Default):</strong> Translucent platters with subtle lens treatment over artwork or personal photos.</li>
        <li><strong>Material 3 Expressive:</strong> Dynamic color surfaces inspired by contemporary Android television design.</li>
        <li><strong>Win UI:</strong> Structured desktop-style tile grid with crisp edges and flat high-contrast focus states.</li>
        <li><strong>Cyberpunk:</strong> High-contrast neon accents tuned for dark living rooms.</li>
        <li><strong>Retro UI:</strong> Classic flat beige chrome and pixel-inspired typography.</li>
      </ul>

      <h2>Home, Media &amp; Utility Features</h2>
      <ul>
        <li><strong>For You Picks &amp; Cards:</strong> Three hourly-refreshed cards sourced from streaming apps installed on the TV via TMDB (using your own free API key). Without an API key or network, the row shows the live clock, weather card, and Binance ticker cleanly.</li>
        <li><strong>Shelf &amp; All Apps Grid:</strong> Hold OK on the home shelf to move tiles with Left/Right D-pad keys, or hold OK in the 5-column All Apps grid to pin and unpin apps.</li>
        <li><strong>Real TV Inputs &amp; Weather Drawer:</strong> Direct TV Input Framework switching (HDMI 1–3, AV, USB), Open-Meteo weather with 6 hourly slots or 5-day forecast and city search, plus configurable coin tickers.</li>
        <li><strong>Photo Screensaver &amp; My Photos:</strong> Send up to 100 JPEG, PNG, WebP, or HEIC images with <code>tools/photos.py</code>. Images are cropped to <code>2112&times;1188</code> with EXIF and GPS metadata removed before local storage and cycle on a slow Ken Burns pan with a 3-second crossfade.</li>
        <li><strong>Self-Drawn Settings &amp; 26 Languages:</strong> Nine dedicated settings panes (Home Settings, Greetings, Theme, Screensaver, Shelf, Top Buttons, Remote Buttons, Sleep Timer, About) translated across 26 locales.</li>
      </ul>

      <h2>Safe Installation &amp; Watchdog Rollback</h2>
      <p>
        Your UI builds and installs cleanly via Android Studio / Gradle (<code>./gradlew assembleRelease</code>) or the included helper script <code>launcher/build-and-install.sh</code>. You can run it purely as an app alongside the factory launcher, or let the installer hand over the Home role once the app has proven startup stability—protected by a cross-process crash watchdog that restores your original Home launcher after three crashes in five minutes. Uninstall cleanly anytime like any standard Android app.
      </p>

      <h2>Resources &amp; Downloads</h2>
      <ul>
        <li><a href="{{ '/downloads/ytf/' | relative_url }}">Download Android APK Installer &rarr;</a></li>
        <li><a href="https://github.com/zvirox/your-tv-friend" target="_blank" rel="noopener noreferrer">Source Code on GitHub ↗</a></li>
      </ul>
    </div>

    <nav class="zv-project-navigation" aria-label="Project navigation">
      <a href="{{ '/projects/nwp/' | relative_url }}" class="zv-section-link">
        &larr; Previous: Net Watch Pro
      </a>
      <a href="{{ '/projects/' | relative_url }}" class="zv-section-link">
        Back to Projects Index &rarr;
      </a>
    </nav>

  </article>

</div>
