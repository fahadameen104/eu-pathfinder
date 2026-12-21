(() => {
  "use strict";

  const panel = document.querySelector(".vacancy-shortlist");
  if (!panel) return;

  const max = 8;
  const key = "epf-shortlisted-roles-v1";
  const list = panel.querySelector("[data-shortlist-list]");
  const actions = panel.querySelector("[data-shortlist-actions]");
  const status = panel.querySelector("[data-shortlist-status]");
  const fallback = panel.querySelector("[data-shortlist-fallback]");
  const urlInput = fallback.querySelector("input");
  const heading = panel.querySelector("h2");
  const roles = new Map();
  const shortcut = document.getElementById?.("shortlist-mobile");
  const shortcutCount = shortcut?.querySelector("[data-shortlist-count]");
  let panelInView = false;
  const campaignValue = new URL(window.location.href || "https://eupathfinder.agency/vacancies/").searchParams.get("campaign") || "";
  const campaign = /^EPF-[A-Z]{2}-[A-Z]{2,5}-[A-Z]{2,5}-[0-9]{4}$/.test(campaignValue) ? campaignValue : "";
  const reference = campaign ? "\n\nCampaign reference: " + campaign : "";

  // Update only existing EPF business links. No identifiers are sent unless the visitor sends the draft.
  if (reference) for (const link of document.querySelectorAll(".vacancy-contact-links a[href]")) {
    const href = new URL(link.href);
    const text = href.searchParams.get("text");
    if (href.origin !== "https://wa.me" || !["/447822037104", "/14696268272"].includes(href.pathname) ||
        !text || text.includes(reference)) continue;
    href.searchParams.set("text", text + reference);
    link.href = href.href;
  }

  function updateShortcut() {
    if (!shortcut || !shortcutCount) return;
    shortcut.hidden = !selected.length || panelInView;
    shortcutCount.textContent = selected.length + (selected.length === 1 ? " role saved" : " roles saved");
  }

  for (const slot of document.querySelectorAll("[data-shortlist-country]")) {
    const card = slot.closest(".vacancy-catalogue-card");
    const title = card?.querySelector("h3")?.textContent.trim();
    if (!/^epf-\d{2}$/.test(card?.id || "") || !title) continue;
    const id = card.id;
    const country = slot.dataset.shortlistCountry;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Save role";
    toggle.setAttribute("aria-label", "Save role: " + title + ", " + country);
    const jump = document.createElement("a");
    jump.href = "#shortlist";
    jump.textContent = "View shortlist";
    jump.hidden = true;
    jump.addEventListener("click", () => heading.focus({preventScroll: true}));
    slot.append(toggle, jump);
    roles.set(id, {title, country, toggle, jump});
    toggle.addEventListener("click", () => {
      if (selected.includes(id)) change(selected.filter(value => value !== id), "Role removed.");
      else if (selected.length < max) change([...selected, id], "Role saved.");
      else announce("Your shortlist is full. Remove a role before adding another.");
    });
  }
  if (!roles.size) return;

  const clean = values => Array.isArray(values) ? [...new Set(values.filter(id => roles.has(id)))].slice(0, max) : [];
  let selected = [];
  let storageOK = true;
  let shared = false;
  let sharedHash = null;

  const personal = () => {
    try { return clean(JSON.parse(localStorage.getItem(key) || "[]")); }
    catch { storageOK = false; return []; }
  };
  selected = personal();

  function announce(note = "") {
    const count = selected.length;
    status.textContent = [note, count ? `${count} of ${max} roles selected.` : "No roles selected.",
      shared ? "Shared shortlist. Changes here won’t replace your saved roles." :
      !storageOK ? "This browser can only keep your shortlist until you leave the page." : ""].filter(Boolean).join(" ");
  }

  function change(next, note) {
    selected = next;
    if (!shared) {
      try { localStorage.setItem(key, JSON.stringify(selected)); }
      catch { storageOK = false; }
    }
    render(note);
  }

  function render(note) {
    const active = document.activeElement;
    const removedButton = active?.closest("[data-shortlist-list]")?.contains(active);
    const oldIndex = removedButton ? Array.from(list.children).indexOf(active.closest("li")) : -1;
    fallback.hidden = true;
    actions.hidden = !selected.length;
    list.replaceChildren();
    for (const [id, role] of roles) {
      const saved = selected.includes(id);
      role.toggle.setAttribute("aria-pressed", String(saved));
      role.toggle.classList.toggle("shortlist-selected", saved);
      role.jump.hidden = !saved;
    }
    const lines = [];
    for (const id of selected) {
      const {title, country} = roles.get(id);
      const line = id.toUpperCase() + " · " + title + " · " + country;
      lines.push(line);
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + id;
      link.textContent = line;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + title + " from shortlist");
      remove.addEventListener("click", () => change(selected.filter(value => value !== id), "Role removed."));
      item.append(link, remove);
      list.append(item);
    }
    const draft = "Hello EU PathFinder Agency, I’m interested in these listed roles:\n\n" +
      lines.map(line => "• " + line).join("\n") +
      "\n\nPlease confirm current availability, written job terms and your service quote." + reference;
    for (const contact of actions.querySelectorAll("[data-shortlist-wa]")) {
      contact.href = "https://wa.me/" + contact.dataset.shortlistWa + "?text=" + encodeURIComponent(draft);
    }
    announce(note);
    updateShortcut();
    if (previouslyVisibleFocus(active) && !selected.length) heading.focus();
    else if (oldIndex >= 0) list.children[Math.min(oldIndex, list.children.length - 1)]?.querySelector("button")?.focus();
  }

  function previouslyVisibleFocus(active) {
    return active && (actions.contains(active) || !active.isConnected);
  }

  function readShared() {
    const hash = window.location.hash;
    if (!hash.startsWith("#shortlist=") || hash === sharedHash) return false;
    sharedHash = hash;
    selected = clean(hash.slice(11, 128).toLowerCase().split(","));
    shared = true;
    return true;
  }
  panel.querySelector("[data-shortlist-clear]").addEventListener("click", () => change([], "Shortlist cleared."));
  panel.querySelector("[data-shortlist-copy]").addEventListener("click", async () => {
    if (!selected.length) return;
    const url = new URL("/vacancies/", window.location.origin);
    url.hash = "shortlist=" + selected.join(",");
    try {
      await navigator.clipboard.writeText(url.href);
      announce("Share link copied.");
    } catch {
      fallback.hidden = false;
      urlInput.value = url.href;
      urlInput.focus();
      urlInput.select();
    }
  });
  window.addEventListener("hashchange", () => {
    if (!readShared()) return;
    render(selected.length ? "" : "This link has no currently listed roles.");
    panel.scrollIntoView();
  });
  if (shortcut) {
    shortcut.querySelector("a").addEventListener("click", () => heading.focus({preventScroll: true}));
    if (typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver(([entry]) => {
        panelInView = entry.isIntersecting && entry.intersectionRatio >= .15;
        updateShortcut();
      }, {threshold: [.15]}).observe(panel);
    }
  }
  const openedShared = readShared();
  panel.hidden = false;
  render(openedShared && !selected.length ? "This link has no currently listed roles." : "");
  if (openedShared) panel.scrollIntoView();
})();
