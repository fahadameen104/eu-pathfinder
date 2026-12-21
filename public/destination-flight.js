/* A European guide map, not a flight schedule or available-vacancy chart. */
(() => {
  "use strict";
  const engine = window.EPFDestinationGlobe;
  const root = document.querySelector("[data-destination-flight]");
  if (!root) return;
  const places = [
    { name: "Portugal", code: "PT", slug: "portugal", lat: 38.722, lon: -9.139 },
    { name: "United Kingdom", code: "GB", slug: "uk", lat: 51.507, lon: -0.128 },
    { name: "Germany", code: "DE", slug: "germany", lat: 52.520, lon: 13.405, hub: true },
    { name: "Lithuania", code: "LT", slug: "lithuania", lat: 54.687, lon: 25.280 },
    { name: "Serbia", code: "RS", slug: "serbia", lat: 44.817, lon: 20.457 },
    { name: "Greece", code: "GR", slug: "greece", lat: 37.984, lon: 23.728 }
  ];
  const svgNS = "http://www.w3.org/2000/svg";
  function html(tag, css, content) {
    const item = document.createElement(tag);
    if (css) item.className = css;
    if (content) item.textContent = content;
    return item;
  }
  function svg(tag, attributes = {}) {
    const item = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) item.setAttribute(key, value);
    return item;
  }
  function guideLink(place, css, marker) {
    const link = html("a", css, marker ? "" : place.name);
    link.href = "/" + place.slug + "/";
    if (marker) {
      link.setAttribute("aria-label", place.name + " destination guide");
      link.append(html("span", "destination-flight__pin-core", place.code));
    }
    return link;
  }

  root.classList.add("destination-flight");
  const title = html("h2", "destination-flight__heading", "Explore European destination guides");
  const intro = html("p", "destination-flight__intro",
    "Choose a destination for guidance on documents and planning your next steps.");
  const note = html("p", "destination-flight__note",
    "The arcs are illustrations, not scheduled flights, job listings or confirmed services.");
  const stage = html("div", "destination-flight__stage");
  const planet = html("div", "destination-flight__planet globe-host");
  planet.setAttribute("aria-hidden", "true");
  const poster = html("img", "globe-poster");
  poster.src = "/glass-globe-hero.svg";
  poster.alt = "";
  poster.width = 900;
  poster.height = 700;
  poster.loading = "lazy";
  poster.decoding = "async";
  planet.append(poster);
  const arcs = svg("svg", { "class": "destination-flight__arcs", "aria-hidden": "true",
    "viewBox": "0 0 1000 1000", "preserveAspectRatio": "none", "focusable": "false" });
  const pins = html("div", "destination-flight__pins");
  pins.hidden = true;
  const links = html("ul", "destination-flight__links");
  links.setAttribute("aria-label", "Destination guides");
  stage.append(planet, arcs, pins);
  const preview = html("div", "destination-flight__selection");
  preview.hidden = true;
  const previewTitle = html("h3", "destination-flight__selection-title");
  const previewLink = html("a", "destination-flight__selection-link");
  preview.append(previewTitle, previewLink);
  const schemeLabel = html("span", "destination-flight__schematic", "Illustrated route map");
  stage.append(schemeLabel);
  root.append(title, intro, stage, preview, links, note);

  let active = "", chosen = "";
  function highlight(slug) {
    active = slug;
    for (const place of places) {
      const emphasized = place.slug === slug || (place.hub && slug !== "");
      place.pin.classList.toggle("is-highlighted", emphasized);
      place.arc?.classList.toggle("is-highlighted", place.slug === slug || slug === "germany");
    }
  }
  function listen(link, slug) {
    link.addEventListener("focus", () => highlight(slug));
    link.addEventListener("blur", () => { if (active === slug) highlight(chosen); });
    link.addEventListener("pointerenter", () => highlight(slug));
    link.addEventListener("pointerleave", () => {
      if (active === slug && document.activeElement !== link) highlight(chosen);
    });
  }
  for (const place of places) {
    const item = html("li");
    const link = guideLink(place, "destination-flight__link", false);
    item.append(link);
    links.append(item);
    place.pin = guideLink(place, "destination-flight__pin", true);
    pins.append(place.pin);
    listen(link, place.slug);
    listen(place.pin, place.slug);
    place.pin.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (event.button && event.button !== 0)) return;
      event.preventDefault();
      chosen = place.slug;
      highlight(chosen);
      previewTitle.textContent = "Explore " + place.name;
      previewLink.textContent = "Open the " + place.name + " guide";
      previewLink.href = "/" + place.slug + "/";
      preview.hidden = false;
      previewLink.focus({preventScroll: true});
    });
    if (!place.hub) {
      place.arc = svg("path", { "vector-effect": "non-scaling-stroke" });
      arcs.append(place.arc);
    }
  }
  if (!engine) return;

  const from = places.find(place => place.hub);
  for (const place of places) place.point = engine.locationPoint(place.lat, place.lon);

  // Short spherical arcs. Lift the middle slightly above the globe so curves
  // remain visible at this zoom, without moving either geographical endpoint.
  function curve(a, b) {
    const separation = Math.acos(Math.max(-1, Math.min(1, a.reduce((sum, value, i) => sum + value * b[i], 0))));
    const sin = Math.sin(separation);
    return Array.from({ length: 33 }, (_, i) => {
      const t = i / 32, lift = 1 + Math.sin(Math.PI * t) * .14;
      if (sin < .00001) return a.map(value => value * lift);
      const aw = Math.sin((1 - t) * separation) / sin, bw = Math.sin(t * separation) / sin;
      return a.map((value, i) => (value * aw + b[i] * bw) * lift);
    });
  }
  for (const place of places) if (place.arc) place.curve = curve(from.point, place.point);

  let fallbackObserver;
  function draw(view, schematic = false) {
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    if (!stageWidth || !stageHeight) return;
    for (const place of places) {
      const p = engine.project(place.point, view);
      // Publish percentages rather than pixel positions so responsive resizing
      // keeps the links aligned with the aspect-matched WebGL scene.
      place.pin.style.left = (100 * p.x).toFixed(2) + "%";
      place.pin.style.top = (100 * p.y).toFixed(2) + "%";
      place.pin.hidden = !p.visible || p.x < .08 || p.x > .92 || p.y < .08 || p.y > .92;
      if (!place.arc) continue;
      let continues = false;
      const commands = [];
      for (const point of place.curve) {
        const step = engine.project(point, view);
        if (!step.visible) { continues = false; continue; }
        commands.push((continues ? "L" : "M") + (1000 * step.x).toFixed(1) + " " + (1000 * step.y).toFixed(1));
        continues = true;
      }
      place.arc.setAttribute("d", commands.join(" "));
    }
    pins.hidden = false;
    root.classList.toggle("has-live-globe", !schematic);
    root.classList.toggle("has-schematic-globe", schematic);
    if (!schematic) fallbackObserver?.disconnect();
  }
  const view = { initialAngle: 104 * Math.PI / 180, tilt: 45 * Math.PI / 180,
    zoom: 1.18, eastRight: true };
  function showSchematic() {
    const refresh = () => {
      if (!stage.clientWidth || !stage.clientHeight) return;
      draw({ ...view, angle: view.initialAngle, aspect: stage.clientWidth / stage.clientHeight }, true);
    };
    refresh();
    if (!fallbackObserver && typeof ResizeObserver !== "undefined") {
      fallbackObserver = new ResizeObserver(refresh);
      fallbackObserver.observe(stage);
    }
  }

  // Preserve the site's existing poster and regular links on devices without
  // WebGL, and start only one static interactive renderer when it comes into view.
  let mounted = false;
  function init() {
    if (mounted) return;
    mounted = true;
    engine.mount(planet, { ...view, still: true, onDraw: draw, onUnavailable: showSchematic });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); init(); }
    }, { rootMargin: "80px" });
    observer.observe(root);
  } else init();
})();
