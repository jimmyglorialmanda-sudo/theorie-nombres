/* Number Theory Publications - Main JS */

const THEMES = {
  "courbes-elliptiques": "Courbes elliptiques",
  "formes-modulaires": "Formes modulaires",
  "l-fonctions": "Fonctions L",
  "theorie-analytique": "Théorie analytique",
  "geometrie-arithmetique": "Géométrie arithmétique",
  "approximation-diophantienne": "Approximation diophantienne"
};

let articles = [];
let currentFilter = "all";
let searchQuery = "";

// Load articles
async function loadArticles() {
  try {
    const res = await fetch("data/articles.json");
    articles = await res.json();
    return articles;
  } catch (e) {
    console.error("Erreur chargement articles:", e);
    return [];
  }
}

// Render article cards
function renderCards(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">Aucun article ne correspond à votre recherche.</div>`;
    return;
  }

  container.innerHTML = list.map(a => `
    <article class="card" data-id="${a.id}">
      <h2 class="card-title">
        <a href="article.html?id=${a.id}">${a.title}</a>
      </h2>
      <div class="card-meta">
        <span class="authors">${a.authors.join(", ")}</span>
        · ${a.year}
      </div>
      <p class="card-abstract">${a.abstract}</p>
      <div class="tags">
        ${a.themes.map(t => `<span class="tag">${THEMES[t] || t}</span>`).join("")}
      </div>
    </article>
  `).join("");

  // Re-render math
  if (window.renderMathInElement) {
    renderMathInElement(container, {
      delimiters: [
        {left: "$$", right: "$$", display: true},
        {left: "$", right: "$", display: false},
        {left: "\\(", right: "\\)", display: false},
        {left: "\\[", right: "\\]", display: true}
      ],
      throwOnError: false
    });
  }
}

// Filter + search
function applyFilters() {
  let filtered = articles;

  if (currentFilter !== "all") {
    filtered = filtered.filter(a => a.themes.includes(currentFilter));
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.abstract.toLowerCase().includes(q) ||
      a.authors.some(auth => auth.toLowerCase().includes(q)) ||
      a.keywords.some(k => k.toLowerCase().includes(q))
    );
  }

  // Sort by year descending
  filtered.sort((a, b) => b.year - a.year);

  renderCards(filtered, "articles-list");
}

// Setup filters on publications page
function setupPublicationsPage() {
  const filterContainer = document.getElementById("filters");
  if (!filterContainer) return;

  // Build filter buttons
  let html = `<button class="filter-btn active" data-theme="all">Tous</button>`;
  Object.entries(THEMES).forEach(([key, label]) => {
    html += `<button class="filter-btn" data-theme="${key}">${label}</button>`;
  });
  filterContainer.innerHTML = html;

  // Filter clicks
  filterContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
      filterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      currentFilter = e.target.dataset.theme;
      applyFilters();
    }
  });

  // Search
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  applyFilters();
}

// Homepage: show latest 3
function setupHomePage() {
  const latest = [...articles].sort((a, b) => b.year - a.year).slice(0, 3);
  renderCards(latest, "latest-articles");
}

// Article detail page
function setupArticlePage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) {
    document.getElementById("article-content").innerHTML = `<p>Article non trouvé.</p>`;
    return;
  }

  const article = articles.find(a => a.id === id);
  if (!article) {
    document.getElementById("article-content").innerHTML = `<p>Article non trouvé.</p>`;
    return;
  }

  document.title = `${article.title.replace(/\$/g, "")} — Théorie des Nombres`;

  const html = `
    <div class="article-header">
      <h1>${article.title}</h1>
      <div class="article-meta">
        <span class="authors">${article.authors.join(", ")}</span>
        · ${article.date}
      </div>
      <div class="tags">
        ${article.themes.map(t => `<span class="tag">${THEMES[t] || t}</span>`).join("")}
      </div>
    </div>
    <div class="article-body">
      <p><strong>Résumé.</strong> ${article.abstract}</p>
      ${article.content}
      ${article.pdf && article.pdf !== "#" ? `<p><a class="btn pdf-link" href="${article.pdf}" target="_blank">📄 Télécharger le PDF</a></p>` : ""}
    </div>
  `;

  document.getElementById("article-content").innerHTML = html;

  if (window.renderMathInElement) {
    renderMathInElement(document.getElementById("article-content"), {
      delimiters: [
        {left: "$$", right: "$$", display: true},
        {left: "$", right: "$", display: false},
        {left: "\\(", right: "\\)", display: false},
        {left: "\\[", right: "\\]", display: true}
      ],
      throwOnError: false
    });
  }
}

// Highlight current nav
function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
}

// Init
document.addEventListener("DOMContentLoaded", async () => {
  setActiveNav();
  await loadArticles();

  const page = document.body.dataset.page;

  if (page === "home") setupHomePage();
  if (page === "publications") setupPublicationsPage();
  if (page === "article") setupArticlePage();
});
