# ReadMesh product fact sheet

Canonical facts for the website, README, GitHub About text, `llms.txt`, structured data and any submission to a directory. Checked against the code and the live app on 2026-12-25. If this file and a page disagree, fix the page. Never add a fact here that the repository cannot show.

## Identity
- **Name:** ReadMesh (product name in structured data: ReadMesh Collaborator).
- **Website:** https://readmesh.github.io/ (GitHub Pages).
- **Source:** https://github.com/ReadMesh/readmesh.github.io
- **Licence:** MIT (`LICENSE`).
- **Version:** 2.0.0 (GitHub release v2.0.0).
- **Category:** open-source collaborative reading software.
- **Mission:** Make knowledge a shared experience. **Positioning:** Read deeply. Learn together.
- **Maintainer:** Gurpreet Gandhi, founder of ReadMesh (name published with the owner's approval, 2026-12-25). An open-source project, not a registered company. No customers, partners, investors or testimonials are claimed.

## What it does today (verified in the app)
- Read PDF and EPUB together at the same moment; listen to audio together.
- Reading bar: **Own pace**, **Follow** (stay with the presenter), **Present** (everyone who follows turns pages with you). A reading rail shows where each reader is.
- Marks tab: bookmarks, highlights (PDF and EPUB) and remarks with replies, shared or private. Review tab lists notes in document order with "To discuss", "Discussed" and "All" filters, a Discussed tick per note, "Mine only", "Go to" and "Copy this list as text". Note types: Highlight, Remark, Summary (page, section or document) and Bookmark; "Only me" keeps a note private; replies go under remarks. People tab lists people and holds **Invite someone**. Side panel is shown with **Show side panel** on desktop.
- Reading mode hides the controls. Zoom, fit modes (PDF), text size (EPUB) and playback speed (audio) are remembered on the device.
- Invite links: one-time secrets. Choose One person, Up to 5 or Up to 25 people, and 15 minutes, 1 hour, 24 hours or 7 days (default one person, 24 hours). **Cancel open links** revokes unused links. Links carry the host's key.
- Protected room (host switch "Protected room"): reader's name, room code and date over the page, page hidden when the window loses focus, copy, cut, print, save and context menu blocked. Discourages copying only.
- Optional Call tab (Jitsi). Optional AI Assistant for PDF and EPUB text (Anthropic with the user's key, or Ollama; optional separate Ollama key; no timeout; Stop button). Not available for audio.
- Home page: **Start a session** (name, file, Protected room, **Create reading room**), **Join a session** (paste Invite link, **Join session**), **Your sessions** (Resume).
- Formats: PDF, EPUB, and audio MP3, M4A, M4B, AAC, OGG, OGA, Opus, WAV, FLAC (as far as the browser plays them). Limit 100 MB.

## Architecture and data
- Browser only (React, pdf.js, epub.js). The host's browser owns the session and the file. Guests receive the file over an encrypted WebRTC connection (Trystero). Host-authority model: guests send requests, the host validates and broadcasts.
- Signaling through public Nostr relays; STUN servers; optional TURN (not configured by default). These see connection metadata (IP addresses, room identifier), never documents or notes.
- The session is saved in the host's browser (IndexedDB). Settings live in localStorage.
- No accounts. No ReadMesh server stores files, notes or reading activity.
- Analytics: none in the app or in any reading room. The home page, the 404 page and the information pages use Google Analytics 4 (`G-4YFWWM3GTC`) in Consent Mode: on by default with cookies and advertising storage denied; Accept grants cookies; Decline, Do Not Track and Global Privacy Control stop requests. Analytics is switched off before a room starts or joins and never runs on room or invite URLs. This is not consent-first.

## Third parties
GitHub Pages (hosting), public signaling relays and STUN servers, Jitsi (optional Call), Anthropic or Ollama (optional Assistant, the user's choice), Google Analytics (home and information pages).

## Limits and non-claims (always disclose)
- Cannot prevent screenshots, screen recording or photos of the screen. Never claim it can.
- Not "secure", "compliant", "completely anonymous" or "safe for children". Parent-led use only; no parental controls.
- The host's tab must stay open; the room ends when the host leaves.
- No accounts, class rosters, SSO or LMS integration. Not integrated with, affiliated with or endorsed by SWAYAM, NPTEL, e-PG Pathshala, DIKSHA, NDLI, OpenStax, Project Gutenberg or any other repository.
- Accessibility has not been audited. Automated Lighthouse scores are not a WCAG claim.
- Cannot block other tabs or apps.
- Notes can be copied as plain text from the Review tab ("Copy this list as text"); there is no file export, audit trail, approvals, retention rules or admin controls.
- Not suitable alone for legally privileged, medical, financial or other regulated documents.

## Ideas, not features (never describe as existing)
Dedicated focus mode, independent silent reading rooms, reading timers, persistent personal library, cross-device sync, LMS or repository integrations (including a "Read Together" button), institutional features, and dedicated monochrome reading hardware (concept stage only).
