(() => {
  "use strict";

  const catalogue = document.querySelector(".vacancy-catalogue");
  if (!catalogue) return;

  const disclosures = new Map();

  for (const card of catalogue.querySelectorAll(".vacancy-catalogue-card")) {
    const copy = card.querySelector(".vacancy-catalogue-copy");
    const title = copy?.querySelector(":scope > h3");
    const summaryText = title?.textContent.trim();
    const description = title?.nextElementSibling;
    if (!summaryText || description?.tagName !== "P" ||
        copy.querySelector(":scope > .vacancy-role-details")) continue;

    const details = document.createElement("details");
    details.className = "vacancy-role-details";
    const summary = document.createElement("summary");
    summary.textContent = "Role details";
    summary.setAttribute("aria-label", "Role details: " + summaryText);
    const panel = document.createElement("div");
    panel.className = "vacancy-role-panel";

    // Move existing text, never re-create data or enclose the enquiry links.
    const paragraphs = [];
    for (let sibling = description; sibling?.tagName === "P"; sibling = sibling.nextElementSibling) {
      paragraphs.push(sibling);
    }
    details.append(summary, panel);
    description.before(details);
    panel.append(...paragraphs);
    card.classList.add("vacancy-card-enhanced");
    if (card.id) disclosures.set(card.id, details);
  }

  const openLinkedRole = () => {
    let id;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    const details = disclosures.get(id);
    if (details) details.open = true;
  };

  openLinkedRole();
  window.addEventListener("hashchange", openLinkedRole);
})();
