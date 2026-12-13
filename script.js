const cites = Array.from({ length: 20 }, (_, index) => {
  const number = index + 1;
  const sectors = ["Centre", "Carrefour", "Baptistère", "Autre"];
  const sector = sectors[index % sectors.length];
  return {
    id: number,
    name: `Cité ${String(number).padStart(2, "0")}`,
    sector,
    location: sector === "Autre" ? "Éyang – secteur à préciser" : `Éyang ${sector}`,
    status: "Informations à confirmer",
    amenities: ["Eau", "Électricité", "Accès"],
    description: "Ajoutez ici une présentation fiable de cette cité : accès, types de logements, services et informations utiles.",
    image: ""
  };
});

const grid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");
const areaFilter = document.getElementById("areaFilter");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function renderCites() {
  const term = searchInput.value.trim().toLocaleLowerCase("fr");
  let results = cites.filter(cite => {
    const matchesTerm = `${cite.name} ${cite.location} ${cite.sector}`.toLocaleLowerCase("fr").includes(term);
    const matchesChip = activeFilter === "all" || cite.sector === activeFilter;
    const matchesSelect = !areaFilter.value || cite.sector === areaFilter.value;
    return matchesTerm && matchesChip && matchesSelect;
  });

  results.sort((a, b) => sortSelect.value === "za"
    ? b.name.localeCompare(a.name, "fr")
    : a.name.localeCompare(b.name, "fr"));

  grid.innerHTML = results.map(cite => `
    <article class="cite-card">
      <div class="card-image">
        ${cite.image ? `<img src="${cite.image}" alt="Photo de ${cite.name}">` : `<div class="image-placeholder" aria-label="Photo à ajouter">⌂</div>`}
        <span class="card-tag">À découvrir</span>
      </div>
      <div class="card-body">
        <h3>${cite.name}</h3>
        <p class="card-location"><span>⌖</span>${cite.location}</p>
        <div class="card-meta">${cite.amenities.map(item => `<span class="meta-pill">${item}</span>`).join("")}</div>
        <button class="details-button" data-id="${cite.id}">Voir les informations <span>→</span></button>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${results.length} cité${results.length > 1 ? "s" : ""}`;
  emptyState.hidden = results.length !== 0;
  grid.hidden = results.length === 0;
}

function showDetails(id) {
  const cite = cites.find(item => item.id === Number(id));
  if (!cite) return;
  document.getElementById("dialogContent").innerHTML = `
    <div class="dialog-image">${cite.image ? `<img src="${cite.image}" alt="Photo de ${cite.name}">` : `<div class="image-placeholder">⌂</div>`}</div>
    <div class="dialog-info">
      <span class="section-kicker">FICHE DE LA CITÉ</span>
      <h2>${cite.name}</h2>
      <p>⌖ ${cite.location}</p>
      <p>${cite.description}</p>
      <h4>Équipements / services</h4>
      <ul>${cite.amenities.map(item => `<li>${item}</li>`).join("")}</ul>
      <p><strong>Note :</strong> Les informations de cette fiche sont des exemples à remplacer et à vérifier.</p>
    </div>`;
  document.getElementById("detailsDialog").showModal();
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (button) showDetails(button.dataset.id);
});
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderCites();
  document.getElementById("cites").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderCites);
areaFilter.addEventListener("change", renderCites);
sortSelect.addEventListener("change", renderCites);
document.querySelectorAll(".chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".chip.selected")?.classList.remove("selected");
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    areaFilter.value = "";
    renderCites();
  });
});
document.getElementById("resetSearch").addEventListener("click", () => {
  searchInput.value = "";
  areaFilter.value = "";
  activeFilter = "all";
  document.querySelector(".chip.selected")?.classList.remove("selected");
  document.querySelector('[data-filter="all"]').classList.add("selected");
  renderCites();
});
document.getElementById("dialogClose").addEventListener("click", () => {
  document.getElementById("detailsDialog").close();
});
document.getElementById("detailsDialog").addEventListener("click", event => {
  if (event.target.id === "detailsDialog") event.currentTarget.close();
});
const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const nav = document.getElementById("nav");
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderCites();
