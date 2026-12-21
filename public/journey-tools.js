(() => {
  "use strict";
  const storeKey = "epf-journey-checks-v1";
  const bag = [
    ["cv", "CV prepared", "Have an up-to-date CV that reflects the work you’ve done."],
    ["qualifications", "Qualifications organised", "Find any certificates, licences or experience records relevant to the role."],
    ["terms", "Written job terms checked", "Confirm who the employer is, the workplace and the duties before committing."],
    ["requirements", "Official requirements checked", "Use the authority’s list for your route before gathering documents."]
  ];
  const stamps = [
    ["destination", "Choose a destination", "/destinations/#compare-destinations", "Compare destinations"],
    ["roles", "Explore roles", "/vacancies/", "Browse the vacancy catalogue"],
    ["documents", "Prepare documents", "/application-process/#pack-your-suitcase", "Open the checklist"]
  ];
  const validKeys = new Set([...bag, ...stamps].map(([key]) => key));
  const progress = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || "[]");
    if (Array.isArray(saved)) saved.filter(key => validKeys.has(key)).forEach(key => progress.add(key));
  } catch {}
  const save = () => {
    try { localStorage.setItem(storeKey, JSON.stringify([...progress])); } catch {}
  };
  const node = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const link = (label, href) => {
    const el = node("a", label, "text-link");
    el.href = href;
    return el;
  };
  const normalize = name => ({ "Czech Republic": "Czechia", Turkey: "Türkiye" })[name] || name;
  const regId = region => "planning-" + region.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-+$/, "");

  function buildOptions(core, featured, international, vacancyRows) {
    const places = new Map();
    const add = (name, more) => {
      const key = normalize(name);
      places.set(key, { ...(places.get(key) || { name: key, roles: [] }), ...more });
    };
    core.forEach(c => add(c.name, { guide: "/" + c.slug + "/", sectors: c.sectors }));
    featured.forEach(([slug, name, region, check]) => add(name, { guide: "/" + slug + "/", check }));
    international.forEach(([region, name, check, official, slug]) => add(name, {
      guide: slug ? "/" + slug + "/" : places.get(normalize(name))?.guide || "/destinations/#" + regId(region), check, official
    }));
    vacancyRows.forEach(row => {
      if (row.review) return;
      const key = normalize(row.country);
      add(key, {
        roles: [...(places.get(key)?.roles || []), { id: row.id, title: row.title }],
        vacancies: "/vacancies/#vacancies-" + row.country.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      });
    });
    return [...places.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
  }

  function comparison(slot, options) {
    if (!slot || options.length < 2) return;
    slot.classList.add("epf-journey-panel");
    slot.setAttribute("aria-labelledby", "epf-compare-title");
    const title = node("h2", "Compare two destinations");
    title.id = "epf-compare-title";
    const intro = node("p", "See role examples, what to check with the employer, and your next step. A catalogue entry is not a live availability check.");
    const picks = node("div", null, "epf-journey-picks");
    const status = node("p", null, "epf-journey-note");
    status.setAttribute("role", "status");
    const results = node("div", null, "epf-journey-compare");
    const values = options.map(o => o.name);
    const makeSelect = (labelText, selected) => {
      const label = node("label", labelText);
      const select = node("select");
      values.forEach(name => {
        const opt = node("option", name);
        opt.value = name;
        select.append(opt);
      });
      select.value = selected;
      label.append(select);
      picks.append(label);
      return select;
    };
    const a = makeSelect("First destination", values.includes("Germany") ? "Germany" : values[0]);
    const b = makeSelect("Second destination", values.includes("Portugal") ? "Portugal" : values.find(name => name !== a.value));
    const makeCard = o => {
      const card = node("article", null, "epf-journey-compare-card");
      card.append(node("h3", o.name));
      if (o.roles.length) {
        card.append(node("h4", "Examples from the vacancy catalogue"));
        const ul = node("ul");
        o.roles.slice(0, 4).forEach(r => {
          const li = node("li");
          li.append(link(r.title, "/vacancies/#" + r.id));
          ul.append(li);
        });
        card.append(ul);
      } else {
        card.append(node("h4", "Sectors to explore"), node("p", o.sectors?.length ? o.sectors.slice(0, 4).join(", ") : "Check the destination guidance for options. This is not a vacancy listing."));
      }
      card.append(node("h4", "What to check"), node("p", o.check || "Confirm the duties, worksite and written terms. Ask who handles work authorisation."));
      const next = node("div", null, "epf-journey-links");
      if (o.guide) next.append(link("Read destination guidance", o.guide));
      if (o.official) next.append(link("Check official requirements", o.official));
      if (o.vacancies) next.append(link("See all listed roles", o.vacancies));
      card.append(next);
      return card;
    };
    const draw = () => {
      if (a.value === b.value) {
        results.replaceChildren();
        status.textContent = "Choose two different destinations to compare.";
        return;
      }
      results.replaceChildren(...[a.value, b.value].map(name => makeCard(options.find(o => o.name === name))));
      status.textContent = "Comparing " + a.value + " and " + b.value + ".";
    };
    a.addEventListener("change", draw);
    b.addEventListener("change", draw);
    slot.append(title, intro, picks, status, results);
    draw();
  }

  function tone() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      const ctx = new Audio();
      const close = () => ctx.close().catch(() => {});
      ctx.resume().then(() => {
        const now = ctx.currentTime;
        const gain = ctx.createGain();
        const oscillator = ctx.createOscillator();
        oscillator.type = "triangle";
        oscillator.frequency.setValueAtTime(420, now);
        oscillator.frequency.exponentialRampToValueAtTime(230, now + 0.12);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.07, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.onended = close;
        oscillator.start(now);
        oscillator.stop(now + 0.16);
      }).catch(close);
    } catch {}
  }

  function renderPreparation(slot) {
    if (!slot) return;
    slot.classList.add("epf-journey-panel");
    slot.setAttribute("aria-labelledby", "epf-journey-title");
    const title = node("h2", "Your job-search passport");
    title.id = "epf-journey-title";
    const intro = node("p", "Mark these planning steps as you complete them. Stamps track preparation, not an application or visa decision.");
    const soundLabel = node("label", null, "epf-journey-sound");
    const sound = node("input");
    sound.type = "checkbox";
    soundLabel.append(sound, node("span", "Play a soft stamp sound"));
    const stampTitle = node("h3", "Collect your planning stamps");
    const stampList = node("ol", null, "epf-journey-stamps");
    const bagTitle = node("h3", "Pack your digital suitcase");
    bagTitle.id = "pack-your-suitcase";
    const bagHelp = node("p", "No uploads. This checklist stays on this browser and contains no documents or personal details.", "epf-journey-note");
    const bagList = node("ul", null, "epf-journey-bag");
    const status = node("p", null, "epf-journey-note");
    status.setAttribute("role", "status");
    const inputs = [];
    const update = () => {
      inputs.forEach(([key, input, stamp]) => {
        input.checked = progress.has(key);
        if (stamp) stamp.classList.toggle("is-stamped", input.checked);
      });
      status.textContent = stamps.filter(([key]) => progress.has(key)).length + " of 3 stamps collected. " +
        bag.filter(([key]) => progress.has(key)).length + " of 4 suitcase items ready.";
    };
    const addCheck = (parent, key, label, detail, stamp) => {
      const wrap = node("label", null, "epf-journey-check");
      const input = node("input");
      input.type = "checkbox";
      wrap.append(input, node("span", label));
      parent.append(wrap);
      if (detail) parent.append(node("p", detail, "epf-journey-note"));
      inputs.push([key, input, stamp]);
      input.addEventListener("change", () => {
        if (input.checked) progress.add(key); else progress.delete(key);
        if (stamp && input.checked && sound.checked) tone();
        save();
        update();
      });
    };
    stamps.forEach(([key, label, href, pathLabel], index) => {
      const item = node("li");
      const disc = node("span", "0" + (index + 1), "epf-stamp-mark");
      disc.setAttribute("aria-hidden", "true");
      item.append(disc);
      addCheck(item, key, "Mark complete: " + label, null, disc);
      item.append(link(pathLabel, href));
      stampList.append(item);
    });
    bag.forEach(([key, label, detail]) => {
      const item = node("li");
      addCheck(item, key, label, detail);
      bagList.append(item);
    });
    const reset = node("button", "Clear my checks", "button button-outline");
    reset.type = "button";
    reset.addEventListener("click", () => {
      progress.clear();
      save();
      update();
    });
    slot.append(title, intro, stampTitle, stampList, soundLabel, bagTitle, bagHelp, bagList, status, reset);
    update();
  }

  if (typeof module !== "undefined" && module.exports) module.exports = {buildOptions};
  if (typeof document === "undefined") return;
  const compare = document.querySelector("[data-epf-compare]");
  if (compare && typeof countries !== "undefined" && typeof publicVacancyRows !== "undefined") {
    comparison(compare, buildOptions(countries, destinationOverview, internationalPlanning, publicVacancyRows));
  }
  renderPreparation(document.querySelector("[data-epf-preparation]"));
})();
