# Sources — Build, Modernize & Secure with GitHub Copilot (Microsoft Ignite 2026)

Access date for all official blog posts, changelogs, threat advisories, and brand references: **2026-12-09**.

## Brand, keynote & visual assets

- **GitHub Co-branding Toolkit** — https://brand.github.com/brand-identity/cobranding (untouched official Microsoft + GitHub lockup on `#FFFFFF` pill at `assets/ms-github-cobrand.png`).
- **GitHub Brand Guidelines 2026 & Color Tokens** — https://brand.github.com/foundations/color (Mona Sans & Mona Sans Mono typography, GitHub Green `#0FBF3E` / `#5FED83`).
- **Microsoft Ignite 2026 Brand Identity** — https://ignite.microsoft.com/en-US/home (`FY27_Ignite_NewVisID`: Segoe UI Variable Display, title-case **Microsoft | Ignite 2026** lockup with Microsoft 4-square emblem and Ignite Teal → Brilliant Blue → Violet accent gradient `#318581 → #0F6AB9 → #7656AD`).
- **GitHub Universe 2026 Visual Direction** — `github/brand-experience#310` (architectural hairline grid, syntax-glyph pixel mosaics, ochre `{` geometric brace divider, `UNIVERSE'26` wordmark).
- **GitHub Universe on the Road — Vancouver Keynote** (`GitHub Universe on the Road - Vancouver.pptx`, modified 2026-11-29) — Velocity × Intelligence × Quality spine; Artificial Analysis Coding Agent Index (Fusion Max 60 pts, 50% lower cost, 40% less time vs Opus 5.5 Max); Code Review 200M+ findings; Git on Azure 180× throughput.
- **User-supplied visual evidence (`assets/`)**:
  - `assets/ve-sharma-headshot.jpg` — Presenter headshot portrait for Ve (Varun) Sharma (Slide 02, supplied directly by the presenter on 2026-12-10).
  - `assets/artex-fbi-techcrunch.png` — TechCrunch FBI Artex breach headline (Nov 16, 2026).
  - `assets/storm-0940-artex-ms-security.png` — Microsoft Security Research Storm-0940 ARTEX blog header (Oct 21, 2026).
  - `assets/github-ms-security-mdash.png` — GitHub | Microsoft Security Codename MDASH banner.

## Why 2027 is the Year of Security — Real-world AI threats (Slide 04)

- **FBI Flash Advisory / TechCrunch (2026-11-16)** — https://techcrunch.com/2026/11/16/fbi-says-artex-ai-open-source-hacking-tool-used-to-breach-networks-in-under-three-hours/ (Artex AI open-source hacking tool breaching networks in under 3 hours; 2,250+ ConnectWise customer M365 environments; 68,000+ South Korea financial records; Barracuda unrevoked credential breach).
- **Microsoft Security Research & Threat Intelligence (2026-10-21)** — https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/ (Storm-0940 nation-state campaign using ARTEX agentic AI for <3-hour privileged cloud compromise and supply-chain attacks).
- **CTV News (2026-11-30 / 2026-12-01)** — https://www.ctvnews.ca/politics/article/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/ (125,000+ files compromised in Global Affairs Canada AI-powered cyberattack).

## Modernization economics & Copilot Rust migration proof (Slides 05–06)

- **Route and orchestrate models with GitHub Copilot Fusion (2026-10-28)** — https://blog.github.com/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/
- **GitHub Copilot Benchmarks** — https://benchmarks.github.com/
- **Migrating the GitHub Copilot runtime to Rust, using Copilot (2026-09-16 / 2026-09-23)** — https://blog.github.com/ai-and-ml/generative-ai/migrating-the-github-copilot-runtime-to-rust-using-copilot/ (Stephen Toub: ~830K production Rust LOC + ~469K test LOC ported from ~430K TypeScript LOC; 1 primary engineer + agents across 128 incremental PRs & 135 CLI releases in ~3 months vs. a team for 1–2 years; 96.22% prompt-cache hit rate at 90% cached-token discount; 2,639 human prompts orchestrating 1.13M+ subagent tool calls).

## Security Lab Taskflow Agent & MDASH defense (Slides 07–09)

- **AI-supported vulnerability triage with the GitHub Security Lab Taskflow Agent (2026-01-20)** — https://blog.github.com/security/ai-supported-vulnerability-triage-with-the-github-security-lab-taskflow-agent/ (open-source YAML LLM taskflows for async vulnerability triage; ~30 real-world OSS vulnerabilities discovered and published).

## Microsoft Ignite 2026 announcements (November 16–18, 2026 — Slides 05–10 & Appendix Modal)

### Models, routing & benchmarks (Slides 05, 12)
1. **GitHub Copilot Fusion updates** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models/ (Terminal-Bench 4.1: 71.2% resolution rate, +5.4 pp ahead of Opus 5.5 and Fable 5.2, 88% less cost than Fable 5.2, 57% less cost than Opus 5.5; adds Claude Sonnet 5.5 to Max, GPT-6.1 Terra to High, MAI-Code-2 to Standard; expands to github.com, Visual Studio, GitHub Mobile beta).
2. **MAI Code 2 and MAI Code 2 Flash in GitHub Copilot** (2026-11-17) — https://github.blog/changelog/2026-11-17-mai-code-2-and-mai-code-2-flash-in-github-copilot/
3. **OpenAI's GPT-6.2 Astra and GPT-6.2 Sol in GitHub Copilot — GA** (2026-11-17) — https://github.blog/changelog/2026-11-17-openais-gpt-6-2-astra-and-gpt-6-2-sol-now-available
4. **Gemini 4 Neon in GitHub Copilot — GA** (2026-11-18) — https://github.blog/changelog/2026-11-18-gemini-4-neon-in-github-copilot
5. **GitHub Copilot benchmarks: harness comparisons & Terminal-Bench-Science 0.1 — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-benchmarks-site-adds-harness-comparisons

### Runtime, protocol & developer surfaces (Slides 05, 06, 07, 12)
6. **Microsoft Copilot SDK 2.0 — GA** (2026-11-17) — https://commandline.microsoft.com/microsoft-copilot-sdk-2-0-github/ (Rust multi-tenant runtime; warmed 1-turn session creation 5.25s → 55.3ms; 10-client memory 1,383 MB → 126 MB; throughput 7.55 → 120 sessions/s; `mode: "empty"`, per-session identity, host-owned tools, `sessionFs`, C ABI in-process default; TypeScript, Python, Go, .NET, Java, Rust).
7. **Agent Host Protocol (AHP)** (2026-11-17) — https://github.blog/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/ (URI channels: root, session, chat, terminal, MCP, OTel; reducer state sync; 2 hosts in TypeScript & Rust; libraries in Rust, TypeScript, Kotlin, Swift, .NET, Go).
8. **GitHub Copilot in JetBrains: Ignite releases — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-in-jetbrains-ignite-releases/ (Cloud Sandbox, Remote Access, Browser Use, on-device voice dictation).
9. **GitHub Copilot app: Microsoft Ignite releases — GA + Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases/ (Azure DevOps preview, GHES GA, Browser Use preview).
10. **Azure DevOps integration with GitHub Copilot app — Public Preview** (2026-11-17) — https://devblogs.microsoft.com/devops/azure-devops-integration-with-the-github-copilot-app-public-preview/
11. **Browser use for GitHub Copilot across CLI, app, VS Code, JetBrains — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-let-github-copilot-interact-with-your-browser/
12. **More Copilot connectors (Box, Buildkite, Calendly, ClickUp, Mixpanel, Supabase, Webflow, Wix) — Public Preview** (2026-11-18) — https://github.blog/changelog/2026-11-18-connect-supabase-box-calendly-and-more-to-copilot/

### Event-driven loops & evaluations (Slides 08, 12)
13. **GitHub Event Streams — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-event-streams-is-now-in-preview
14. **Wait for pull request events with GitHub CLI (`gh event listen`, `gh` v2.105.0) — Preview** (2026-11-18) — https://github.blog/changelog/2026-11-18-wait-for-pull-request-events-with-github-cli/
15. **GitHub Copilot Evals — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-evals-is-now-in-public-preview/

### Code review, security & open source defense (Slides 07, 08, 09, 12)
16. **Copilot code review: adaptive effort, cross-repo context, secret detection** (2026-11-17) — https://github.blog/changelog/2026-11-17-copilot-code-review-adaptive-effort-secret-detection-and-more/
17. **Track Copilot code review outcomes in Repository insights** (2026-11-17) — https://github.blog/changelog/2026-11-17-track-copilot-code-review-outcomes-in-repository-insights/
18. **Secret scanning on demand for developers and agents — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-secret-scanning-on-demand-for-developers-and-agents/ (500+ GitHub secret detectors across CLI, App, SDK, Code Review).
19. **Bulk start for AI Scan for repositories — Public Preview** (2026-11-16) — https://github.blog/changelog/2026-11-16-bulk-start-ai-scan-for-repositories/ (up to 20 repositories at once, covers languages beyond CodeQL, no Copilot license required).
20. **GitHub and Codename MDASH: fixes, not bug reports, for maintainers** (2026-11-17) — https://github.blog/open-source/maintainers/maintainers-dont-need-more-ai-bug-reports-they-need-fixes/ (9,791 raw MAI Cyber findings across AutoGPT, Caddy, Express, FastMCP, ImageMagick, Netty → AI triage + 7 Microsoft FORGE Lab researchers → 99 verified private reports with suggested fixes → 55 fixed, 14 already released by Nov 15).

### Enterprise governance & identity (Slides 10, 12)
21. **Stream GitHub Copilot agent activity to Microsoft Agent 365 — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-monitor-github-copilot-activity-through-microsoft-agent-365
22. **GitHub Copilot CLI sign-in with Microsoft Entra — Public Preview** (2026-11-17) — https://github.blog/changelog/2026-11-17-github-copilot-cli-adds-microsoft-entra-sign-in-as-a-preview/ (Windows & macOS, Linux following; silent EMU OIDC SSO and/or Microsoft 365 Copilot license).
23. **Customize GitHub Copilot for your team — GA** (2026-11-18) — https://github.blog/changelog/2026-11-18-customize-github-copilot-for-your-team/
24. **Plugin-only controls for GitHub Copilot customizations (`strictPluginOnlyCustomization`)** (2026-11-16) — https://github.blog/changelog/2026-11-16-control-where-github-copilot-customizations-come-from/
