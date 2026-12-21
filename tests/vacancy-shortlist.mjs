import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const read = name => readFile(new URL("../public/" + name, import.meta.url), "utf8");
const [html, home, script] = await Promise.all([
  read("vacancies/index.html"), read("index.html"), read("vacancy-shortlist.js")
]);
assert.match(html, /vacancy-shortlist\.js\?v=/);
assert.match(html, /vacancy-shortlist\.css\?v=/);
assert.doesNotMatch(home, /vacancy-shortlist\.(js|css)/);
assert.match(html, /id="shortlist"[^>]+hidden/);
assert.deepEqual([...html.matchAll(/data-shortlist-wa="(\d+)"/g)].map(m => m[1]), ["447822037104", "14696268272"]);
const roles = [...html.matchAll(/<article class="reading-card vacancy-catalogue-card" id="(epf-\d+)".*?<\/article>/gs)];
assert.ok(roles.length > 0);
assert.ok(roles.some(role => role[0].includes("Under review")));
for (const [card, id] of roles) {
  assert.equal(card.includes("data-shortlist-country"), !card.includes("Under review"), id);
}
assert.match(script, /url\.hash = "shortlist=" \+ selected\.join/);
assert.match(script, /if \(!shared\) \{\s*try \{ localStorage\.setItem/);
assert.doesNotMatch(script, /\b(fetch|XMLHttpRequest|sendBeacon)\s*\(/);
console.log("Shortlist checks passed: vacancy-only assets, regional links, eligibility, and local-only storage.");

const {runInNewContext} = await import("node:vm");
let active;
class El {
  constructor() { this.children = []; this.attrs = {}; this.handlers = {}; this.classList = {toggle() {}}; this.isConnected = true; }
  querySelector(name) { return this.queries?.[name] || this.children.at(-1); }
  querySelectorAll() { return this.contacts; }
  closest(name) { return this.parents?.[name] || null; }
  setAttribute(name, value) { this.attrs[name] = value; }
  addEventListener(name, fn) { this.handlers[name] = fn; }
  append(...children) { this.children.push(...children); }
  replaceChildren() { this.children = []; }
  contains(el) { return this.children.includes(el); }
  focus() { active = this; }
  scrollIntoView() {}
}
const panel = new El();
const list = new El(), actions = new El(), status = new El(), fallback = new El();
const clear = new El(), copy = new El(), input = new El();
fallback.append(input);
actions.contacts = ["447822037104", "14696268272"].map(shortlistWa => Object.assign(new El(), {dataset: {shortlistWa}}));
panel.queries = {"[data-shortlist-list]":list,"[data-shortlist-status]":status,"[data-shortlist-actions]":actions,
  "[data-shortlist-fallback]":fallback, "[data-shortlist-copy]":copy, "[data-shortlist-clear]":clear, h2:new El()};
const slots = Array.from({length:9}, (_, i) => {
  const card = Object.assign(new El(), {id:"epf-0"+(i+1),queries:{h3:{textContent:"Sample role "+(i+1)}}});
  return Object.assign(new El(), {dataset:{shortlistCountry:"Country"},parents:{".vacancy-catalogue-card":card}});
});
const callbacks = {};
const window = {location:{hash:"",origin:"https://eupathfinder.agency"}, addEventListener:(name, fn)=>{callbacks[name]=fn;}};
let storage = "[]", sharedUrl;
const sandbox = {window, URL, navigator:{clipboard:{writeText:async value=>{sharedUrl=value;}}},
  localStorage:{getItem:()=>storage,setItem:(_, value)=>{storage=value;}},
  document:{querySelector:()=>panel,querySelectorAll:()=>slots,createElement:()=>new El(),get activeElement(){return active;}}};
runInNewContext(script,sandbox);
slots[0].children[0].handlers.click();
slots[1].children[0].handlers.click();
assert.deepEqual(JSON.parse(storage), ["epf-01","epf-02"]);
assert.equal(slots[1].children[0].attrs["aria-pressed"], "true");
assert.equal(list.children.length,2);
for (const link of actions.contacts) {
  const target = new URL(link.href);
  assert.equal(target.pathname,"/"+link.dataset.shortlistWa);
  assert.match(target.searchParams.get("text"),/EPF-01[\s\S]+EPF-02/);
}
await copy.handlers.click();
assert.equal(sharedUrl,"https://eupathfinder.agency/vacancies/#shortlist=epf-01,epf-02");
for (const slot of slots.slice(2)) slot.children[0].handlers.click();
assert.equal(list.children.length,8);
assert.match(status.textContent,/full/);
const original = storage;
window.location.hash = "#shortlist=epf-09,fake,epf-09";
callbacks.hashchange();
assert.equal(list.children.length,1);
assert.match(list.children[0].children[0].textContent,/EPF-09/);
list.children[0].children[1].handlers.click();
assert.equal(list.children.length,0);
assert.equal(storage,original);
assert.ok(actions.hidden);
console.log("Shortlist controls passed: regional drafts, share URL, caps, deduplication, removal and storage isolation.");

const mobile = new El(), countEl = new El(), mobileLink = new El();
mobile.queries={"[data-shortlist-count]":countEl,a:mobileLink};
const campaignLink={href:"https://wa.me/447822037104?text=Existing%20role%20draft"};
const otherLink={href:"https://wa.me/447800000000?text=Other%20company"};
const campaignUrl="https://eupathfinder.agency/vacancies/?sector=warehouse&destination=Poland&campaign=EPF-PL-WH-SOC-2612#job-finder";
sandbox.document.getElementById=()=>mobile;
sandbox.document.querySelectorAll=selector=>selector.includes("a[href]")?[campaignLink,otherLink]:slots;
window.location.href=campaignUrl;
window.location.hash="#job-finder";
storage="[]";
runInNewContext(script,sandbox);
assert.equal(mobile.hidden,true);
slots[0].children.filter(c=>c.handlers.click).at(-2).handlers.click();
assert.equal(mobile.hidden,false);
assert.equal(countEl.textContent,"1 role saved");
assert.match(new URL(actions.contacts[0].href).searchParams.get("text"),/Campaign reference: EPF-PL-WH-SOC-2612/);
assert.match(new URL(campaignLink.href).searchParams.get("text"),/Existing role draft[\s\S]*Campaign reference: EPF-PL-WH-SOC-2612/);
assert.doesNotMatch(new URL(otherLink.href).searchParams.get("text"),/Campaign reference/);
const mobileCss=await read("vacancy-shortlist.css");
assert.match(mobileCss, /@media \(max-width: 700px\)[\s\S]*\.shortlist-mobile:not\(\[hidden\]\)/);
clear.handlers.click();
assert.equal(mobile.hidden,true);
console.log("Campaign references and mobile shortcut checks passed.");
