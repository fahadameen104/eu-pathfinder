import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const source = await readFile(new URL("../public/destination-flight.js", import.meta.url), "utf8");
const globeSource = await readFile(new URL("../public/globe.js", import.meta.url), "utf8");
const engineHost = { window: {}, document: { querySelector: () => null } };
runInNewContext(globeSource, engineHost);
const { locationPoint, project } = engineHost.window.EPFDestinationGlobe;
const view = { angle: 104 * Math.PI / 180, tilt: 45 * Math.PI / 180, aspect: 1.43, zoom: 1.18, eastRight: true };
const west = project(locationPoint(45, 5), view);
const east = project(locationPoint(45, 25), view);
assert.ok(west.x < east.x, "the interactive globe places east to the right");
assert.ok(project(locationPoint(50, 14), view).y < project(locationPoint(40, 14), view).y);
assert.equal(project(locationPoint(0, -160), view).visible, false, "back-facing point is occluded");

class Element {
  constructor(tag) {
    this.tagName = tag;
    this.children = [];
    this.style = {};
    this.attributes = new Map();
    this.classes = new Set();
    this.listeners = {};
    this.clientWidth = 510;
    this.clientHeight = 354;
    this.classList = {
      add: key => this.classes.add(key),
      remove: key => this.classes.delete(key),
      toggle: (key, value) => value ? this.classes.add(key) : this.classes.delete(key)
    };
  }
  append(...children) { this.children.push(...children); }
  setAttribute(key, value) { this.attributes.set(key, value); }
  addEventListener(key, listener) { this.listeners[key] = listener; }
  walk() { return [this, ...this.children.flatMap(child => child.walk())]; }
}

function setup({ available = true } = {}) {
  const root = new Element("div");
  const document = {
    querySelector: () => root,
    createElement: tag => new Element(tag),
    createElementNS: (_ns, tag) => new Element(tag),
    activeElement: null
  };
  const window = {};
  let trigger, disconnections = 0;
  class Observer {
    constructor(callback) { trigger = callback; }
    observe(target) { assert.equal(target, root); }
    disconnect() { disconnections += 1; }
  }
  let settings, mounted = 0;
  const mount = (element, options) => {
    assert.match(element.className, /\bglobe-host\b/);
    settings = options;
    mounted += 1;
    assert.equal(settings.still, true);
    assert.equal(settings.eastRight, true);
    settings.onDraw({ ...view, aspect: element.clientWidth / element.clientHeight });
  };
  if (available) window.EPFDestinationGlobe = { locationPoint, project, mount };
  window.IntersectionObserver = Observer;
  runInNewContext(source, { document, window, IntersectionObserver: Observer });
  return {
    root, document, observer: ready => trigger([{ isIntersecting: ready }]),
    get mounted() { return mounted; }, get settings() { return settings; },
    get disconnections() { return disconnections; },
    lookup: css => root.walk().filter(node => node.className === css)
  };
}

const app = setup();
const links = app.lookup("destination-flight__link");
const pins = app.lookup("destination-flight__pin");
assert.equal(links.length, 6);
assert.equal(pins.length, links.length);
for (const [i, link] of links.entries()) {
  assert.equal(link.href, pins[i].href); // Native keyboard and touch navigation.
  assert.equal(pins[i].attributes.get("aria-label"), link.textContent + " destination guide");
  assert.match(link.href, /^\/[a-z-]+\/$/);
  await access(new URL("../public" + link.href + "index.html", import.meta.url));
}
assert.equal(app.lookup("destination-flight__pins")[0].hidden, true);
assert.equal(app.mounted, 0);
app.observer(false);
assert.equal(app.mounted, 0);
app.observer(true);
assert.equal(app.mounted, 1);
assert.equal(app.disconnections, 1);
assert.ok(app.root.classes.has("has-live-globe"));
assert.equal(app.lookup("destination-flight__pins")[0].hidden, false);
app.observer(true);
assert.equal(app.mounted, 1);
const arcs = app.root.walk().filter(node => node.tagName === "path");
assert.equal(arcs.length, 5);
for (const arc of arcs) assert.match(arc.attributes.get("d"), /^M[0-9.]+ [0-9.]+ L[0-9.]+ [0-9.]+/);
for (const aspect of [.85, 1.6, 2.1]) {
  app.settings.onDraw({ ...view, aspect });
  for (const pin of pins) {
    assert.equal(pin.hidden, false);
    assert.match(pin.style.left, /^([0-9.]+)%$/);
    assert.match(pin.style.top, /^([0-9.]+)%$/);
  }
}
pins[0].listeners.focus();
assert.ok(arcs[0].classes.has("is-highlighted"));
assert.ok(pins[0].classes.has("is-highlighted"));
pins[0].listeners.blur();
assert.equal(arcs[0].classes.has("is-highlighted"), false);
app.settings.onUnavailable();
assert.equal(app.lookup("destination-flight__pins")[0].hidden, false);
assert.equal(app.root.classes.has("has-live-globe"), false);
assert.ok(app.root.classes.has("has-schematic-globe"));
assert.equal(app.lookup("destination-flight__link").length, 6);
const fallback = setup({ available: false });
assert.equal(fallback.lookup("destination-flight__pins")[0].hidden, true);
assert.equal(fallback.lookup("destination-flight__link").length, 6);
console.log("Destination globe checks passed: geographic projection, routes, multiple widths, keyboard focus, no offscreen initialization, static rendering, and fallback links.");
