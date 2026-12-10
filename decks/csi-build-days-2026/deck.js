import { initDeck } from "../../src/runtime/deck.js";
import "../../src/styles/base.css";
import "../../src/styles/components.css";
import "../../src/styles/layouts.css";
import "../../src/styles/print.css";
import wrappedData from "./data/wrapped-2026.json";
import roadmapData from "./data/roadmap-2027.json";

const speakerNotes = [
  [
    "Welcome everyone to the CSI Build Days Holiday 2026 Wrap-Up Special!",
    "Keep it fun, high-signal, and builder-focused—before we freeze prod for the holidays, we are running a quick git log on 2026 across both GitHub and CSI, sharing the Universe announcements that matter to daily engineering, and previewing why 2027 is all about Security and Microsoft Foundry.",
    "Tip: Press N anytime to toggle these speaker notes and F for fullscreen.",
  ],
  [
    "Five fast chapters in today’s release notes.",
    "1) Spotify Wrapped style recap: first GitHub Octoverse 2026's hockey-stick inflection, then CSI's real 2026 numbers.",
    "2) GitHub Universe TL;DR—skipping marketing fluff and focusing on Infra, Copilot Fusion, Copilot App/Projects, AI Scanning, Supply Chain, and Agentic Workflows GA.",
    "3) Why 2027 is The Year of Security—grounded in real agentic threats like ARTEX.",
    "4) Expanding beyond GitHub into Microsoft Foundry + Copilot for building secure AI apps, followed by our Q1–Q2 2027 Build Days preview.",
  ],
  [
    "Start macro with GitHub 2026 Wrapped from Octoverse 2026.",
    "Look at the shape of all three curves—2023 through 2025 was steady compounding growth, then 2026 bent nearly vertical as developers shifted to building alongside agents.",
    "Call out the monthly peaks: 220M merged PRs/month, 7.38B commits/month, and 30.3M new repos/month. Over the 12 months ending Sept 30, 2026: 34.3B commits (3x in 2 years), 17.9B pushes (more than 2024 and 2025 combined), and 45.4B Actions jobs (1,440 every second).",
    "Click 'View original chart' if anyone wants to inspect the full source graphic.",
  ],
  [
    "Why did those charts go vertical? Agents moved from experiments to everyday engineering partners.",
    "Highlight the headline jumps: 40%+ of pull requests on GitHub now start with an agent's first draft (up from 17% just in March!), and new repos with agent configuration files log 8x more commits.",
    "Multi-model is the norm: 61% of Copilot users already use 2+ models depending on task depth, and teams merged 30M+ Dependabot PRs (~2x 2025).",
    "TypeScript held #1 globally (+3.62M monthly contributors) and leads 35% of 2026 agent-active repos, followed by Python and JavaScript.",
  ],
  [
    "Now zoom in on Constellation Software Inc.—our CSI 2026 Wrapped!",
    "Shout out the community: nearly 1,500 developers across CSI joined and RSVP'd for Build Days sessions this year.",
    "We hosted over a dozen virtual and in-person CSI Build Days—including our milestone first-ever in-person CSI Build Day in Toronto!",
    "Recognize builders showing up across Volaris, Harris, Jonas, Vela, and Perseus operating groups.",
  ],
  [
    "The real impact shows up in platform adoption across CSI:",
    "We more than doubled developers using GitHub Enterprise—now well into the thousands.",
    "We also more than doubled active GitHub Copilot developers—again in the thousands.",
    "And teams completed 30+ platform migrations onto GitHub, creating a unified foundation for what's landing next from Universe and into 2027.",
  ],
  [
    "Shift into GitHub Universe 2026 TL;DR. The core thesis: moving from AI-assisted coding to AI-orchestrated software delivery.",
    "Use the Velocity / Intelligence / Quality filter buttons if you want to isolate specific pillars live during Q&A.",
    "Every single announcement we’re highlighting next directly impacts developer speed, model economics, security, or automation.",
  ],
  [
    "Developers often ask: can Git and GitHub handle hundreds or thousands of autonomous agents hitting the same repo?",
    "GitHub invested +4M CPU cores, +160 PB storage, and +50 Tb/s network, re-architecting Git on Azure with decoupled compute, Azure Blob Storage as source of truth, and per-reference locking.",
    "In testing, that delivered 180x throughput: 5,000 concurrent agents operating on a single repository at 7,200 sustained writes per second, with new-architecture rollout targeting early 2027.",
  ],
  [
    "Click through Single, Cascade, and Critique to show how Copilot Fusion eliminates manual model guesswork.",
    "Fusion routes across Claude Opus 5.5, GPT-6.1 Sol, Gemini 3.8 Flash, and MAI-Code-1.1-Flash automatically.",
    "Result: Fusion Max scored 60 on Artificial Analysis Coding Agent Index—within 2 points of Opus 5.5 Max (62)—while cutting cost per task by 50% and time per task by 40%.",
  ],
  [
    "Two major workspace leaps: GitHub Copilot App and Copilot Projects.",
    "Copilot App is an agent-native desktop workspace unifying local & cloud sessions, Fusion, Connectors (M365, Jira, Slack), Canvases, Memories, and seamless continuity with VS Code and CLI.",
    "Copilot Projects lets you steer outcomes across multiple repos in parallel instead of micromanaging one prompt at a time.",
    "Big licensing shift for enterprises: GitHub Enterprise now includes access to Copilot App, Code Review, and Automations via AI Credits without needing a separate seat gate.",
  ],
  [
    "Faster code generation demands automated quality and supply chain protection—and governed workflows.",
    "Left: Copilot Code Review has surfaced 200M+ findings, Code Review Max leads ReviewBench high-severity F1, AI Security Scans + Agentic Autofix patch vulns in PRs, and GitHub Actions Workflow Lockfiles hit GA on Oct 28.",
    "Right: GitHub Agentic Workflows went GA on Oct 28, 2026! Highlight the four safety pillars: written Markdown intent, deterministic preprocessing before invoking AI, sandboxed read-only agents (now with ARC + Docker-in-Docker), and safe outputs with gh aw forecast cost visibility.",
  ],
  [
    "Why is 2027 CSI’s Year of Security? Because attackers went agentic too.",
    "Point to both real Oct/Nov 2026 headlines (click either to zoom): Microsoft Threat Intelligence and the FBI revealed Storm-0940 abusing the open-source ARTEX AI pentesting framework to move from initial targeting to privileged cloud access and supply chain compromise in UNDER THREE HOURS.",
    "AI attack agents hunt exposed secrets in repos and abuse OAuth/supply chains 24/7—on nights, weekends, and holidays. Manual point-in-time reviews can’t defend at machine speed.",
  ],
  [
    "Click through the 4 SDLC stages to show how CSI makes secure code the default without slowing developers down.",
    "1) Local Dev: /security-review in Copilot App & CLI + MCP secret scanning before commit.",
    "2) Pull Request: CodeQL + AI security detections + Agentic Autofix + Push Protection right in PR checks.",
    "3) Supply Chain: Actions Workflow Lockfiles GA, Dependabot updates, Dependency Graph/SBOM, and SLSA Level 3 attestations.",
    "4) Cloud Runtime: Code-to-cloud prioritization via Microsoft Defender for Cloud so teams fix internet-exposed risk first.",
  ],
  [
    "In 2027 we are also expanding Build Days beyond GitHub into Microsoft Foundry + Copilot—how to build and ship secure AI apps end-to-end.",
    "Walk left-to-right on the architecture: declare project/models/tools/agents in unified azure.yaml + eval.yaml (no portal drift), build with Copilot + GHAS, gate every PR in GitHub Actions with OIDC and quality/safety evaluations, and operate in Microsoft Foundry with guardrails and tracing.",
    "Toggle between 'Code-First Agent Delivery' and 'Security & Eval Guardrails' to highlight both halves.",
  ],
  [
    "Here is our proposed Q1–Q2 2027 CSI Build Days lineup—filter by Security, Agentic SDLC, or Foundry AI.",
    "Jan kicks off AppSecDevOps & GHAS, Feb dives into Supply Chain Defense & ARTEX lessons, Mar is a hands-on GitHub Agentic Workflows GA workshop, Apr covers Microsoft Foundry + Copilot secure AI apps, and May explores Copilot App, Projects & Fusion.",
    "Ask the room: which topics do you want first, and who wants to co-present a CSI team demo?",
  ],
  [
    "Wrap on a high note before everyone freezes prod for the holidays!",
    "Leave builders with 3 concrete takeaways: try Copilot App + Fusion and /security-review this week, vote on 2027 session topics, and join us in January for The Year of Security kickoff.",
    "Happy Holidays to all CSI builders—see you in 2027!",
  ],
];

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fusionModes = {
  single: {
    title: "Single: Best-fit model per task",
    desc: "Routes directly to one optimal model across reasoning, code gen, or debugging.",
    badge: "1 Model · Direct",
    nodes: ["nodeReason"],
    wires: ["fPathMid", "fOutMid"],
    trajectoryId: "trajSingle",
    color: "#C898FD",
    duration: 1350,
  },
  cascade: {
    title: "Cascade: Fast draft → frontier escalation",
    desc: "Starts with lightweight models (Gemini 3.8 / MAI-Code) and escalates hard steps to frontier models.",
    badge: "Fast → Frontier Escalation",
    nodes: ["nodeFast", "nodeReason"],
    wires: ["fPathTop", "fEscalate", "fOutMid"],
    trajectoryId: "trajCascade",
    color: "#9EECFF",
    duration: 2100,
  },
  critique: {
    title: "Critique: Multi-model review & refinement",
    desc: "Pairs a builder model with an independent critic model to catch bugs and harden output.",
    badge: "Draft → Critique Verified ✓",
    nodes: ["nodeReason", "nodeCritic"],
    wires: ["fPathMid", "fCritiqueDrop", "fOutBot"],
    trajectoryId: "trajCritique",
    color: "#5FED83",
    duration: 2300,
  },
};

const appsecStages = {
  local: {
    idx: 0,
    x: 140,
    kicker: "01 · BEFORE COMMIT",
    intercept: "🛡️ Secret Blocked",
    title: "Fix issues while code is still warm",
    body: "Run /security-review in Copilot App or CLI and block leaked credentials via MCP secret scanning before code ever leaves your laptop.",
    chips: ["/security-review (App & CLI)", "GitHub MCP Secret Scan", "Push Protection Policy"],
  },
  pr: {
    idx: 1,
    x: 420,
    kicker: "02 · PULL REQUEST",
    intercept: "🛡️ Vuln Autofixed",
    title: "Catch & auto-fix vulnerabilities before merge",
    body: "Combine deterministic CodeQL with AI security detections and Agentic Autofix so developers merge verified patches in one click.",
    chips: ["CodeQL + AI Security Scans", "Agentic Autofix", "Copilot Code Review Max", "Secret Push Protection"],
  },
  supply: {
    idx: 2,
    x: 700,
    kicker: "03 · BUILD & SUPPLY CHAIN",
    intercept: "🛡️ Lockfile Pinned",
    title: "Lock down actions, packages & build provenance",
    body: "Defend against ARTEX-style supply chain compromises with pinned workflow lockfiles, automated dependency patching, and verifiable attestations.",
    chips: ["Workflow Lockfiles GA", "Dependabot Updates", "Dependency Graph & SBOM", "SLSA Build Level 3"],
  },
  runtime: {
    idx: 3,
    x: 980,
    kicker: "04 · CLOUD RUNTIME",
    intercept: "🛡️ Exposure Ranked",
    title: "Prioritize fixes by live exposure",
    body: "Connect deployed Azure & cloud workloads back to source repos with Defender for Cloud so teams remediate internet-exposed risks first.",
    chips: ["Defender for Cloud", "Code-to-Cloud Traceability", "Deployment Context", "Security Campaigns"],
  },
};

const foundryViews = {
  delivery: [
    {
      tag: "NO PORTAL DRIFT",
      title: "Unified azure.yaml",
      body: "Declare Foundry project, models, connections, toolboxes, and hosted agents right beside application code.",
    },
    {
      tag: "PR-DRIVEN CI/CD",
      title: "GitHub Actions + OIDC",
      body: "Passwordless federated identity builds, deploys a candidate version, smoke-tests, and promotes on approval.",
    },
    {
      tag: "COPILOT ACCELERATED",
      title: "Build with MCP & Skills",
      body: "Use GitHub Copilot to scaffold agents, author evaluation datasets, and iterate locally before cloud deploy.",
    },
  ],
  guardrails: [
    {
      tag: "VERSIONED CONTRACT",
      title: "eval.yaml Quality Gates",
      body: "Run groundedness, relevance, and safety evaluators against golden JSONL datasets before promoting candidates.",
    },
    {
      tag: "SECURITY BY DESIGN",
      title: "Prompt & Secret Safety",
      body: "Combine GHAS CodeQL prompt-injection queries, secret scanning, and Foundry content safety policies.",
    },
    {
      tag: "CLOSED LOOP",
      title: "Traces Back to Git",
      body: "Monitor latency, token cost, and failures in production—turn edge cases straight into new eval tests.",
    },
  ],
};

function buildHockeyStickSvg(item) {
  const width = 340;
  const height = 165;
  const padL = 38;
  const padR = 14;
  const padT = 14;
  const padB = 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxVal = Math.max(...item.points) * 1.04;
  const coords = item.points.map((value, idx) => {
    const x = padL + (idx / (item.points.length - 1)) * plotW;
    const y = padT + plotH - (value / maxVal) * plotH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const lineD = coords.map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const last = coords[coords.length - 1];
  const first = coords[0];
  const baseY = padT + plotH;
  const areaD = `${lineD} L${last[0]} ${baseY} L${first[0]} ${baseY} Z`;

  const strokeColor =
    item.accent === "green" ? "#5FED83" : item.accent === "magenta" ? "#FF59D6" : "#FF7A2F";
  const gradId = `hg-${item.id}`;
  const bandX = (padL + plotW * 0.72).toFixed(1);
  const bandW = (plotW * 0.28).toFixed(1);

  const gridLines = item.yTicks
    .map((label, idx) => {
      const y = padT + (idx / (item.yTicks.length - 1)) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
        <text x="${padL - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#96A199" font-size="9.5" font-family="Mona Sans Mono, monospace">${label}</text>
      `;
    })
    .join("");

  const xLabels = ["'23", "'24", "'25", "'26"]
    .map((year, idx) => {
      const x = padL + (idx / 3.4) * plotW;
      return `<text x="${x.toFixed(1)}" y="${height - 6}" fill="#96A199" font-size="9.5" font-family="Mona Sans Mono, monospace">${year}</text>`;
    })
    .join("");

  return `
    <svg class="hockey-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${item.value} ${item.label} from 2023 to 2026">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.44"/>
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <g class="inflection-band">
        <rect x="${bandX}" y="${padT}" width="${bandW}" height="${plotH}" rx="4" fill="${strokeColor}" fill-opacity="0.1"/>
        <line x1="${bandX}" y1="${padT}" x2="${bandX}" y2="${baseY}" stroke="${strokeColor}" stroke-opacity="0.5" stroke-dasharray="3 3"/>
        <text x="${(Number(bandX) + 4).toFixed(1)}" y="${padT + 10}" fill="${strokeColor}" font-size="8.5" font-weight="800" font-family="Mona Sans Mono, monospace">Jun '26 surge</text>
      </g>
      ${gridLines}
      ${xLabels}
      <path class="hockey-area" d="${areaD}" fill="url(#${gradId})"/>
      <path class="hockey-line" d="${lineD}" fill="none" stroke="${strokeColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="hockey-dot" cx="${last[0]}" cy="${last[1]}" r="5.5" fill="${strokeColor}" stroke="#000000" stroke-width="2"/>
      <circle class="hockey-spark" cx="${first[0]}" cy="${first[1]}" r="5.5" fill="#FFFFFF" stroke="${strokeColor}" stroke-width="2.5"/>
    </svg>
  `;
}

function parseMetricMeta(raw) {
  const m = String(raw).match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!m) return null;
  const target = Number(m[2]);
  const decimals = m[2].includes(".") ? m[2].split(".")[1].length : 0;
  return { prefix: m[1], target, suffix: m[3], decimals };
}

function hydrateWrapped() {
  const hockeyGrid = document.getElementById("hockeyGrid");
  if (hockeyGrid) {
    hockeyGrid.innerHTML = wrappedData.github2026.hockeySticks
      .map(
        (item, idx) => `
        <article class="hockey-card accent-${item.accent} stagger-in" style="--stagger: ${idx};">
          <div>
            <div class="hockey-stat" data-count-target="${item.target}" data-count-suffix="${item.suffix}" data-count-decimals="${item.decimals}">${item.value}</div>
            <div class="hockey-label">${item.label}</div>
          </div>
          ${buildHockeyStickSvg(item)}
          <div class="hockey-sub">${item.peakNote}</div>
        </article>
      `,
      )
      .join("");
  }

  const annualStrip = document.getElementById("annualStrip");
  if (annualStrip) {
    annualStrip.innerHTML = wrappedData.github2026.annualStrip
      .map((item) => `<div class="annual-pill"><strong>${item.stat}</strong><span>${item.label}</span></div>`)
      .join("");
  }

  const inflectionCards = document.getElementById("inflectionCards");
  if (inflectionCards) {
    inflectionCards.innerHTML = wrappedData.github2026.inflectionCards
      .map((item, idx) => {
        const meta = parseMetricMeta(item.value);
        const countAttrs = meta
          ? `data-count-target="${meta.target}" data-count-prefix="${meta.prefix}" data-count-suffix="${meta.suffix}" data-count-decimals="${meta.decimals}"`
          : "";
        let microVisual = "";
        if (item.badge === "Agentic PRs") {
          microVisual = `
            <div class="jump-meter" aria-hidden="true">
              <div class="jump-labels"><span>Mar '26: 17%</span><strong>Sep '26: 40%+</strong></div>
              <div class="jump-track"><span class="jump-base"></span><span class="jump-surge"></span></div>
            </div>
          `;
        } else if (item.badge === "8× Velocity") {
          microVisual = `
            <div class="velocity-burst" aria-hidden="true">
              <span>1×</span><span class="burst-dot is-base" style="--d: 0;"></span>
              <span>vs 8×</span>
              <span class="burst-dots">${Array.from({ length: 8 }, (_, d) => `<span class="burst-dot" style="--d: ${d + 1};"></span>`).join("")}</span>
            </div>
          `;
        }
        return `
        <article class="wrapped-stat-card tone-${item.tone} stagger-in" style="--stagger: ${idx};">
          <span class="wrapped-card-kicker">${item.badge}</span>
          <div class="wrapped-stat-val" ${countAttrs}>${item.value}</div>
          <div class="wrapped-stat-label">${item.label}</div>
          <div class="wrapped-stat-detail">${item.detail}</div>
          ${microVisual}
        </article>
      `;
      })
      .join("");
  }

  const topLanguagesList = document.getElementById("topLanguagesList");
  if (topLanguagesList) {
    topLanguagesList.innerHTML = wrappedData.github2026.topLanguages
      .map(
        (lang, idx) => `
        <div class="lang-row stagger-in" style="--stagger: ${idx + 2};">
          <div class="lang-row-top">
            <span class="lang-name"><span class="lang-rank">#${lang.rank}</span>${lang.name}</span>
            <span class="lang-delta">${lang.delta}</span>
          </div>
          <div class="bar-track"><div class="bar-fill ${lang.accent}" style="--w: ${lang.share}%;"></div></div>
        </div>
      `,
      )
      .join("");
  }

  const csiCommunityGrid = document.getElementById("csiCommunityGrid");
  if (csiCommunityGrid) {
    csiCommunityGrid.innerHTML = wrappedData.csi2026.communityStats
      .map((item, idx) => {
        let microVisual = "";
        if (idx === 0) {
          microVisual = `<div class="crowd-matrix" aria-hidden="true">${Array.from({ length: 30 }, (_, d) => `<span class="crowd-dot" style="--d: ${d};"></span>`).join("")}</div>`;
        } else if (idx === 1) {
          microVisual = `<div class="event-rhythm" aria-hidden="true">${Array.from({ length: 12 }, (_, d) => `<span class="event-dot ${d === 3 || d === 7 || d === 10 ? "is-inperson" : ""}" style="--d: ${d};"></span>`).join("")}</div>`;
        } else {
          microVisual = `
            <div class="toronto-beacon" aria-hidden="true">
              <span class="beacon-rings"><span class="beacon-core"></span></span>
              <span class="beacon-label">Toronto · Live In-Person Debut</span>
            </div>
          `;
        }
        return `
        <article class="csi-hero-card tone-${item.tone} stagger-in" style="--stagger: ${idx};">
          <span class="wrapped-card-kicker">${item.tag}</span>
          <div class="csi-big-num" data-count-target="${item.target}" data-count-prefix="${item.prefix}" data-count-suffix="${item.suffix}" data-count-decimals="0">${item.value}</div>
          <div>
            <h3>${item.label}</h3>
            <p>${item.detail}</p>
            ${microVisual}
          </div>
        </article>
      `;
      })
      .join("");
  }

  const csiWinsGrid = document.getElementById("csiWinsGrid");
  if (csiWinsGrid) {
    csiWinsGrid.innerHTML = wrappedData.csi2026.platformWins
      .map((win, idx) => {
        const isMigration = win.multiplier.includes("30");
        const countAttrs = isMigration
          ? `data-count-target="30" data-count-suffix="+" data-count-decimals="0"`
          : "";
        const bottomVisual = isMigration
          ? `
          <svg class="migration-svg" viewBox="0 0 280 44" aria-hidden="true">
            <rect x="2" y="8" width="62" height="28" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
            <text x="33" y="26" text-anchor="middle" fill="#B6BFB8" font-size="10" font-weight="700" font-family="Mona Sans Mono, monospace">Legacy</text>
            <line x1="66" y1="22" x2="212" y2="22" stroke="rgba(255,142,77,0.35)" stroke-width="2" stroke-dasharray="5 5"/>
            <circle class="mig-pkt" cx="68" cy="22" r="4.5" fill="#FF8E4D"/>
            <circle class="mig-pkt p2" cx="68" cy="22" r="4.5" fill="#5FED83"/>
            <circle class="mig-pkt p3" cx="68" cy="22" r="4.5" fill="#C898FD"/>
            <rect x="214" y="8" width="64" height="28" rx="7" fill="#0A2418" stroke="#5FED83"/>
            <text x="246" y="26" text-anchor="middle" fill="#5FED83" font-size="10" font-weight="800" font-family="Mona Sans Mono, monospace">GitHub</text>
          </svg>
        `
          : `
          <div class="growth-compare" aria-hidden="true">
            <div class="growth-row">
              <span>2025</span>
              <div class="bar-track"><div class="bar-fill dim" style="--w: ${win.beforePct}%;"></div></div>
            </div>
            <div class="growth-row">
              <span>2026</span>
              <div class="bar-track"><div class="bar-fill ${win.tone}" style="--w: ${win.afterPct}%;"></div></div>
            </div>
          </div>
        `;
        return `
        <article class="win-card tone-${win.tone} stagger-in" style="--stagger: ${idx};">
          <span class="wrapped-card-kicker">${win.badge}</span>
          <div class="win-multiplier pop-in" style="--stagger: ${idx};" ${countAttrs}>${win.multiplier}</div>
          <div>
            <h3>${win.title}</h3>
            <p>${win.detail}</p>
          </div>
          ${bottomVisual}
        </article>
      `;
      })
      .join("");
  }

  const csiAuraBanner = document.getElementById("csiAuraBanner");
  if (csiAuraBanner) {
    const aura = wrappedData.csi2026.aura;
    csiAuraBanner.innerHTML = `
      <div class="aura-left">
        <span class="aura-orb" aria-hidden="true"></span>
        <div>
          <span class="wrapped-card-kicker">${aura.title}</span>
          <strong>${aura.archetype}</strong>
        </div>
      </div>
      <div class="aura-tags">
        ${aura.tags.map((tag, idx) => `<span class="aura-chip stagger-in" style="--stagger: ${idx};">${tag}</span>`).join("")}
      </div>
    `;
  }
}

function hydrateRoadmap() {
  const filterBar = document.getElementById("roadmapFilterBar");
  const nodes = document.getElementById("roadmapNodes");
  const grid = document.getElementById("roadmapGrid");
  if (!filterBar || !grid) return;

  filterBar.innerHTML = roadmapData.tracks
    .map(
      (track, idx) =>
        `<button class="chip-btn ${idx === 0 ? "is-active" : ""}" type="button" data-roadmap-track="${track}" aria-pressed="${idx === 0 ? "true" : "false"}">${track}</button>`,
    )
    .join("");

  if (nodes) {
    nodes.innerHTML = roadmapData.sessions
      .map(
        (session, idx) => `
        <div class="roadmap-node" data-track="${session.track}" style="--stagger: ${idx};">
          <span class="roadmap-node-dot"></span>
          <span class="roadmap-node-label">${session.quarter.split(" ")[0]}</span>
        </div>
      `,
      )
      .join("");
  }

  grid.innerHTML = roadmapData.sessions
    .map(
      (session, idx) => `
      <article class="card roadmap-card stagger-in" style="--stagger: ${idx};" data-track="${session.track}">
        <div>
          <div class="roadmap-top">
            <span>${session.quarter}</span>
            <span aria-hidden="true">${session.icon}</span>
          </div>
          <h3>${session.title}</h3>
          <p>${session.tldr}</p>
        </div>
        <span class="roadmap-format">${session.format}</span>
      </article>
    `,
    )
    .join("");

  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-roadmap-track]");
    if (!button) return;
    const selected = button.dataset.roadmapTrack;
    filterBar.querySelectorAll("[data-roadmap-track]").forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    grid.querySelectorAll(".roadmap-card").forEach((card) => {
      const hidden = selected !== "All" && card.dataset.track !== selected;
      card.classList.toggle("is-hidden", hidden);
    });
  });
}

function initUniverseFilter() {
  const buttons = document.querySelectorAll("[data-pillar]");
  const cards = document.querySelectorAll("#universeRadarGrid .radar-card");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const pillar = button.dataset.pillar;
      buttons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      cards.forEach((card) => {
        const pillars = (card.dataset.pillars || "").split(" ");
        const match = pillar === "all" || pillars.includes(pillar);
        card.classList.toggle("is-dimmed", !match);
        card.classList.toggle("is-highlight", pillar !== "all" && match);
      });
    });
  });
}

// ==================== SLIDE-SPECIFIC CONCEPT SIMULATIONS ====================

const svgNS = "http://www.w3.org/2000/svg";
let activeSlideIndex = 0;

// Slide 01: Typewriter command
let typewriterTimer = null;
function runCoverTypewriter() {
  clearInterval(typewriterTimer);
  const el = document.getElementById("coverCommand");
  if (!el) return;
  const full = el.dataset.fullCommand || el.textContent;
  if (prefersReducedMotion()) {
    el.textContent = full;
    return;
  }
  el.textContent = "";
  let i = 0;
  typewriterTimer = setInterval(() => {
    i += 1;
    el.textContent = full.slice(0, i);
    if (i >= full.length) clearInterval(typewriterTimer);
  }, 34);
}

// Slide 02: Build-synced SVG git graph
function syncAgendaGitGraph() {
  const agendaSlide = document.querySelector(".agenda-slide");
  const activeBranch = document.getElementById("agendaBranchActive");
  const headTag = document.getElementById("agendaHeadTag");
  if (!agendaSlide || !activeBranch || !headTag) return;

  let highestCommit = 0;
  for (let step = 1; step <= 4; step++) {
    const card = agendaSlide.querySelector(`[data-build-step="${step}"]`);
    if (card && card.classList.contains("build-visible")) {
      highestCommit = step;
    }
  }

  const totalLen = 960;
  const segmentLen = totalLen / 4;
  activeBranch.style.strokeDasharray = String(totalLen);
  activeBranch.style.strokeDashoffset = String(totalLen - highestCommit * segmentLen);

  const commitXs = [120, 360, 600, 840, 1080];
  headTag.setAttribute("transform", `translate(${commitXs[highestCommit]}, 0)`);

  for (let idx = 0; idx < 5; idx++) {
    const node = document.getElementById(`agendaNode${idx}`);
    if (!node) continue;
    node.classList.toggle("is-reached", idx <= highestCommit);
    node.classList.toggle("is-current", idx === highestCommit);
  }
}

// Slide 03: Exact getTotalLength() exponential hockey-stick draw-on
let hockeyTimers = [];
let hockeyRafs = [];
function cancelHockeyAnimations() {
  hockeyTimers.forEach((t) => clearTimeout(t));
  hockeyRafs.forEach((id) => cancelAnimationFrame(id));
  hockeyTimers = [];
  hockeyRafs = [];
}

function runHockeyStickAnimation() {
  cancelHockeyAnimations();
  const cards = Array.from(document.querySelectorAll("#hockeyGrid .hockey-card"));
  if (!cards.length) return;

  if (prefersReducedMotion()) {
    cards.forEach((card) => {
      const line = card.querySelector(".hockey-line");
      if (line) {
        line.style.strokeDasharray = "none";
        line.style.strokeDashoffset = "0";
      }
      card.querySelector(".hockey-area")?.classList.add("is-drawn");
      card.querySelector(".hockey-dot")?.classList.add("is-drawn");
      card.querySelector(".inflection-band")?.classList.add("is-lit");
      card.querySelector(".hockey-spark")?.classList.remove("is-live");
    });
    return;
  }

  cards.forEach((card, idx) => {
    const line = card.querySelector(".hockey-line");
    const area = card.querySelector(".hockey-area");
    const dot = card.querySelector(".hockey-dot");
    const spark = card.querySelector(".hockey-spark");
    const band = card.querySelector(".inflection-band");
    if (!line) return;

    const length = typeof line.getTotalLength === "function" ? line.getTotalLength() : 420;
    line.style.strokeDasharray = `${length}`;
    line.style.strokeDashoffset = `${length}`;
    area?.classList.remove("is-drawn");
    dot?.classList.remove("is-drawn");
    band?.classList.remove("is-lit");
    spark?.classList.remove("is-live");

    const delay = idx * 240;
    const duration = 1250;

    const timer = setTimeout(() => {
      spark?.classList.add("is-live");
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        // Steady cruise across '23-'25, then rapid vertical inflection into '26
        const progress =
          t < 0.62 ? t * 0.84 : 0.5208 + Math.pow((t - 0.62) / 0.38, 1.38) * 0.4792;
        const clamped = Math.min(1, progress);
        line.style.strokeDashoffset = `${length * (1 - clamped)}`;

        if (spark && typeof line.getPointAtLength === "function") {
          const pt = line.getPointAtLength(length * clamped);
          spark.setAttribute("cx", pt.x.toFixed(1));
          spark.setAttribute("cy", pt.y.toFixed(1));
        }

        if (clamped >= 0.62) {
          band?.classList.add("is-lit");
        }

        if (t < 1) {
          const rafId = requestAnimationFrame(tick);
          hockeyRafs.push(rafId);
        } else {
          line.style.strokeDashoffset = "0";
          spark?.classList.remove("is-live");
          area?.classList.add("is-drawn");
          dot?.classList.add("is-drawn");
        }
      }
      const rafId = requestAnimationFrame(tick);
      hockeyRafs.push(rafId);
    }, delay);

    hockeyTimers.push(timer);
  });
}

// Slide 08: Infrastructure Per-Ref Lock (180x) vs Legacy Single Lock packet simulation
let infraMode = "per-ref";
let infraPackets = [];
function initInfraSimulation() {
  const card = document.getElementById("infraDiagramCard");
  const layer = document.getElementById("infraPacketsLayer");
  const label = document.getElementById("infraModeLabel");
  const rateText = document.getElementById("infraRateText");
  const rateSub = document.getElementById("infraRateSub");
  const buttons = document.querySelectorAll("[data-infra-mode]");
  if (!card || !layer) return;

  const colors = ["#5FED83", "#C898FD", "#9EECFF"];
  infraPackets = Array.from({ length: 12 }, (_, idx) => {
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("r", "4.5");
    circle.setAttribute("fill", colors[idx % 3]);
    circle.setAttribute("stroke", "#000000");
    circle.setAttribute("stroke-width", "1.4");
    layer.appendChild(circle);
    return {
      el: circle,
      lane: idx % 3,
      phase: (idx / 12) % 1,
    };
  });

  function setInfraMode(mode) {
    infraMode = mode;
    card.dataset.mode = mode;
    if (label) {
      label.textContent =
        mode === "per-ref"
          ? "Decoupled Git on Azure · Per-Ref Locking"
          : "Legacy Git Architecture · Single Repo Lock";
    }
    if (rateText) {
      rateText.textContent = mode === "per-ref" ? "7,200 writes/sec" : "~40 writes/sec";
    }
    if (rateSub) {
      rateSub.textContent = mode === "per-ref" ? "Parallel non-blocking" : "Serialized queue wait";
    }
    buttons.forEach((btn) => {
      const active = btn.dataset.infraMode === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => setInfraMode(btn.dataset.infraMode)));
  setInfraMode("per-ref");
}

function stepInfraPackets(dt) {
  if (activeSlideIndex !== 7 || prefersReducedMotion() || !infraPackets.length) return;
  const lanes = [
    document.getElementById("infraLane0"),
    document.getElementById("infraLane1"),
    document.getElementById("infraLane2"),
  ];
  if (!lanes[1] || typeof lanes[1].getTotalLength !== "function") return;

  const perRefColors = ["#5FED83", "#C898FD", "#9EECFF"];
  infraPackets.forEach((pkt, idx) => {
    if (infraMode === "per-ref") {
      pkt.phase = (pkt.phase + dt * 0.00055) % 1;
      const lane = lanes[pkt.lane];
      const len = lane.getTotalLength();
      const pt = lane.getPointAtLength(len * pkt.phase);
      pkt.el.setAttribute("cx", pt.x.toFixed(1));
      pkt.el.setAttribute("cy", pt.y.toFixed(1));
      pkt.el.setAttribute("fill", perRefColors[pkt.lane]);
      pkt.el.setAttribute("opacity", "1");
    } else {
      // Legacy contention: slow crawl, bunching up before the single lock
      pkt.phase = (pkt.phase + dt * 0.00013) % 1;
      const stalledT = pkt.phase < 0.55 ? (pkt.phase / 0.55) * 0.36 : 0.36 + ((pkt.phase - 0.55) / 0.45) * 0.64;
      const len = lanes[1].getTotalLength();
      const pt = lanes[1].getPointAtLength(len * stalledT);
      const jitterY = pkt.phase < 0.55 ? ((idx % 3) - 1) * 7 : 0;
      pkt.el.setAttribute("cx", pt.x.toFixed(1));
      pkt.el.setAttribute("cy", (pt.y + jitterY).toFixed(1));
      pkt.el.setAttribute("fill", pkt.phase < 0.55 ? "#FE4C25" : "#F08A3A");
      pkt.el.setAttribute("opacity", "0.95");
    }
  });
}

// Slide 09: Copilot Fusion live token-routing simulation
let activeFusionMode = "single";
let fusionProgress = 0;
function initFusionSwitcher() {
  const buttons = document.querySelectorAll("[data-fusion]");
  const titleEl = document.getElementById("fusionModeTitle");
  const descEl = document.getElementById("fusionModeDesc");
  const pillEl = document.getElementById("fusionLivePill");
  const allNodes = ["nodeFast", "nodeReason", "nodeCritic"];
  const allWires = ["fPathTop", "fPathMid", "fEscalate", "fCritiqueDrop", "fOutTop", "fOutMid", "fOutBot"];

  function applyMode(key) {
    const mode = fusionModes[key];
    if (!mode) return;
    activeFusionMode = key;
    fusionProgress = 0;
    if (titleEl) titleEl.textContent = mode.title;
    if (descEl) descEl.textContent = mode.desc;
    if (pillEl) pillEl.textContent = mode.badge;
    allNodes.forEach((id) => document.getElementById(id)?.classList.toggle("is-live", mode.nodes.includes(id)));
    allWires.forEach((id) => document.getElementById(id)?.classList.toggle("is-live", mode.wires.includes(id)));
    buttons.forEach((btn) => {
      const active = btn.dataset.fusion === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => applyMode(btn.dataset.fusion)));
  applyMode("single");
}

function stepFusionPackets(dt) {
  if (activeSlideIndex !== 8 || prefersReducedMotion()) return;
  const mode = fusionModes[activeFusionMode];
  const traj = mode && document.getElementById(mode.trajectoryId);
  const dot1 = document.getElementById("fusionToken1");
  const dot2 = document.getElementById("fusionToken2");
  if (!traj || !dot1 || !dot2 || typeof traj.getTotalLength !== "function") return;

  fusionProgress = (fusionProgress + dt / mode.duration) % 1;
  const len = traj.getTotalLength();
  const p1 = traj.getPointAtLength(len * fusionProgress);
  const p2 = traj.getPointAtLength(len * ((fusionProgress + 0.5) % 1));

  dot1.setAttribute("cx", p1.x.toFixed(1));
  dot1.setAttribute("cy", p1.y.toFixed(1));
  dot1.setAttribute("fill", mode.color);
  dot2.setAttribute("cx", p2.x.toFixed(1));
  dot2.setAttribute("cy", p2.y.toFixed(1));
  dot2.setAttribute("fill", mode.color);
}

// Slide 10: Copilot Projects parallel agent packets & cycling status labels
let projPackets = [];
let projClock = 0;
function initProjectsAnimation() {
  const layer = document.getElementById("projPacketsLayer");
  if (!layer) return;
  const colors = ["#5FED83", "#C898FD", "#3094FF"];
  projPackets = Array.from({ length: 6 }, (_, idx) => {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("r", "4");
    c.setAttribute("fill", colors[idx % 3]);
    c.setAttribute("stroke", "#000");
    c.setAttribute("stroke-width", "1.2");
    layer.appendChild(c);
    return { el: c, lane: idx % 3, phase: (idx * 0.33) % 1 };
  });
}

function stepProjectsAnimation(dt) {
  if (activeSlideIndex !== 9 || prefersReducedMotion() || !projPackets.length) return;
  const paths = [
    document.getElementById("projPath0"),
    document.getElementById("projPath1"),
    document.getElementById("projPath2"),
  ];
  projPackets.forEach((pkt) => {
    const path = paths[pkt.lane];
    if (!path || typeof path.getTotalLength !== "function") return;
    pkt.phase = (pkt.phase + dt * 0.00042) % 1;
    const pt = path.getPointAtLength(path.getTotalLength() * pkt.phase);
    pkt.el.setAttribute("cx", pt.x.toFixed(1));
    pkt.el.setAttribute("cy", pt.y.toFixed(1));
  });

  projClock += dt;
  const states = ["Planning…", "Coding…", "Testing…", "PR Ready ✓"];
  for (let i = 0; i < 3; i++) {
    const el = document.getElementById(`projState${i}`);
    if (!el) continue;
    const step = Math.floor(((projClock + i * 1800) % 5400) / 1350);
    el.textContent = states[step];
  }
}

// Slide 12: ARTEX live breach stopwatch (< 3 hours)
let breachRaf = null;
function runBreachClock() {
  cancelAnimationFrame(breachRaf);
  const timerEl = document.getElementById("breachTimer");
  const lineEl = document.getElementById("breachProgressLine");
  const nodes = Array.from(document.querySelectorAll(".breach-node"));
  if (!timerEl || !lineEl) return;

  const targetMinutes = 167; // 02:47 (< 3 hours)
  const totalLen = 408;

  if (prefersReducedMotion()) {
    timerEl.textContent = "02:47";
    timerEl.classList.add("is-critical");
    lineEl.style.strokeDashoffset = "0";
    nodes.forEach((n) => n.classList.add("is-hit"));
    return;
  }

  timerEl.classList.remove("is-critical");
  nodes.forEach((n) => n.classList.remove("is-hit"));
  lineEl.style.strokeDasharray = String(totalLen);
  lineEl.style.strokeDashoffset = String(totalLen);

  const duration = 2400;
  const start = performance.now();

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 2.2);
    const mins = Math.round(targetMinutes * eased);
    const hh = String(Math.floor(mins / 60)).padStart(2, "0");
    const mm = String(mins % 60).padStart(2, "0");
    timerEl.textContent = `${hh}:${mm}`;
    lineEl.style.strokeDashoffset = `${(totalLen * (1 - eased)).toFixed(1)}`;

    const thresholds = [0, 45, 105, 162];
    nodes.forEach((node, idx) => {
      if (mins >= thresholds[idx]) node.classList.add("is-hit");
    });

    if (t < 1) {
      breachRaf = requestAnimationFrame(tick);
    } else {
      timerEl.textContent = "02:47";
      timerEl.classList.add("is-critical");
      nodes.forEach((n) => n.classList.add("is-hit"));
    }
  }
  breachRaf = requestAnimationFrame(tick);
}

// Slide 13: AppSecDevOps shift-left defense rail + Play SDLC loop
let appsecLoopTimer = null;
let selectAppsecStageFn = null;

function stopAppsecLoop() {
  if (appsecLoopTimer) {
    clearInterval(appsecLoopTimer);
    appsecLoopTimer = null;
  }
  const btn = document.getElementById("playAppsecLoop");
  if (btn) btn.textContent = "▶ Play SDLC loop";
}

function initAppSecSwitcher() {
  const buttons = document.querySelectorAll("[data-appsec]");
  const kicker = document.getElementById("appsecKicker");
  const title = document.getElementById("appsecTitle");
  const body = document.getElementById("appsecBody");
  const chips = document.getElementById("appsecChips");
  const intercept = document.getElementById("appsecIntercept");
  const shieldDot = document.getElementById("appsecShieldDot");
  const railFill = document.getElementById("appsecRailFill");
  const spotlight = document.getElementById("appsecSpotlight");
  const playBtn = document.getElementById("playAppsecLoop");

  function selectStage(key, { animateSwap = true } = {}) {
    const data = appsecStages[key];
    if (!data) return;
    if (kicker) kicker.textContent = data.kicker;
    if (title) title.textContent = data.title;
    if (body) body.textContent = data.body;
    if (intercept) intercept.textContent = data.intercept;
    if (chips) {
      chips.innerHTML = data.chips
        .map((label, idx) => `<span class="appsec-chip stagger-in" style="--stagger: ${idx};">${label}</span>`)
        .join("");
    }
    if (shieldDot) {
      shieldDot.setAttribute("transform", `translate(${data.x}, 22)`);
    }
    if (railFill) {
      const len = 840;
      const offset = len - (data.idx / 3) * len;
      railFill.style.strokeDashoffset = String(offset);
    }
    if (animateSwap && spotlight && !prefersReducedMotion()) {
      spotlight.classList.remove("is-switching");
      void spotlight.offsetWidth;
      spotlight.classList.add("is-switching");
    }
    buttons.forEach((btn) => {
      const active = btn.dataset.appsec === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  selectAppsecStageFn = selectStage;

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      stopAppsecLoop();
      selectStage(btn.dataset.appsec);
    }),
  );

  playBtn?.addEventListener("click", () => {
    if (appsecLoopTimer) {
      stopAppsecLoop();
      return;
    }
    const order = ["local", "pr", "supply", "runtime"];
    let cursor = 0;
    selectStage(order[0]);
    playBtn.textContent = "■ Stop loop";
    appsecLoopTimer = setInterval(() => {
      cursor += 1;
      if (cursor >= order.length) {
        stopAppsecLoop();
        return;
      }
      selectStage(order[cursor]);
    }, 1650);
  });

  selectStage("local", { animateSwap: false });
}

// Slide 14: Foundry closed-loop packet animation + tab switcher
let foundryPhase = 0;
function initFoundrySwitcher() {
  const buttons = document.querySelectorAll("[data-foundry]");
  const container = document.getElementById("foundryCards");

  function renderView(key) {
    const items = foundryViews[key];
    if (!items || !container) return;
    container.innerHTML = items
      .map(
        (item, idx) => `
        <article class="card foundry-mini-card stagger-in" style="--stagger: ${idx};">
          <span class="wrapped-card-kicker">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `,
      )
      .join("");
    buttons.forEach((btn) => {
      const active = btn.dataset.foundry === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => renderView(btn.dataset.foundry)));
  renderView("delivery");
}

function stepFoundryPackets(dt) {
  if (activeSlideIndex !== 13 || prefersReducedMotion()) return;
  const fwd = document.getElementById("foundryForward");
  const back = document.getElementById("foundryFeedback");
  const fwdDot = document.getElementById("foundryFwdDot");
  const backDot = document.getElementById("foundryBackDot");
  if (!fwd || !back || !fwdDot || !backDot || typeof fwd.getTotalLength !== "function") return;

  foundryPhase = (foundryPhase + dt * 0.00028) % 1;
  const fp = fwd.getPointAtLength(fwd.getTotalLength() * foundryPhase);
  const bp = back.getPointAtLength(back.getTotalLength() * ((foundryPhase + 0.35) % 1));
  fwdDot.setAttribute("cx", fp.x.toFixed(1));
  fwdDot.setAttribute("cy", fp.y.toFixed(1));
  backDot.setAttribute("cx", bp.x.toFixed(1));
  backDot.setAttribute("cy", bp.y.toFixed(1));
}

function initLightbox() {
  const dialog = document.getElementById("lightboxDialog");
  const image = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  const closeButton = document.getElementById("closeLightbox");
  if (!dialog || !image) return;

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-zoom-src]");
    if (!trigger) return;
    image.src = trigger.dataset.zoomSrc;
    image.alt = trigger.dataset.zoomAlt || "Zoomed visual preview";
    if (caption) caption.textContent = trigger.dataset.zoomAlt || "Visual preview";
    dialog.showModal();
  });

  closeButton?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function animateCountersOnSlide(slide) {
  if (!slide || prefersReducedMotion()) return;
  slide.querySelectorAll("[data-count-target]").forEach((el) => {
    const target = Number(el.dataset.countTarget);
    const prefix = el.dataset.countPrefix || "";
    const suffix = el.dataset.countSuffix || "";
    const decimals = Number(el.dataset.countDecimals || 0);
    if (!Number.isFinite(target) || target <= 1) return;

    const duration = 820;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString("en-US");
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// Upgraded multi-layer snowfall + festive bokeh sparkles (Slides 01 & 16)
function initSnowfallAndLoop() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let width = 0;
  let height = 0;
  const flakes = Array.from({ length: 56 }, (_, idx) => {
    const depth = (idx % 3) + 1;
    return {
      x: ((idx * 73) % 100) / 100,
      y: ((idx * 41) % 100) / 100,
      r: 0.9 + depth * 0.85,
      speed: 0.00025 + depth * 0.00024,
      swayPhase: idx * 0.7,
      swayAmp: 0.00018 * depth,
      alpha: 0.2 + depth * 0.17,
    };
  });

  const sparkleColors = ["#5FED83", "#C898FD", "#9EECFF", "#FFD77A"];
  const sparkles = Array.from({ length: 14 }, (_, idx) => ({
    x: ((idx * 83 + 11) % 94 + 3) / 100,
    y: ((idx * 37 + 7) % 86 + 7) / 100,
    phase: idx * 1.1,
    color: sparkleColors[idx % sparkleColors.length],
  }));

  function resize() {
    if (!canvas) return;
    width = canvas.clientWidth || 1280;
    height = canvas.clientHeight || 720;
    canvas.width = width;
    canvas.height = height;
  }

  resize();
  window.addEventListener("resize", resize);

  let lastTime = performance.now();
  function frame(now) {
    const dt = Math.min(60, now - lastTime);
    lastTime = now;

    if (canvas && ctx && !prefersReducedMotion() && canvas.classList.contains("is-festive")) {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed * (dt / 16);
        f.swayPhase += 0.014 * (dt / 16);
        f.x += Math.sin(f.swayPhase) * f.swayAmp;
        if (f.y > 1.03) f.y = -0.03;
        if (f.x > 1.03) f.x = -0.03;
        if (f.x < -0.03) f.x = 1.03;
        ctx.beginPath();
        ctx.arc(f.x * width, f.y * height, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 248, 255, ${f.alpha})`;
        ctx.fill();
      }
      for (const s of sparkles) {
        s.phase += 0.025 * (dt / 16);
        const a = 0.15 + Math.max(0, Math.sin(s.phase)) * 0.45;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, 2.2, 0, Math.PI * 2);
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Tick active slide SVG simulations cleanly in one unified RAF loop
    stepInfraPackets(dt);
    stepFusionPackets(dt);
    stepProjectsAnimation(dt);
    stepFoundryPackets(dt);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function initSpeakerNotesAndLifecycle(deck) {
  const drawer = document.getElementById("notesDrawer");
  const toggleBtn = document.getElementById("notesButton");
  const closeBtn = document.getElementById("closeNotes");
  const titleEl = document.getElementById("notesSlideTitle");
  const bodyEl = document.getElementById("notesBody");
  const snowCanvas = document.getElementById("snowCanvas");
  let lastAnimatedSlide = -1;

  function syncActiveSlide() {
    const activeIndex = deck.slides.findIndex((slide) => slide.classList.contains("active"));
    const index = activeIndex >= 0 ? activeIndex : deck.currentSlide;
    const activeSlide = deck.slides[index];
    activeSlideIndex = index;

    if (titleEl && activeSlide) {
      titleEl.textContent = `${String(index + 1).padStart(2, "0")} · ${activeSlide.dataset.title || ""}`;
    }
    if (bodyEl) {
      const items = speakerNotes[index] || ["No notes for this slide."];
      bodyEl.innerHTML = `<ul>${items.map((line) => `<li>${line}</li>`).join("")}</ul>`;
    }
    if (snowCanvas) {
      snowCanvas.classList.toggle("is-festive", index === 0 || index === deck.slides.length - 1);
    }

    if (index === 1) {
      syncAgendaGitGraph();
    }

    if (index !== lastAnimatedSlide) {
      lastAnimatedSlide = index;
      stopAppsecLoop();
      animateCountersOnSlide(activeSlide);
      if (index === 0) runCoverTypewriter();
      if (index === 2) runHockeyStickAnimation();
      if (index === 11) runBreachClock();
    }
  }

  function setDrawerOpen(open) {
    if (!drawer || !toggleBtn) return;
    drawer.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggleBtn?.addEventListener("click", () => setDrawerOpen(drawer?.hidden));
  closeBtn?.addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("replayHockey")?.addEventListener("click", () => {
    runHockeyStickAnimation();
    animateCountersOnSlide(deck.slides[2]);
  });
  document.getElementById("replayBreach")?.addEventListener("click", () => runBreachClock());

  document.addEventListener("keydown", (event) => {
    const interactive =
      event.target instanceof Element
        ? event.target.closest("button, a, input, textarea, select")
        : null;
    if (event.key.toLowerCase() === "n" && !interactive && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      setDrawerOpen(drawer?.hidden);
    } else if (event.key === "Escape" && drawer && !drawer.hidden) {
      setDrawerOpen(false);
    }
  });

  const slideObserver = new MutationObserver(() => syncActiveSlide());
  deck.slides.forEach((slide) =>
    slideObserver.observe(slide, { attributes: true, attributeFilter: ["class"] }),
  );

  // Observe build-step reveals on Slide 02 so HEAD & branch advance commit-by-commit
  const agendaSlide = document.querySelector(".agenda-slide");
  if (agendaSlide) {
    const buildObserver = new MutationObserver(() => syncAgendaGitGraph());
    agendaSlide.querySelectorAll("[data-build-step]").forEach((el) =>
      buildObserver.observe(el, { attributes: true, attributeFilter: ["class"] }),
    );
  }

  syncActiveSlide();
}

hydrateWrapped();
hydrateRoadmap();
initUniverseFilter();
initInfraSimulation();
initFusionSwitcher();
initProjectsAnimation();
initAppSecSwitcher();
initFoundrySwitcher();
initLightbox();
initSnowfallAndLoop();

const deck = initDeck({
  onReset: () => {
    stopAppsecLoop();
    document.querySelector('[data-pillar="all"]')?.click();
    document.querySelector('[data-infra-mode="per-ref"]')?.click();
    document.querySelector('[data-fusion="single"]')?.click();
    selectAppsecStageFn?.("local", { animateSwap: false });
    document.querySelector('[data-foundry="delivery"]')?.click();
    document.querySelector('[data-roadmap-track="All"]')?.click();
  },
});

initSpeakerNotesAndLifecycle(deck);
deck.showSlide(deck.currentSlide);
