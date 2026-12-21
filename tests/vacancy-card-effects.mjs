import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {runInNewContext} from "node:vm";

const publicDir = new URL("../public/", import.meta.url);
const [source, css, renderer] = await Promise.all(
  ["vacancy-card-effects.js", "vacancy-card-effects.css", "editorial-renderers.js"]
    .map(name => readFile(new URL(name, publicDir), "utf8"))
);
class Element {
  children = [];
  textContent = "";
  classList = new Set();
  attrs = {};
  open = false;
  constructor(tag, className = "") {
    this.tagName = tag.toUpperCase();
    this.className = className;
  }
  get nextElementSibling() {
    return this.parent?.children[this.parent.children.indexOf(this) + 1];
  }
  before(other) {
    this.parent.children.splice(this.parent.children.indexOf(this), 0, other);
    other.parent = this.parent;
  }
  append(...children) {
    for (const child of children) {
      const siblings = child.parent?.children;
      if (siblings) siblings.splice(siblings.indexOf(child), 1);
      child.parent = this;
      this.children.push(child);
    }
  }
  querySelector(selector) {
    if (selector === ":scope > h3") return this.children.find(el => el.tagName === "H3");
    return this.children.find(el => el.className === selector.split(".").pop());
  }
  querySelectorAll(selector) {
    return this.children.filter(el => el.className === selector.slice(1));
  }
  setAttribute(key, value) { this.attrs[key] = value; }
}
function makeCard(id, withLink) {
  const card = new Element("article", "vacancy-catalogue-card");
  card.id = id;
  const copy = new Element("div", "vacancy-catalogue-copy");
  const status = new Element("p", "eyebrow");
  const title = new Element("h3");
  title.textContent = "Warehouse operator";
  const description = new Element("p");
  description.textContent = "Written role description.";
  const request = new Element("p");
  request.textContent = "Listed request: 40 workers";
  const links = new Element("div", "vacancy-contact-links");
  if (withLink) {
    const link = new Element("a");
    link.setAttribute("href", "https://wa.me/447822037104?text=epf-01");
    links.append(link);
  }
  copy.append(status, title, description, request, ...(withLink ? [links] : []));
  card.append(copy);
  return {card, copy, title, description, request, links};
}

const first = makeCard("epf-01", true);
const second = makeCard("epf-02", false);
const catalogue = new Element("div", "vacancy-catalogue");
catalogue.append(first.card, second.card);
const document = {querySelector: () => catalogue, createElement: tag => new Element(tag)};
const handlers = {};
const window = {location: {hash: "#epf-02"}, addEventListener: (name, fn) => { handlers[name] = fn; }};
const execute = () => runInNewContext(source, {document, window});

assert.match(renderer, /vacancy-catalogue-copy[^\n]+escapeHtml\(r\.description\)/, "static renderer keeps role information without JS");
execute();
const details = first.copy.querySelector(":scope > .vacancy-role-details");
assert.ok(first.card.classList.has("vacancy-card-enhanced"));
assert.equal(details.tagName, "DETAILS");
assert.equal(details.children[0].tagName, "SUMMARY");
assert.equal(details.children[0].attrs["aria-label"], "Role details: Warehouse operator");
assert.deepEqual(details.children[1].children, [first.description, first.request]);
assert.equal(first.title.nextElementSibling, details);
assert.equal(details.nextElementSibling, first.links);
assert.equal(first.links.children[0].attrs.href, "https://wa.me/447822037104?text=epf-01");
assert.equal(details.open, false);
assert.equal(second.copy.querySelector(":scope > .vacancy-role-details").open, true);
window.location.hash = "#epf%2D01";
handlers.hashchange();
assert.equal(details.open, true);
window.location.hash = "#%broken";
assert.doesNotThrow(handlers.hashchange);
execute();
assert.equal(first.copy.children.filter(el => el.tagName === "DETAILS").length, 1);
assert.match(css, /prefers-reduced-motion: reduce[\s\S]*animation: none;[\s\S]*transition: none;/);
console.log("Vacancy card checks passed: unchanged details and links, native disclosure, idempotency, hash and reduced-motion CSS.");
