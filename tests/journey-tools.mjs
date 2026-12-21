import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {runInNewContext} from "node:vm";
const read = p => readFile(new URL("../public/" + p, import.meta.url), "utf8");
const src = await read("journey-tools.js");
const mod = {exports:{}};
runInNewContext(src, {module:mod});
const rows = mod.exports.buildOptions(
 [{name:"Czechia",slug:"czechia",sectors:["Logistics"]}],
 [["germany","Germany","EU","Check qualifications."]],
 [["Americas","Canada","Check permits.","https://www.canada.ca/","canada"]],
 [{country:"Czech Republic",id:"epf-03",title:"Warehouse worker"},{country:"Czech Republic",id:"epf-04",title:"Under review",review:true}]
);
assert.equal(rows.length,3);
assert.equal(rows[1].name,"Czechia");
assert.equal(rows[1].roles.length,1);
assert.equal(rows[1].vacancies,"/vacancies/#vacancies-czech-republic");
assert.equal(rows[0].guide,"/canada/");
const home = await read("index.html");
const guide = await read("germany/index.html");
const dest = await read("destinations/index.html");
const vacancy = await read("vacancies/index.html");
const process = await read("application-process/index.html");
assert.match(home,/data-epf-preparation/);
assert.match(home,/href="\/destinations\/#destination-flight"/);
assert.match(home,/src="\/journey-tools.js/);
assert.match(dest,/id="compare-destinations" data-epf-compare/);
assert.match(dest,/id="destination-flight" data-destination-flight/);
assert.match(dest,/\/globe\.js[^>]+><\/script>[\s\S]*\/destination-flight\.js/);
assert.match(guide,/data-destination-postcard="Germany"/);
assert.match(guide,/destination-postcard-flag/);
assert.match(process,/data-epf-preparation/);
assert.match(vacancy,/src="\/vacancy-card-effects.js/);
assert.doesNotMatch(await read("privacy/index.html"),/data-epf-journey-asset/);
assert.doesNotMatch(src,/fetch\(|type.*file|sendBeacon/);
assert.match(await read("journey-tools.css"),/prefers-reduced-motion:reduce/);
console.log("Journey checks passed: catalogue aliases and review exclusions, route assets, comparison and preparation mounts, no uploads, reduced-motion styles.");
