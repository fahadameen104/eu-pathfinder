import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const [js, home, work] = await Promise.all(["employer-intake.js", "index.html", "work-with-us/index.html"].map(p => readFile(new URL("../public/"+p, import.meta.url), "utf8")));
assert.match(home,/href="\/work-with-us\/#hire-with-us">I’m hiring workers/);
assert.doesNotMatch(home,/employer-intake\.js/);
assert.match(work,/id="hire-with-us"/);
assert.match(work,/employer-intake\.js\?v=/);
assert.match(work,/data-employer-intake hidden/);
assert.match(work,/mailto:contact@eupathfinder\.agency/);
assert.doesNotMatch(js,/\b(fetch|XMLHttpRequest|sendBeacon|localStorage)\b/);
class El {
  constructor(){this.events={};this.value="";this.hidden=true;}
  addEventListener(k,f){this.events[k]=f;}
  querySelector(k){return byName[k];}
  setCustomValidity(s){this.invalid=s;}
  removeAttribute(k){delete this[k];}
  focus(){this.focused=true;}
  select(){this.selected=true;}
}
const byName = Object.fromEntries(["[data-employer-intake]", "[data-employer-review]", "textarea", "[data-employer-email]", "[data-employer-status]", "[data-employer-copy]", "h3", "location", "roles", "headcount", "window", "duties", "skills", "schedule", "paperwork"].map(k=>[k,new El()]));
const form=byName["[data-employer-intake]"];
form.elements={namedItem:k=>byName[k]};
form.reportValidity=()=>!byName.location.invalid&&!byName.roles.invalid;
byName.location.value="  Porto,  Portugal ";
byName.roles.value="Warehouse & logistics";
byName.headcount.valueAsNumber=12;
byName.skills.value="Forklift licence";
byName.paperwork.value="discuss";
let copied;
runInNewContext(js,{document:{querySelector:k=>byName[k]},navigator:{clipboard:{writeText:async val=>{copied=val;}}}});
assert.equal(form.hidden,false);
form.events.submit({preventDefault(){}});
const review=byName["[data-employer-review]"];
const email=byName["[data-employer-email]"];
assert.equal(review.hidden,false);
const url=new URL(email.href);
assert.equal(url.pathname,"contact@eupathfinder.agency");
const body=url.searchParams.get("body");
assert.match(body,/Porto, Portugal/);
assert.match(body,/Warehouse & logistics/);
assert.match(body,/Number of workers: 12/);
assert.match(body,/Hiring window: To be discussed/);
assert.match(body,/Required skills or licences: Forklift licence/);
assert.match(body,/Employer-side paperwork: We need to discuss/);
assert.doesNotMatch(body,/Main duties:/);
await byName["[data-employer-copy]"].events.click();
assert.equal(copied,body);
form.events.input();
assert.equal(review.hidden,true);
assert.equal(email.href,undefined);
byName.roles.value="  ";
form.events.submit({preventDefault(){}});
assert.equal(review.hidden,true);
console.log("Employer intake passed: homepage routing, private fields, review, copy, mailto encoding and validation.");
