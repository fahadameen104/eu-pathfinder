(() => {
  "use strict";
  const panel = document.querySelector(".vacancy-finder");
  if (!panel) return;

  // Categories describe the published duties, not candidate eligibility.
  const sectors = {
  "epf-01": [
    "construction",
    "manufacturing"
  ],
  "epf-02": [
    "agriculture"
  ],
  "epf-03": [
    "warehouse",
    "manufacturing"
  ],
  "epf-04": [
    "hospitality",
    "cleaning"
  ],
  "epf-05": [
    "hospitality",
    "cleaning"
  ],
  "epf-06": [
    "warehouse",
    "agriculture"
  ],
  "epf-07": [
    "construction",
    "cleaning",
    "warehouse",
    "agriculture"
  ],
  "epf-08": [
    "warehouse"
  ],
  "epf-09": [
    "warehouse",
    "agriculture"
  ],
  "epf-10": [
    "construction"
  ],
  "epf-11": [
    "cleaning",
    "hospitality"
  ],
  "epf-12": [
    "food",
    "warehouse"
  ],
  "epf-13": [
    "construction"
  ],
  "epf-14": [
    "agriculture"
  ],
  "epf-15": [
    "manufacturing"
  ],
  "epf-16": [
    "construction"
  ],
  "epf-17": [
    "construction"
  ],
  "epf-19": [
    "hospitality",
    "construction"
  ],
  "epf-20": [
    "warehouse"
  ],
  "epf-21": [
    "food",
    "warehouse"
  ],
  "epf-22": [
    "food",
    "warehouse"
  ],
  "epf-23": [
    "driving"
  ],
  "epf-24": [
    "food"
  ],
  "epf-25": [
    "food",
    "agriculture"
  ],
  "epf-26": [
    "agriculture"
  ],
  "epf-27": [
    "cleaning"
  ],
  "epf-28": [
    "construction"
  ],
  "epf-29": [
    "driving"
  ],
  "epf-30": [
    "care",
    "cleaning"
  ],
  "epf-31": [
    "cleaning"
  ],
  "epf-32": [
    "construction"
  ],
  "epf-33": [
    "driving"
  ],
  "epf-34": [
    "warehouse"
  ]
};
  const labels = {"agriculture":"Agriculture and outdoor work","construction":"Construction and trades","care":"Care and household work","cleaning":"Cleaning","driving":"Driving and delivery","food":"Food processing","hospitality":"Hospitality and hotels","warehouse":"Warehouse and logistics","manufacturing":"Manufacturing and textiles"};
  const languages = {"epf-03":["French"],"epf-23":["English"],"epf-30":["English","Romanian"]};
  const form = panel.querySelector("form");
  const sector = form.elements.namedItem("sector");
  const country = form.elements.namedItem("country");
  const language = form.elements.namedItem("language");
  const results = panel.querySelector("[data-job-finder-results]");
  const heading = panel.querySelector("[data-job-finder-heading]");
  const summary = panel.querySelector("[data-job-finder-summary]");
  const list = panel.querySelector("[data-job-finder-list]");
  const cards = [];

  for (const slot of document.querySelectorAll("[data-shortlist-country]")) {
    const card = slot.closest(".vacancy-catalogue-card");
    const id = card?.id;
    const name = card?.querySelector("h3")?.textContent.trim();
    if (!name || !Object.hasOwn(sectors, id)) continue;
    cards.push({id, name, country: slot.dataset.shortlistCountry, slot,
      sectors: sectors[id], languages: languages[id] || []});
  }
  if (!cards.length) return;

  const option = (select, value, name) => {
    const el = document.createElement("option");
    el.value = value;
    el.textContent = name;
    select.append(el);
  };
  for (const [value, name] of Object.entries(labels)) option(sector, value, name);
  for (const value of [...new Set(cards.map(card => card.country))].sort()) option(country, value, value);
  for (const value of [...new Set(cards.flatMap(card => card.languages))].sort()) option(language, value, value);

  const savedControls = new Map();
  function syncSaved() {
    for (const {source, mirror} of savedControls.values()) {
      const saved = source.getAttribute("aria-pressed") === "true";
      if (mirror.getAttribute("aria-pressed") !== String(saved)) mirror.setAttribute("aria-pressed", String(saved));
      mirror.classList.toggle("shortlist-selected", saved);
      const text = saved ? "Saved to shortlist" : "Save to shortlist";
      if (mirror.textContent !== text) mirror.textContent = text;
    }
  }
  function showResults(moveFocus = true) {
    const sectorValue = sector.value;
    const countryValue = country.value;
    const languageValue = language.value;
    const matches = cards.filter(card =>
      (!sectorValue || card.sectors.includes(sectorValue)) &&
      (!countryValue || card.country === countryValue) &&
      (!languageValue || !card.languages.length || card.languages.includes(languageValue)));
    if (languageValue) matches.sort((a,b) => Number(b.languages.includes(languageValue)) - Number(a.languages.includes(languageValue)));
    savedControls.clear();
    list.replaceChildren();
    for (const card of matches) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + card.id;
      link.textContent = card.name + " · " + card.country + " · " + card.id.toUpperCase();
      const reason = document.createElement("p");
      const work = sectorValue ? labels[sectorValue] : card.sectors.map(value => labels[value]).join(" / ");
      const lang = card.languages.length ? "Listing names: " + card.languages.join(" or ") + "." :
        "Language not stated. Check with our team.";
      reason.textContent = work + ". " + lang;
      row.append(link, reason);
      const source = card.slot.querySelector('button[aria-pressed]');
      if (source) {
        const controls = document.createElement("div");
        controls.className = "shortlist-controls";
        const mirror = document.createElement("button");
        mirror.type = "button";
        mirror.setAttribute("aria-label", "Save to shortlist: " + card.name + ", " + card.country);
        mirror.addEventListener("click", () => {
          source.click();
          syncSaved();
          const notice = document.querySelector("[data-shortlist-status]")?.textContent;
          if (notice) summary.textContent = matches.length + " matching listings. " + notice;
        });
        controls.append(mirror);
        row.append(controls);
        savedControls.set(card.id, {source, mirror});
      }
      list.append(row);
    }
    syncSaved();
    results.hidden = false;
    summary.textContent = matches.length
      ? matches.length + (matches.length === 1 ? " matching listing." : " matching listings.") +
        (languageValue ? " Listings that name your language appear first, followed by listings that do not state a language." : "")
      : "No listings match those choices. Try a different destination or type of work.";
    if (moveFocus) heading.focus();
  }

  form.addEventListener("submit", event => {event.preventDefault(); showResults();});
  form.addEventListener("reset", () => {
    savedControls.clear();
    list.replaceChildren();
    results.hidden = true;
  });
  const shortlist = document.querySelector(".vacancy-catalogue");
  if (shortlist) new MutationObserver(syncSaved).observe(shortlist, {subtree:true, attributes:true, attributeFilter:["aria-pressed"]});
  panel.hidden = false;
  const query = new URLSearchParams(typeof location === "undefined" ? "" : location.search);
  const sectorFromLink = query.get("sector");
  const countryFromLink = query.get("destination");
  const validSector = Object.hasOwn(labels, sectorFromLink);
  const validCountry = cards.some(card => card.country === countryFromLink);
  if (validSector) sector.value = sectorFromLink;
  if (validCountry) country.value = countryFromLink;
  if (validSector || validCountry) showResults(false);
  if (typeof location !== "undefined" && location.hash === "#job-finder") {
    requestAnimationFrame(() => panel.scrollIntoView());
  }
})();
