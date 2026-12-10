# CSI Build Days: Holiday 2026 Wrap-Up Special — sources

Last reviewed: 2026-12-09

## GitHub Octoverse 2026 & Spotify Wrapped Inspiration

| Source | Purpose |
|---|---|
| <https://octoverse.github.com/> | State of the Octoverse 2026 landing page. |
| <https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/> | Verified 2026 Octoverse metrics: 17.9B pushes, 34.3B commits, 1.3B merged PRs (3.5M/day), 45.4B Actions jobs (1,440/sec), 225M+ developers, 2.5B public contributions, 40%+ PRs starting with an agent draft (up from 17% in March), 8× commits in new repos with agent config files, 61% multi-model Copilot usage, 55% agentic feature usage, 30M+ Dependabot PRs merged, and top languages (TypeScript +3.62M, Python +3.23M, JavaScript +1.82M). |
| <https://newsroom.spotify.com/2026-wrapped/> | Visual and storytelling inspiration for the two-part GitHub 2026 Wrapped and CSI 2026 Wrapped slides. |

## GitHub Universe 2026 Announcements

| Source | Purpose |
|---|---|
| `GitHub Universe on the Road - Vancouver.pptx` (presenter-provided deck) | Universe 2026 keynote metrics: Infrastructure (+4M CPU cores, +160 PB storage, +50 Tb/s network, 180× Git throughput in testing, 5,000 concurrent agents per repo, 7,200 sustained writes/sec, Azure Blob Storage decoupled architecture, per-ref locking 3–4×, 4× backhaul, >25% faster TLS); Copilot Fusion (Single, Cascade, Critique; Fusion Max score 60 vs. Opus 5.5 Max 62 on Artificial Analysis Coding Agent Index; 50% lower cost/task; 40% lower time/task); Copilot App, Copilot Projects, Copilot Code Review (200M+ findings, Code Review Max on ReviewBench), AI security scans, Agentic Autofix, AI secret detection, Agent Merge, Stacked PRs, and GitHub Enterprise AI Credits access. |
| <https://blog.github.com/news-insights/company-news/github-universe-2026-evolving-every-layer-of-the-stack/> | Official GitHub Universe 2026 summary covering Copilot App, Copilot Fusion benchmarks, Copilot Projects, Copilot Automations, and GitHub Enterprise AI credit licensing. |
| <https://github.blog/changelog/label/universe26/> | Universe 2026 changelog index including Copilot Fusion, Copilot App, Security extension, Actions workflow lockfiles GA, and Agentic Workflows GA. |
| <https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/> | GitHub Agentic Workflows General Availability announcement (Oct 28, 2026), ARC + Docker-in-Docker support, `gh aw forecast` budgeting, and updated model/template inventory. |

## 2027: Year of Security & AppSecDevOps

| Source | Purpose |
|---|---|
| <https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/> | Microsoft Security Research & Threat Intelligence report on Storm-0940 using ARTEX agentic AI to reach privileged cloud access in under 3 hours and enable supply chain compromise. |
| <https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/> | Defender guidance on ARTEX autonomous reconnaissance, public-repo secret hunting, credential file harvesting, and continuous 24/7 attack execution. |
| <https://docs.github.com/en/get-started/learning-about-github/about-github-advanced-security> | GitHub Advanced Security platform capabilities (CodeQL, Secret Protection, Push Protection, Supply Chain Security). |
| <https://github.blog/changelog/2026-07-14-security-reviews-now-available-in-the-github-copilot-app/> | `/security-review` in GitHub Copilot App and Copilot CLI. |
| <https://github.blog/changelog/2026-05-05-code-to-cloud-risk-visibility-with-microsoft-defender-for-cloud-is-now-generally-available/> | Code-to-cloud runtime risk prioritization with Microsoft Defender for Cloud. |

## Going Beyond GitHub: Microsoft Foundry + Copilot

| Source | Purpose |
|---|---|
| <https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/azure-yaml-reference> | Unified `azure.yaml` model for Microsoft Foundry projects, models, toolboxes, and hosted agents. |
| <https://learn.microsoft.com/en-us/azure/foundry/observability/quickstarts/quickstart-evaluate-hosted-agent> | Offline and CI evaluation with `eval.yaml`, JSONL datasets, and quality/safety evaluators. |
| <https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/set-up-cicd-hosted-agent> | GitHub Actions CI/CD with OIDC federated identity and candidate evaluation gates. |

## Presenter-Provided Data & Visual Assets

- **CSI 2026 Wrapped metrics** (`data/wrapped-2026.json`): Provided directly by the event organizer (~1,500 Build Days RSVPs, 12+ virtual & in-person events, first in-person CSI Build Day in Toronto, >2× GitHub Enterprise developer adoption in the thousands, >2× GitHub Copilot developer adoption in the thousands, and 30+ migrations onto GitHub).
- **2027 Roadmap lineup** (`data/roadmap-2027.json`): Proposed editable Q1–Q2 2027 CSI Build Days session schedule aligned to the event themes.
- **Visual assets** (`assets/`):
  - `hero-holiday.png`, `hero-build-days.png`: Presenter-provided Microsoft + GitHub + Constellation Software Inc. Build Days banners.
  - `csi-ogs-strip.png`: Cropped Operating Groups strip (Volaris, Harris, Jonas, Vela, Perseus) from presenter-provided Build Days slide.
  - `octoverse-hockey-sticks.png`: Presenter-provided Octoverse 2026 monthly growth chart (220M PRs/mo, 7.38B commits/mo, 30.3M new repos/mo).
  - `artex-ms-blog.png`, `artex-fbi-news.png`: Presenter-provided news screenshots illustrating ARTEX agentic AI threats.
  - `microsoft-foundry-lockup.png`: Reused from `decks/foundry-as-code/assets/microsoft-foundry-lockup.png` (user-approved lockup already in this repository).
