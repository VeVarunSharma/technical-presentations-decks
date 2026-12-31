import appsIcon from "@primer/octicons/build/svg/apps-16.svg?raw";
import arrowRightIcon from "@primer/octicons/build/svg/arrow-right-16.svg?raw";
import beakerIcon from "@primer/octicons/build/svg/beaker-16.svg?raw";
import bookIcon from "@primer/octicons/build/svg/book-16.svg?raw";
import checkCircleIcon from "@primer/octicons/build/svg/check-circle-16.svg?raw";
import clockIcon from "@primer/octicons/build/svg/clock-16.svg?raw";
import cpuIcon from "@primer/octicons/build/svg/cpu-16.svg?raw";
import filterRemoveIcon from "@primer/octicons/build/svg/filter-remove-16.svg?raw";
import gitBranchCheckIcon from "@primer/octicons/build/svg/git-branch-check-16.svg?raw";
import lawIcon from "@primer/octicons/build/svg/law-16.svg?raw";
import lightBulbIcon from "@primer/octicons/build/svg/light-bulb-16.svg?raw";
import markGithubIcon from "@primer/octicons/build/svg/mark-github-24.svg?raw";
import moonIcon from "@primer/octicons/build/svg/moon-16.svg?raw";
import northStarIcon from "@primer/octicons/build/svg/north-star-16.svg?raw";
import peopleIcon from "@primer/octicons/build/svg/people-16.svg?raw";
import playIcon from "@primer/octicons/build/svg/play-16.svg?raw";
import repoIcon from "@primer/octicons/build/svg/repo-16.svg?raw";
import rocketIcon from "@primer/octicons/build/svg/rocket-16.svg?raw";
import rowsIcon from "@primer/octicons/build/svg/rows-16.svg?raw";
import searchIcon from "@primer/octicons/build/svg/search-16.svg?raw";
import shieldLockIcon from "@primer/octicons/build/svg/shield-lock-16.svg?raw";
import sunIcon from "@primer/octicons/build/svg/sun-16.svg?raw";
import tagIcon from "@primer/octicons/build/svg/tag-16.svg?raw";
import trophyIcon from "@primer/octicons/build/svg/trophy-16.svg?raw";
import videoIcon from "@primer/octicons/build/svg/video-16.svg?raw";
import workflowIcon from "@primer/octicons/build/svg/workflow-16.svg?raw";
import xIcon from "@primer/octicons/build/svg/x-16.svg?raw";
import csiHolidayBanner from "./assets/csi-holiday-tile.jpg";
import foundryBanner from "../../decks/foundry-as-code/assets/microsoft-foundry-lockup.png";
import ghasSecurityBanner from "./assets/ghas-security-tile.jpg";
import ghcpDevDaysBanner from "./assets/ghcp-dev-days-canada.jpg";
import githubUniverseBanner from "./assets/github-universe-26.png";
import msGhBuildDaysBanner from "./assets/ms-gh-build-days.jpg";
import "./home.css";

const manifestModules = import.meta.glob("../../decks/*/deck.json", {
  eager: true,
  import: "default",
});

const deckBanners = {
  "gh-aw": {
    src: msGhBuildDaysBanner,
    fit: "cover",
    bg: "#090d16",
  },
  "ignite-2026-github-updates": {
    src: githubUniverseBanner,
    fit: "contain",
    bg: "#e4ebe6",
  },
  "csi-build-days-2026": {
    src: csiHolidayBanner,
    fit: "cover",
    bg: "#070b14",
  },
  "copilot-governance": {
    src: ghcpDevDaysBanner,
    fit: "cover",
    bg: "#141414",
  },
  "ghas-ai-sdlc": {
    src: ghasSecurityBanner,
    fit: "contain",
    bg: "#f5f5f5",
  },
  "foundry-as-code": {
    src: foundryBanner,
    fit: "contain",
    bg: "#020318",
  },
};

const themeLabels = {
  default: "GitHub Platform",
  copilot: "GitHub Copilot",
  security: "GitHub Advanced Security",
  neutral: "AI Platform",
};

const categoryCatalog = [
  {
    id: "all",
    label: "All briefings",
    description: "Complete presentation catalog",
    icon: "apps",
    tone: "default",
  },
  {
    id: "build-days",
    label: "Build Days",
    description: "Keynotes, roadmaps & builder recaps",
    icon: "rocket",
    tone: "attention",
  },
  {
    id: "csi-build-days",
    label: "CSI Build Days",
    description: "Constellation Software wins & 2027 lineup",
    icon: "trophy",
    tone: "sponsors",
  },
  {
    id: "agentic-workflows",
    label: "Agentic Workflows",
    description: "Declarative Markdown agents & safe outputs",
    icon: "workflow",
    tone: "success",
  },
  {
    id: "ci-cd",
    label: "CI/CD",
    description: "Actions pipelines, lockfiles & eval gates",
    icon: "git-branch-check",
    tone: "severe",
  },
  {
    id: "factory-engineering",
    label: "Factory Engineering",
    description: "Autonomous loops, Foundry & scale",
    icon: "cpu",
    tone: "done",
  },
  {
    id: "governance",
    label: "Governance",
    description: "Managed settings, MCP & org policy",
    icon: "law",
    tone: "done",
  },
  {
    id: "security",
    label: "Security & AppSec",
    description: "GHAS, AI scanning & threat defense",
    icon: "shield-lock",
    tone: "accent",
  },
];

const categoryById = new Map(categoryCatalog.map((entry) => [entry.id, entry]));

const iconSources = {
  apps: appsIcon,
  "arrow-right": arrowRightIcon,
  beaker: beakerIcon,
  book: bookIcon,
  "check-circle": checkCircleIcon,
  clock: clockIcon,
  cpu: cpuIcon,
  "filter-remove": filterRemoveIcon,
  "git-branch-check": gitBranchCheckIcon,
  law: lawIcon,
  "light-bulb": lightBulbIcon,
  "mark-github": markGithubIcon,
  moon: moonIcon,
  "north-star": northStarIcon,
  people: peopleIcon,
  play: playIcon,
  repo: repoIcon,
  rocket: rocketIcon,
  rows: rowsIcon,
  search: searchIcon,
  "shield-lock": shieldLockIcon,
  sun: sunIcon,
  tag: tagIcon,
  trophy: trophyIcon,
  video: videoIcon,
  workflow: workflowIcon,
  x: xIcon,
};

const validSortModes = new Set([
  "featured",
  "duration-asc",
  "duration-desc",
  "title-asc",
]);
const validViewModes = new Set(["grid", "list"]);
const colorModeOrder = ["auto", "light", "dark"];
const colorModeMeta = {
  auto: { label: "Auto", icon: "sun", aria: "Color mode: Auto" },
  light: { label: "Light", icon: "sun", aria: "Color mode: Light" },
  dark: { label: "Dark", icon: "moon", aria: "Color mode: Dark" },
};

function getRequiredElement(selector) {
  const element = document.querySelector(selector);
  if (!element) {
    throw new Error(`Homepage is missing required element: ${selector}`);
  }
  return element;
}

function getIcon(name) {
  return iconSources[name] || iconSources.tag;
}

function iconMarkup(name, size = 16) {
  return getIcon(name)
    .replace(
      "<svg ",
      `<svg class="octicon octicon-${name}" aria-hidden="true" focusable="false" `,
    )
    .replace(/width="\d+"/, `width="${size}"`)
    .replace(/height="\d+"/, `height="${size}"`);
}

function renderStaticIcons() {
  document.querySelectorAll("[data-octicon]").forEach((element) => {
    const size = Number.parseInt(element.dataset.octiconSize || "16", 10);
    element.innerHTML = iconMarkup(element.dataset.octicon, size);
  });
}

function createIcon(name, size = 16) {
  const wrapper = document.createElement("span");
  wrapper.className = "icon";
  wrapper.innerHTML = iconMarkup(name, size);
  return wrapper;
}

function getThemeGroup(deck) {
  if (deck.brand === "neutral") return "neutral";
  const [group] = deck.theme.split("-");
  return themeLabels[group] ? group : "default";
}

function humanizeSlug(slug) {
  return slug
    .split("-")
    .map((part) =>
      part === "csi" ? "CSI" : part.charAt(0).toUpperCase() + part.slice(1),
    )
    .join(" ");
}

function getDeckCategories(deck) {
  if (Array.isArray(deck.categories) && deck.categories.length > 0) {
    return deck.categories;
  }
  const themeGroup = getThemeGroup(deck);
  if (themeGroup === "security") return ["security"];
  if (themeGroup === "neutral") return ["factory-engineering"];
  return ["build-days"];
}

function getCategoryMeta(categoryId) {
  return (
    categoryById.get(categoryId) || {
      id: categoryId,
      label: humanizeSlug(categoryId),
      description: `Presentations tagged ${humanizeSlug(categoryId)}`,
      icon: "tag",
      tone: "default",
    }
  );
}

function getDurationTier(minutes) {
  if (minutes <= 25) return "Quick briefing";
  if (minutes <= 45) return "Standard session";
  return "Deep dive";
}

function createBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = `deck-badge ${className}`;
  badge.textContent = text;
  return badge;
}

function createMetadataItem(iconName, text) {
  const item = document.createElement("span");
  item.className = "deck-card__meta-item";
  item.append(createIcon(iconName), document.createTextNode(text));
  return item;
}

function findMatchingTakeaway(deck, normalizedQuery) {
  const objectives = Array.isArray(deck.learningObjectives)
    ? deck.learningObjectives
    : [];
  if (objectives.length === 0) return "";
  if (!normalizedQuery) return objectives[0];

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  const matched = objectives.find((objective) => {
    const haystack = objective.toLowerCase();
    return terms.some((term) => haystack.includes(term));
  });
  return matched || objectives[0];
}

function createDeckCard(deck, activeCategory, normalizedQuery) {
  const themeGroup = getThemeGroup(deck);
  const categories = getDeckCategories(deck);
  const bannerMeta = deckBanners[deck.id] || null;
  const titleId = `deck-${deck.id}-title`;
  const descriptionId = `deck-${deck.id}-description`;
  const metadataId = `deck-${deck.id}-metadata`;

  const card = document.createElement("a");
  card.className = `deck-card deck-card--${themeGroup}`;
  card.href = `./decks/${deck.id}/`;
  card.dataset.deckId = deck.id;
  card.dataset.default = String(Boolean(deck.default));
  card.dataset.categories = categories.join(",");
  if (bannerMeta) {
    card.dataset.hasBanner = "true";
  }
  card.setAttribute("aria-labelledby", titleId);
  card.setAttribute("aria-describedby", `${descriptionId} ${metadataId}`);

  const article = document.createElement("article");
  article.className = "deck-card__shell";

  if (bannerMeta) {
    const media = document.createElement("div");
    media.className = "deck-card__media";
    media.style.setProperty("--banner-bg", bannerMeta.bg);

    const img = document.createElement("img");
    img.className = `deck-card__banner deck-card__banner--${bannerMeta.fit}`;
    img.src = bannerMeta.src;
    img.alt = "";
    img.decoding = "async";

    media.append(img);
    article.append(media);
  }

  const body = document.createElement("div");
  body.className = "deck-card__content";

  const mainColumn = document.createElement("div");
  mainColumn.className = "deck-card__main";

  const badges = document.createElement("div");
  badges.className = "deck-card__badges";
  badges.append(createBadge(themeLabels[themeGroup], "deck-badge--topic"));
  if (deck.default) {
    badges.append(createBadge("Featured", "deck-badge--featured"));
  }
  badges.append(
    createBadge(getDurationTier(deck.durationMinutes), "deck-badge--pacing"),
  );

  const title = document.createElement("h3");
  title.className = "deck-card__title";
  title.id = titleId;
  title.textContent = deck.title;

  const description = document.createElement("p");
  description.className = "deck-card__description";
  description.id = descriptionId;
  description.textContent =
    deck.description || `A technical presentation for ${deck.audience}.`;

  const tags = document.createElement("div");
  tags.className = "deck-card__tags";
  categories.forEach((categoryId) => {
    const meta = getCategoryMeta(categoryId);
    const pill = document.createElement("span");
    pill.className = "deck-tag";
    if (activeCategory === categoryId) {
      pill.classList.add("deck-tag--active");
    }
    pill.textContent = meta.label;
    tags.append(pill);
  });

  mainColumn.append(badges, title, description, tags);

  const takeawayText = findMatchingTakeaway(deck, normalizedQuery);
  if (takeawayText) {
    const takeaway = document.createElement("p");
    takeaway.className = "deck-card__takeaway";
    if (normalizedQuery) {
      takeaway.dataset.searchActive = "true";
    }
    takeaway.append(
      createIcon("light-bulb"),
      document.createTextNode(takeawayText),
    );
    mainColumn.append(takeaway);
  }

  const footer = document.createElement("div");
  footer.className = "deck-card__footer";

  const metadata = document.createElement("div");
  metadata.className = "deck-card__metadata";
  metadata.id = metadataId;
  metadata.append(
    createMetadataItem("clock", `${deck.durationMinutes} min`),
    createMetadataItem("people", deck.audience),
  );
  if (Array.isArray(deck.companions) && deck.companions.length > 0) {
    metadata.append(
      createMetadataItem(
        "beaker",
        `${deck.companions.length} companion resource${deck.companions.length === 1 ? "" : "s"}`,
      ),
    );
  }

  const action = document.createElement("span");
  action.className = "deck-card__action";
  action.append(
    createIcon("play"),
    document.createTextNode("Open presentation"),
    createIcon("arrow-right"),
  );

  footer.append(metadata, action);
  body.append(mainColumn, footer);
  article.append(body);
  card.append(article);
  return card;
}

function renderSpotlight(featuredDeck) {
  const container = getRequiredElement("#featured-spotlight");
  if (!featuredDeck) {
    container.hidden = true;
    return;
  }

  container.hidden = false;
  container.dataset.spotlightDeck = featuredDeck.id;

  const header = document.createElement("div");
  header.className = "spotlight__header";

  const badge = document.createElement("span");
  badge.className = "spotlight__pill";
  badge.append(
    createIcon("north-star"),
    document.createTextNode("Featured spotlight"),
  );

  const timing = document.createElement("span");
  timing.className = "spotlight__timing";
  timing.append(
    createIcon("clock"),
    document.createTextNode(`${featuredDeck.durationMinutes} min`),
  );
  header.append(badge, timing);

  const title = document.createElement("h2");
  title.className = "spotlight__title";
  title.textContent = featuredDeck.title;

  const summary = document.createElement("p");
  summary.className = "spotlight__summary";
  summary.textContent =
    featuredDeck.description ||
    `A technical presentation for ${featuredDeck.audience}.`;

  const actions = document.createElement("div");
  actions.className = "spotlight__actions";

  const openLink = document.createElement("a");
  openLink.className = "button button--primary button--compact";
  openLink.href = `./decks/${featuredDeck.id}/`;
  openLink.append(
    createIcon("play"),
    document.createTextNode("Open featured deck"),
  );
  actions.append(openLink);

  if (Array.isArray(featuredDeck.companions) && featuredDeck.companions.length > 0) {
    const companionsRow = document.createElement("div");
    companionsRow.className = "spotlight__companions";

    featuredDeck.companions.forEach((companion) => {
      const link = document.createElement("a");
      link.className = "spotlight__companion";
      link.href = `./decks/${featuredDeck.id}/${companion.href}`;
      link.append(
        createIcon(companion.icon || "book"),
        document.createTextNode(companion.label),
      );
      companionsRow.append(link);
    });

    actions.append(companionsRow);
  }

  container.replaceChildren(header, title, summary, actions);
}

function getAllActiveDecks() {
  return Object.values(manifestModules)
    .filter((deck) => deck.status === "active")
    .sort(
      (left, right) =>
        Number(Boolean(right.default)) - Number(Boolean(left.default)) ||
        left.title.localeCompare(right.title),
    );
}

function buildCategoryEntries(decks) {
  const counts = new Map();
  const discoveredIds = new Set();

  decks.forEach((deck) => {
    getDeckCategories(deck).forEach((categoryId) => {
      discoveredIds.add(categoryId);
      counts.set(categoryId, (counts.get(categoryId) || 0) + 1);
    });
  });

  const orderedIds = [
    "all",
    ...categoryCatalog
      .filter((entry) => entry.id !== "all" && discoveredIds.has(entry.id))
      .map((entry) => entry.id),
    ...Array.from(discoveredIds)
      .filter((id) => !categoryById.has(id))
      .sort((a, b) => a.localeCompare(b)),
  ];

  return orderedIds.map((id) => {
    const meta = getCategoryMeta(id);
    return {
      ...meta,
      count: id === "all" ? decks.length : counts.get(id) || 0,
    };
  });
}

function buildSearchCorpus(deck) {
  const themeGroup = getThemeGroup(deck);
  const categoryLabels = getDeckCategories(deck)
    .map((id) => {
      const meta = getCategoryMeta(id);
      return `${id} ${meta.label} ${meta.description}`;
    })
    .join(" ");

  return [
    deck.id,
    deck.title,
    deck.description || "",
    deck.audience || "",
    deck.brand || "",
    themeLabels[themeGroup] || "",
    getDurationTier(deck.durationMinutes),
    `${deck.durationMinutes} min`,
    categoryLabels,
    ...(deck.learningObjectives || []),
    ...(deck.companions || []).map((item) => item.label),
  ]
    .join(" ")
    .toLowerCase();
}

function sortDecks(decks, sortMode) {
  const sorted = [...decks];
  if (sortMode === "duration-asc") {
    sorted.sort(
      (left, right) =>
        left.durationMinutes - right.durationMinutes ||
        left.title.localeCompare(right.title),
    );
  } else if (sortMode === "duration-desc") {
    sorted.sort(
      (left, right) =>
        right.durationMinutes - left.durationMinutes ||
        left.title.localeCompare(right.title),
    );
  } else if (sortMode === "title-asc") {
    sorted.sort((left, right) => left.title.localeCompare(right.title));
  } else {
    sorted.sort(
      (left, right) =>
        Number(Boolean(right.default)) - Number(Boolean(left.default)) ||
        left.title.localeCompare(right.title),
    );
  }
  return sorted;
}

function readInitialState(validCategoryIds) {
  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category") || "all";
  const requestedSort = params.get("sort") || "featured";
  const requestedView = params.get("view") || "grid";
  const requestedQuery = params.get("q") || "";

  return {
    category: validCategoryIds.has(requestedCategory)
      ? requestedCategory
      : "all",
    query: requestedQuery.trim(),
    sort: validSortModes.has(requestedSort) ? requestedSort : "featured",
    view: validViewModes.has(requestedView) ? requestedView : "grid",
    colorMode: "auto",
  };
}

function syncUrlState(state) {
  const url = new URL(window.location.href);
  if (state.category !== "all") {
    url.searchParams.set("category", state.category);
  } else {
    url.searchParams.delete("category");
  }

  if (state.query) {
    url.searchParams.set("q", state.query);
  } else {
    url.searchParams.delete("q");
  }

  if (state.sort !== "featured") {
    url.searchParams.set("sort", state.sort);
  } else {
    url.searchParams.delete("sort");
  }

  if (state.view !== "grid") {
    url.searchParams.set("view", state.view);
  } else {
    url.searchParams.delete("view");
  }

  const nextSearch = url.searchParams.toString();
  const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ""}${url.hash}`;
  window.history.replaceState(null, "", nextUrl);
}

function initializeCatalog() {
  const allDecks = getAllActiveDecks();
  const corpusByDeckId = new Map(
    allDecks.map((deck) => [deck.id, buildSearchCorpus(deck)]),
  );
  const categories = buildCategoryEntries(allDecks);
  const validCategoryIds = new Set(categories.map((entry) => entry.id));
  const state = readInitialState(validCategoryIds);

  const grid = getRequiredElement("#deck-grid");
  const count = getRequiredElement("#deck-count");
  const total = getRequiredElement("[data-deck-total]");
  const categoryTotal = getRequiredElement("[data-category-total]");
  const categoryGrid = getRequiredElement("#category-grid");
  const searchInput = getRequiredElement("#deck-search");
  const searchClear = getRequiredElement("#search-clear");
  const searchShortcut = getRequiredElement("#search-shortcut");
  const sortSelect = getRequiredElement("#deck-sort");
  const resetButton = getRequiredElement("#reset-filters");
  const heroSearchTrigger = getRequiredElement("#hero-search-trigger");
  const themeToggle = getRequiredElement("#theme-toggle");
  const themeToggleIcon = getRequiredElement("#theme-toggle-icon");
  const themeToggleLabel = getRequiredElement("#theme-toggle-label");
  const viewButtons = Array.from(document.querySelectorAll("[data-view-mode]"));

  total.textContent = String(allDecks.length);
  categoryTotal.textContent = String(Math.max(0, categories.length - 1));

  const featuredDeck =
    allDecks.find((deck) => deck.default) || allDecks[0] || null;
  renderSpotlight(featuredDeck);

  searchInput.value = state.query;
  sortSelect.value = state.sort;

  function renderCategoryTiles() {
    const tiles = categories.map((entry) => {
      const isSelected = state.category === entry.id;
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `category-tile category-tile--${entry.tone}`;
      tile.dataset.category = entry.id;
      tile.setAttribute("aria-pressed", String(isSelected));

      const top = document.createElement("span");
      top.className = "category-tile__top";

      const iconWrap = document.createElement("span");
      iconWrap.className = "category-tile__icon";
      iconWrap.append(createIcon(entry.icon));

      const countPill = document.createElement("span");
      countPill.className = "category-tile__count";
      countPill.textContent = String(entry.count);

      top.append(iconWrap, countPill);

      const label = document.createElement("span");
      label.className = "category-tile__label";
      label.textContent = entry.label;

      const desc = document.createElement("span");
      desc.className = "category-tile__desc";
      desc.textContent = entry.description;

      tile.append(top, label, desc);
      tile.addEventListener("click", () => {
        state.category =
          state.category === entry.id && entry.id !== "all" ? "all" : entry.id;
        updateCatalog();
      });

      return tile;
    });

    categoryGrid.replaceChildren(...tiles);
  }

  function createEmptyState() {
    const empty = document.createElement("div");
    empty.className = "catalog__empty";

    const heading = document.createElement("h3");
    heading.className = "catalog__empty-title";
    heading.textContent = "No matching presentations";

    const detail = document.createElement("p");
    detail.className = "catalog__empty-copy";
    const activeLabel = getCategoryMeta(state.category).label;
    detail.textContent = state.query
      ? `Nothing in ${activeLabel.toLowerCase()} matched “${state.query}”. Try another keyword or reset filters.`
      : `No active presentations are currently tagged under ${activeLabel}.`;

    const action = document.createElement("button");
    action.type = "button";
    action.className = "button button--secondary button--compact";
    action.append(
      createIcon("filter-remove"),
      document.createTextNode("Show all presentations"),
    );
    action.addEventListener("click", () => {
      resetAllFilters(true);
    });

    empty.append(heading, detail, action);
    return empty;
  }

  function updateCatalog() {
    const normalizedQuery = state.query.trim().toLowerCase();
    const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);
    const isFiltered = state.category !== "all" || normalizedQuery.length > 0;

    categoryGrid.querySelectorAll(".category-tile").forEach((tile) => {
      tile.setAttribute(
        "aria-pressed",
        String(tile.dataset.category === state.category),
      );
    });

    viewButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.viewMode === state.view),
      );
    });
    grid.dataset.view = state.view;

    searchClear.hidden = normalizedQuery.length === 0;
    searchShortcut.hidden = normalizedQuery.length > 0;
    resetButton.hidden = !isFiltered && state.sort === "featured";

    if (allDecks.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "catalog__empty";
      emptyState.textContent = "No active presentations are available.";
      grid.replaceChildren(emptyState);
      grid.setAttribute("aria-busy", "false");
      count.textContent = "No active presentations";
      syncUrlState(state);
      return;
    }

    const filtered = allDecks.filter((deck) => {
      if (
        state.category !== "all" &&
        !getDeckCategories(deck).includes(state.category)
      ) {
        return false;
      }
      if (queryTerms.length > 0) {
        const corpus = corpusByDeckId.get(deck.id) || "";
        return queryTerms.every((term) => corpus.includes(term));
      }
      return true;
    });

    const ordered = sortDecks(filtered, state.sort);

    if (ordered.length === 0) {
      grid.replaceChildren(createEmptyState());
    } else {
      grid.replaceChildren(
        ...ordered.map((deck) =>
          createDeckCard(deck, state.category, normalizedQuery),
        ),
      );
    }

    grid.setAttribute("aria-busy", "false");

    if (!isFiltered) {
      count.textContent = `${allDecks.length} active presentation${allDecks.length === 1 ? "" : "s"}`;
    } else {
      const categorySuffix =
        state.category !== "all"
          ? ` in ${getCategoryMeta(state.category).label}`
          : "";
      count.textContent = `Showing ${ordered.length} of ${allDecks.length} presentation${allDecks.length === 1 ? "" : "s"}${categorySuffix}`;
    }

    syncUrlState(state);
  }

  function resetAllFilters(focusSearch = false) {
    state.category = "all";
    state.query = "";
    state.sort = "featured";
    searchInput.value = "";
    sortSelect.value = "featured";
    updateCatalog();
    if (focusSearch) {
      searchInput.focus();
    }
  }

  renderCategoryTiles();
  updateCatalog();

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    updateCatalog();
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (searchInput.value) {
        event.preventDefault();
        state.query = "";
        searchInput.value = "";
        updateCatalog();
      } else {
        searchInput.blur();
      }
    }
  });

  searchClear.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    updateCatalog();
    searchInput.focus();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = validSortModes.has(sortSelect.value)
      ? sortSelect.value
      : "featured";
    updateCatalog();
  });

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextView = button.dataset.viewMode;
      if (validViewModes.has(nextView)) {
        state.view = nextView;
        updateCatalog();
      }
    });
  });

  resetButton.addEventListener("click", () => {
    resetAllFilters(false);
  });

  heroSearchTrigger.addEventListener("click", () => {
    document
      .querySelector("#presentations")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    searchInput.focus({ preventScroll: true });
    searchInput.select();
  });

  themeToggle.addEventListener("click", () => {
    const currentIndex = colorModeOrder.indexOf(state.colorMode);
    const nextMode = colorModeOrder[(currentIndex + 1) % colorModeOrder.length];
    state.colorMode = nextMode;
    document.body.setAttribute("data-color-mode", nextMode);

    const meta = colorModeMeta[nextMode];
    themeToggleLabel.textContent = meta.label;
    themeToggleIcon.innerHTML = iconMarkup(meta.icon, 16);
    themeToggle.setAttribute("aria-label", meta.aria);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key !== "/" ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.defaultPrevented
    ) {
      return;
    }

    const active = document.activeElement;
    if (
      active &&
      (["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName) ||
        active.isContentEditable)
    ) {
      return;
    }

    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  });
}

renderStaticIcons();
initializeCatalog();
