import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {runInNewContext} from "node:vm";

const base = new URL("../public/", import.meta.url);
const [script, catalogue, home] = await Promise.all(["vacancy-finder.js","vacancies/index.html","index.html"].map(p => readFile(new URL(p,base),"utf8")));
assert.match(catalogue,/id="job-finder"[^>]*hidden/);
assert.doesNotMatch(home,/vacancy-finder\.(js|css)/);
assert.ok(catalogue.indexOf("vacancy-shortlist.js") < catalogue.indexOf("vacancy-finder.js"));
assert.doesNotMatch(script,/\b(fetch|XMLHttpRequest|localStorage|sendBeacon)\b/);
class El {
  constructor() { this.children=[]; this.attrs={}; this.handlers={}; this.classList={toggle() {}}; }
  append(...items) { this.children.push(...items); }
  replaceChildren() { this.children=[]; }
  setAttribute(k,v) { this.attrs[k]=v; }
  getAttribute(k) { return this.attrs[k]; }
  addEventListener(k,fn) { this.handlers[k]=fn; }
  querySelector(s) { return this.queries?.[s]; }
  focus() { this.focused=true; }
}
const form=new El(), section=new El(), list=new El(), summary=new El(), results=new El(), heading=new El();
const fields=Object.fromEntries(["sector","country","language"].map(k=>[k,Object.assign(new El(),{value:""})]));
form.elements={namedItem:name=>fields[name]};
section.queries={form,"[data-job-finder-results]":results,"[data-job-finder-heading]":heading,"[data-job-finder-summary]":summary,"[data-job-finder-list]":list};
function slot(id,name,country) {
  const save=new El(); save.setAttribute("aria-pressed","false");
  save.click=()=>save.setAttribute("aria-pressed",String(save.getAttribute("aria-pressed")!=="true"));
  return Object.assign(new El(),{dataset:{shortlistCountry:country},closest:()=>({id,querySelector:()=>({textContent:name})}),queries:{'button[aria-pressed]':save}});
}
const slots=[slot("epf-03","Packer","Belgium"),slot("epf-06","Warehouse worker","Czech Republic"),slot("epf-18","Under review","Moldova"),slot("epf-23","Truck driver","Poland")];
const doc={querySelector:s=>s===".vacancy-finder"?section:undefined,querySelectorAll:()=>slots,createElement:()=>new El()};
runInNewContext(script,{document:doc,URLSearchParams,MutationObserver:class {}});
assert.equal(section.hidden,false);
const find=()=>form.handlers.submit({preventDefault() {}});
fields.sector.value="warehouse";fields.language.value="French";find();
assert.equal(list.children.length,2);
assert.match(list.children[0].children[0].textContent,/Packer/);
assert.match(list.children[1].children[1].textContent,/Language not stated/);
const mirror=list.children[0].children[2].children[0];
mirror.handlers.click();
assert.equal(mirror.getAttribute("aria-pressed"),"true");
assert.equal(slots[0].querySelector('button[aria-pressed]').getAttribute("aria-pressed"),"true");
assert.ok(heading.focused);
fields.language.value="English";find();
assert.equal(list.children.length,1);
fields.country.value="Belgium";find();
assert.match(summary.textContent,/No listings match/);
form.handlers.reset();
assert.equal(results.hidden,true);
assert.equal(list.children.length,0);
console.log("Job Finder checks passed: search, language ranking, unknowns, review exclusion and shortlist integration.");
fields.sector.value="";
fields.country.value="";
fields.language.value="";
runInNewContext(script,{document:doc,URLSearchParams,location:{search:"?sector=warehouse&destination=Belgium",hash:""},MutationObserver:class {}});
assert.equal(fields.sector.value,"warehouse");
assert.equal(fields.country.value,"Belgium");
assert.equal(list.children.length,1);
assert.match(list.children[0].children[0].textContent,/Packer/);
