---
layout: default
title: Privacy Policy
description: Truthful privacy statement for the Zvirox website and open-source applications. Zero telemetry, local-first data processing.
permalink: /privacy/
---

<div class="zv-container">

  <!-- HERO SECTION -->
  <section class="zv-about-hero">
    <div class="zv-about-hero-content">
      <div class="zv-card-category">
        PRIVACY & DATA HANDLING
      </div>
      <h1 class="zv-about-hero-title">
        Privacy Policy.
        <span>What is true, strictly stated.</span>
      </h1>
      <p class="zv-about-hero-lead">
        Zvirox builds local-first software. We do not track visitors, collect telemetry, sell user data, 
        or require accounts to run our applications.
      </p>
    </div>
  </section>

  <!-- SECTIONS -->
  <section class="zv-section">
    <div class="zv-content" style="max-width:800px; margin:0 auto;">

      <div class="zv-feature-card" style="margin-bottom:24px;">
        <h2 class="zv-feature-title">1. The Website (zvirox.in)</h2>
        <p class="zv-feature-desc">
          The Zvirox website is a collection of static HTML, CSS, and JavaScript files hosted on GitHub Pages.
        </p>
        <ul style="color:var(--zv-text-muted); font-size:14px; line-height:1.7; margin-top:12px; padding-left:20px;">
          <li><strong>No tracking cookies or analytics:</strong> We do not run Google Analytics, tracking pixels, or advertising beacons.</li>
          <li><strong>Local storage:</strong> Your browser saves your light/dark display theme preference using <code>localStorage</code>. No personal data is stored.</li>
          <li><strong>Server logs:</strong> Standard HTTP request logs (IP address, user agent, requested URL) are processed by our host (GitHub Pages) for infrastructure routing and DDoS mitigation in accordance with GitHub's privacy statement.</li>
          <li><strong>Emails sent to us:</strong> If you send an email to <code>info@zvirox.in</code>, your address and message contents are used solely to reply to your inquiry.</li>
        </ul>
      </div>

      <div class="zv-feature-card" style="margin-bottom:24px;">
        <h2 class="zv-feature-title">2. Easy Edits Pro (Desktop Video Editor)</h2>
        <p class="zv-feature-desc">
          Easy Edits Pro is a local Linux desktop application built with Rust, Tauri, React, and GStreamer.
        </p>
        <ul style="color:var(--zv-text-muted); font-size:14px; line-height:1.7; margin-top:12px; padding-left:20px;">
          <li><strong>Zero telemetry:</strong> Easy Edits Pro sends no usage analytics, tracking pings, or diagnostic telemetry to any remote server.</li>
          <li><strong>Local media processing:</strong> All video rendering, audio timeline mixing, and project files remain strictly on your local storage.</li>
          <li><strong>No accounts:</strong> You do not need to sign up, log in, or register to use the application.</li>
        </ul>
      </div>

      <div class="zv-feature-card" style="margin-bottom:24px;">
        <h2 class="zv-feature-title">3. Audio Labs Pro (Audio Workstation)</h2>
        <p class="zv-feature-desc">
          Audio Labs Pro is an offline-first Linux audio studio built with Rust and iced.
        </p>
        <ul style="color:var(--zv-text-muted); font-size:14px; line-height:1.7; margin-top:12px; padding-left:20px;">
          <li><strong>Offline AI:</strong> Voice cloning, dictation, and speech synthesis models run locally via ONNX runtime on your hardware. Audio recordings and voice profiles never leave your machine.</li>
          <li><strong>Network access:</strong> The application does not connect to the network during normal recording or editing. The only network activity occurs when you explicitly initiate an AI model download.</li>
          <li><strong>Zero telemetry:</strong> No telemetry, analytics, or remote logging.</li>
        </ul>
      </div>

      <div class="zv-feature-card" style="margin-bottom:24px;">
        <h2 class="zv-feature-title">4. Your TV Friend (Android TV Launcher)</h2>
        <p class="zv-feature-desc">
          Your TV Friend (Your UI) runs locally on Android TV and Google TV devices with zero accounts and no network listeners.
        </p>
        <ul style="color:var(--zv-text-muted); font-size:14px; line-height:1.7; margin-top:12px; padding-left:20px;">
          <li><strong>Zero telemetry:</strong> No tracking, no user profiles, and no advertisement identifiers.</li>
          <li><strong>Local photos &amp; settings:</strong> Personal photos sent with <code>tools/photos.py</code> have EXIF and GPS metadata stripped before local storage, and all launcher settings remain strictly on your TV.</li>
          <li><strong>Optional third-party API widgets:</strong> If you configure optional widgets, your TV connects directly to public APIs:
            <ul style="margin-top:6px;">
              <li>Weather: <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">Open-Meteo</a> (non-commercial, IP-based location)</li>
              <li>Price tickers: <a href="https://binance.com" target="_blank" rel="noopener noreferrer">Binance public ticker</a></li>
              <li>Recommendations: <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">The Movie Database (TMDB)</a> metadata API</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="zv-feature-card" style="margin-bottom:24px;">
        <h2 class="zv-feature-title">5. Screen Studio Pro (Planned)</h2>
        <p class="zv-feature-desc">
          Screen Studio Pro is currently in the specification and planning phase. Once application code is implemented, it will adhere strictly to the same local-first, zero-telemetry architecture.
        </p>
      </div>

      <div class="zv-feature-card">
        <h2 class="zv-feature-title">6. Privacy Inquiries & Legal Framework</h2>
        <p class="zv-feature-desc">
          If you have questions regarding this privacy statement, contact Prakashpuri Gauswami at 
          <a href="mailto:info@zvirox.in">info@zvirox.in</a>. Zvirox operates from Gujarat, India, 
          and respects user privacy rights under applicable data protection frameworks including 
          India's Digital Personal Data Protection Act, 2023 (DPDP Act).
        </p>
        <p style="font-size:12px; color:var(--zv-text-muted); margin-top:12px;">
          Last updated: November 2026.
        </p>
      </div>

    </div>
  </section>

</div>
