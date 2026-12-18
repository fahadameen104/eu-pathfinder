import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const base=new URL('../public/',import.meta.url);
const xml=await readFile(new URL('sitemap.xml',base),'utf8');
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,80);
const pages=new Map();
for(const url of urls){const path=new URL(url).pathname;const html=await readFile(new URL(path==='/'?'index.html':path.slice(1)+'index.html',base),'utf8');pages.set(path,html);
assert.equal([...html.matchAll(/<h1\b/g)].length,1,path);
assert.ok(html.includes(`rel="canonical" href="${url}"`),path);
const schema=JSON.parse(html.match(/id="page-schema">([\s\S]*?)<\/script>/)[1]);
assert.equal(schema['@graph'][0].url,url);
assert.equal(schema['@graph'][0].inLanguage,'en');
assert.doesNotMatch(html,/"@type":\s*"(?:JobPosting|LocalBusiness)"/);
}
for(const [path,html] of pages){for(const match of html.matchAll(/<a\b[^>]*href="([/#][^\"]*)"/g)){const target=new URL(match[1].replaceAll('&amp;','&'),'https://eupathfinder.agency'+path);assert.ok(pages.has(target.pathname),`${path}: ${target.pathname}`);if(target.hash){const id=decodeURIComponent(target.hash.slice(1));assert.ok(pages.get(target.pathname).includes(`id="${id}"`),`${path}: missing ${target.hash}`);}}}
const africa=pages.get('/guides/europe-work-guidance-from-africa/');
for(const name of ['Nigeria','Ghana','Kenya','Uganda','Tanzania','Ethiopia','Egypt','South Africa'])assert.ok(africa.includes(name));
const gulf=pages.get('/guides/europe-work-guidance-from-gulf/');
for(const country of ['saudi-arabia','uae','qatar','oman','kuwait','bahrain'])assert.ok(gulf.includes(`/europe-jobs-from-${country}/`));
for(const country of ['pakistan','india','nepal','bangladesh'])assert.ok(pages.get(`/europe-jobs-from-${country}/`).includes('Related regional guides'));
const clientSuccess=pages.get('/client-success/');
assert.ok(clientSuccess.includes('<h1>A New Chapter in Europe</h1>'));
assert.ok(clientSuccess.includes('href="/#contact"'));
assert.ok(pages.get('/').includes('href="/client-success/"'));
assert.ok(pages.has('/about/'));
assert.ok(pages.has('/terms/'));
for(const slug of ['destinations','work-with-us','application-process','vacancies','legal-notice','disclaimer','armenia','hong-kong'])assert.ok(pages.has('/'+slug+'/'),slug);
const directory=pages.get('/destinations/');
assert.equal([...directory.matchAll(/class="reading-card route-info-card"/g)].length,18);
const legal=pages.get('/legal-notice/');
assert.match(legal,/What we are not[\s\S]*TCSP/);
assert.ok(legal.includes('href="/disclaimer/"'));
const vacancies=pages.get('/vacancies/');
assert.match(vacancies,/No openings are published/);
assert.doesNotMatch(vacancies,/JobPosting|permitra\.io|pricing|quota/i);
for(const html of pages.values()){
  assert.doesNotMatch(html,/tel:\+14696268272/);
  for(const target of ['https://wa.me/14696268272','https://wa.me/447822037104','tel:+12899143132','mailto:resolutions@eupathfinder.agency'])assert.ok(html.includes(target),target);
}
assert.equal([...clientSuccess.matchAll(/src="\/images\/client-success\//g)].length,3);
assert.doesNotMatch(clientSuccess,/\/images\/client-success\/document-/);
const canada=pages.get('/canada/');
assert.ok(canada?.includes('<h1>Planning to work in Canada?</h1>'));
assert.ok(canada.includes('https://wa.me/447822037104'));
assert.ok(canada.includes('https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/'));
assert.ok(pages.get('/').includes('href="/canada/"'));
console.log('SEO checks passed: 80 pages, including Canada, with canonicals, structured data, headings and internal links.');
