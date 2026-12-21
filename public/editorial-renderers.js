/* Page renderers use escaped owner-supplied text. Images describe scenes, not client outcomes. */
function editorialImage(key, className = "", eager = false) {
  const image = editorialContent.photos[key];
  return `<img class="${className}" src="${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function editorialHero(title, intro, eyebrow, imageKey) {
  return `<header class="editorial-hero wrap"><div><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${escapeHtml(title)}</h1><p class="editorial-intro">${escapeHtml(intro)}</p></div>${imageKey ? `<figure>${editorialImage(imageKey,"",true)}</figure>` : ""}</header>`;
}
function renderFocusedServicesPage() {
  return `<article class="editorial-page services-editorial">
    ${editorialHero("Guidance, employer matching and relocation support", "Prepare your next step from India, Bangladesh, Nepal or Pakistan. Understand what support is included, what you need to provide and what happens next.", "Our services", "meeting")}
    <div class="wrap editorial-body"><section class="reading-card scope-intro"><h2>Start with an agreed scope</h2><p>EU PathFinder Agency provides guidance and employer-matching support. Recruitment or placement services apply only where expressly covered by a separate written agreement. Employers make hiring decisions; authorities decide visas, work permits and residence permissions.</p><p><strong>Get the scope in writing before you agree.</strong> Confirm who handles each step, what’s included and how cancellations are handled.</p><nav class="regional-links" aria-label="Service information"><a href="#service-options">Explore the services</a><a href="/work-with-us/">Workers, employers and agencies</a><a href="/application-process/">Application process</a><a href="/refund-policy/">Refund and cancellation policy</a><a href="#services-contact">Discuss your requirements</a></nav></section>
    <nav class="service-index reading-card" aria-label="On this services page"><h2>Find the support you need</h2><ol>${editorialContent.services.map(s=>`<li><a href="#${s.id}">${escapeHtml(s.title)}</a></li>`).join("")}</ol></nav>
    <section id="service-options" class="service-editorial-grid" aria-label="Service details">${editorialContent.services.map((s,i)=>`<section id="${s.id}" class="reading-card service-editorial-card"><span class="service-number" aria-hidden="true">${String(i+1).padStart(2,"0")}</span><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.intro)}</p><dl><dt>Support to discuss</dt><dd>${escapeHtml(s.deliverable)}</dd><dt>What you provide</dt><dd>${escapeHtml(s.provide)}</dd><dt>What happens next</dt><dd>${escapeHtml(s.next)}</dd></dl></section>`).join("")}</section>
    <section class="reading-card"><h2>Industries and experience to discuss</h2><p>Tell us about the work you have actually performed, your training and the roles you are exploring. These sectors are areas for discussion, not a list of advertised vacancies.</p><ul class="sector-tags">${editorialContent.industries.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul><p>Requirements, professional recognition and available routes depend on the role and destination.</p></section>
    <section class="reading-card"><h2>Before you decide</h2><ul class="check-list"><li>Verify the named employer and written role independently.</li><li>Confirm the service deliverables and your own responsibilities in writing.</li><li>Separate adviser fees from official charges, translations, travel and other third-party costs.</li><li>Ask what is refundable, when charges become due and how to cancel.</li></ul><p><a href="/insights/">Read our insights and preparation guides</a> · <a href="/privacy/">Privacy policy</a> · <a href="/gdpr/">GDPR notice</a></p></section></div>
    <div class="wrap editorial-body"><section class="reading-card" id="check-a-work-offer" aria-labelledby="work-offer-check-title">
    <h2 id="work-offer-check-title">How to check a work offer before making plans</h2>
    <p>Keep three separate records: the employer’s offer, any service agreement, and the official application or decision. Review each with the organisation responsible for it.</p>
    <ol class="check-list">
      <li><strong>Employer’s offer:</strong> Record who will employ you, where you will work, your day-to-day duties, and who arranges housing or transport if promised. Verify the employer using an independently sourced contact.</li>
      <li><strong>Service agreement:</strong> Mark what the adviser will do, what you will do, and what depends on the employer or an authority. Ask who will give you updates and how you can cancel.</li>
      <li><strong>Application:</strong> Write down the proposed work route, the authority that decides, who files the application, and how you will recognise an official decision.</li>
    </ol>
    <section class="offer-checklist" aria-labelledby="offer-checklist-title" hidden>
      <h3 id="offer-checklist-title">Your Job-Offer Checklist</h3>
      <p>Tick an item only after you’ve checked it. Nothing is uploaded or saved, and completing this list doesn’t verify the offer.</p>
      <fieldset>
        <legend>What have you confirmed?</legend>
        <label><input type="checkbox" autocomplete="off" data-next="Confirm the employer’s legal name and the worksite using a contact you found independently."> Employer and worksite</label>
        <label><input type="checkbox" autocomplete="off" data-next="Ask for the main job duties, pay and working hours in writing."> Written duties, pay and hours</label>
        <label><input type="checkbox" autocomplete="off" data-next="Check the written housing arrangement, or confirm that it isn’t included."> Housing terms or no housing</label>
        <label><input type="checkbox" autocomplete="off" data-next="Confirm who prepares each document, who files the application and which authority decides it."> Paperwork responsibilities</label>
      </fieldset>
      <p role="status" data-offer-progress></p>
      <button type="button" class="button" data-offer-reset>Clear my checks</button>
    </section>
    <h3>Example: an offer says accommodation is included</h3>
    <p>Ask the employer for the location, whether the room is shared, when you can move in, and what happens if the start date changes or the job ends early. If the offer is silent on these details, record them as unconfirmed rather than assuming they’re included.</p>
    <h3>When to pause</h3>
    <p>Stop and verify the details if the employer cannot be identified, the worksite changes without explanation, or someone asks for an urgent payment before you have written terms. An employer offer, adviser message and receipt do not substitute for an official decision.</p>
    <p><a href="/guides/europe-entry-level-seasonal-work-guide/">Use the entry-level work guide</a> or compare the offer checks for <a href="/germany/#country-offer-check">Germany</a>, <a href="/poland/#country-offer-check">Poland</a> and <a href="/serbia/#country-offer-check">Serbia</a>.</p>
  </section></div>
    ${renderContactSection({id:"services-contact",title:"Discuss the support you need",description:"Share your nationality, current residence, experience and preferred destination. We will discuss the scope and next steps before you decide."})}</article>`;
}
function insightCard(article) {
  return `<article class="insight-card reading-card" data-insight-category="${escapeHtml(article.category)}"><a class="insight-card-image" href="/insights/${article.slug}/">${editorialImage(article.image)}</a><div class="insight-card-copy"><p class="article-category">${escapeHtml(article.category)}</p><h2><a href="/insights/${article.slug}/">${escapeHtml(article.title)}</a></h2><p>${escapeHtml(article.excerpt)}</p><a class="text-link" href="/insights/${article.slug}/">Read article <span class="sr-only">: ${escapeHtml(article.title)}</span><span aria-hidden="true"> ↗</span></a></div></article>`;
}
function renderInsightsPage() {
  return `<article class="editorial-page">
    ${editorialHero("Insights for your next step", "Practical reading for workers and employers: international hiring, work-permit preparation, employer checks and life after arrival.", "Insights & resources", "team")}
    <div class="wrap editorial-body"><section class="insights-introduction reading-card"><h2>Make an informed plan</h2><p>Explore ten practical topics to help prepare your next step. Country-specific hiring, application requirements and workplace expectations should always be checked against the relevant employer and official authority.</p><p>These guides help you prepare and ask the right questions. Check current openings and eligibility with the employer, and confirm permit or visa requirements with the relevant authority.</p><nav class="regional-links" aria-label="Regional preparation guides"><a href="/#worker-markets">Choose your current country</a><a href="/guides/europe-work-guidance-from-africa/">Africa guide</a><a href="/guides/europe-work-guidance-from-gulf/">Gulf guide</a><a href="/services/">Explore our services</a></nav></section>
    <section aria-labelledby="article-library-title"><h2 id="article-library-title">Explore the articles</h2><div class="insight-filters" role="group" aria-label="Filter insights by category">${["All","Global Solutions","Legal Compliance"].map((category,i)=>`<button type="button" data-insight-filter="${category}" aria-pressed="${i===0}">${category}</button>`).join("")}</div><p class="insight-count" role="status" aria-live="polite" data-insight-count>10 articles</p><div class="insight-grid">${editorialContent.articles.map(insightCard).join("")}</div></section></div></article>`;
}
function articleSources(kind) {
  const labour={label:"Council of the European Union: skills shortages and human capital",url:"https://www.consilium.europa.eu/en/press/press-releases/2026/03/09/tackling-the-skills-shortage-council-adopts-recommendation-on-human-capital/"};
  const immigration={label:"European Union: immigration information",url:"https://european-union.europa.eu/live-work-study/immigration-eu_en"};
  const sources=kind==="labour"?[labour,immigration]:[immigration];
  return `<ul>${sources.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`).join("")}</ul>`;
}
function renderInsightArticle(article) {
  return `<article class="editorial-page insight-article"><div class="wrap article-top"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/insights/">Insights</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(article.title)}</span></nav></div>
    ${editorialHero(article.title,article.excerpt,article.category,article.image)}
    <div class="wrap article-layout"><aside class="article-aside reading-card"><p class="article-category">EU PathFinder Agency</p><p>General preparation guidance</p><nav aria-label="On this article"><a href="#article-overview">Overview</a><a href="#article-checklist">Preparation checklist</a><a href="#article-resources">Official resources</a><a href="#article-next">Next step</a></nav><a class="text-link" href="/insights/">← All insights</a></aside><div class="article-prose">
    <section id="article-overview" class="reading-card"><h2>What to consider</h2>${article.paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join("")}</section>
    <section id="article-checklist" class="reading-card"><h2>Your preparation checklist</h2><ul class="check-list">${article.checklist.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul></section>
    <section id="article-resources" class="reading-card"><h2>Check the official information</h2>${articleSources(article.source)}<p>For a particular application, follow the destination government or embassy’s current instructions. Rules, eligibility and application locations depend on your circumstances. For non-EU destinations, use that country’s own immigration authority.</p></section>
    <section id="article-next" class="reading-card"><h2>Turn your questions into a plan</h2><p>Tell us your nationality, current residence, occupation, experience and the destination you are considering. Keep sensitive documents out of the initial enquiry.</p><p>Recruitment or placement applies only under a separate written agreement. A job offer does not guarantee a visa or work permit.</p><a class="button button-gold" href="/services/#services-contact">Discuss your next step <span aria-hidden="true">↗</span></a></section>
    <section class="related-insights"><h2>Keep reading</h2>${editorialContent.articles.filter(x=>x.slug!==article.slug&&x.category===article.category).slice(0,2).map(x=>`<p><a href="/insights/${x.slug}/">${escapeHtml(x.title)}</a></p>`).join("")}</section></div></div></article>`;
}
const legalSubheadings=new Set(["Contact Information","Personal Information","Technical Information","Communication Information","Payment Information","Accuracy of Information","Withdrawal of Consent","Scope of Data Rights","Service Nature","Cancellation Requests","Refund Eligibility","Generally Non-Refundable Items","Refused Applications","Refund Processing","Refund Complaints"]);
function legalText(text) {
  return escapeHtml(text).replace(/https:\/\/(?:www\.)?eupathfinder\.agency/g,'<a href="https://eupathfinder.agency/">eupathfinder.agency</a>').replace(/\b(contact@eupathfinder\.agency|resolutions@eupathfinder\.agency)\b/g,'<a href="mailto:$1">$1</a>');
}
function renderLegalLines(lines) {
  let html="",items=[];
  const flush=()=>{if(items.length){html+=`<ul>${items.map(x=>`<li>${legalText(x)}</li>`).join("")}</ul>`;items=[];}};
  for(const text of lines){if(legalSubheadings.has(text)){flush();html+=`<h3>${escapeHtml(text)}</h3>`;}else if(text.length<88&&!/[.!?:]$/.test(text)&&!text.includes(":")&&!text.startsWith("EU PathFinder Agency")){items.push(text);}else{flush();html+=`<p>${legalText(text)}</p>`;}}flush();return html;
}
function legalSection(section) {
  return `<section class="reading-card legal-section" id="policy-${section.number}"><h2>${escapeHtml(section.title)}</h2>${renderLegalLines(section.lines)}${section.number===7?'<p><button type="button" data-analytics-settings>Analytics preferences</button> · <button type="button" data-ad-settings>Advertising preferences</button></p>':""}</section>`;
}
function renderPolicyPage(kind) {
  const policy=editorialContent.policy;
  const selection=kind==="refund-policy"?[20,3,19,23,24]:kind==="gdpr"?[5,10,11,12,13,14,16,24]:policy.sections.map(x=>x.number).filter(n=>![14,20].includes(n));
  const sections=selection.map(n=>policy.sections.find(s=>s.number===n));
  const title=kind==="refund-policy"?"Refund and cancellation policy":kind==="gdpr"?"GDPR notice and data rights":"Privacy policy";
  const intro=kind==="refund-policy"?"How to request cancellation, how refunds are assessed and how to contact the team. Mandatory consumer rights remain unaffected.":kind==="gdpr"?"How to contact EU PathFinder Agency about personal information and the rights that may apply under the GDPR.":"How EU PathFinder Agency handles website enquiries, communications and information provided during agreed services.";
  return `<article class="editorial-page legal-page">${editorialHero(title,intro,"Policies & information",null)}<div class="wrap policy-dates"><p>Effective: ${policy.effective} · Last updated: ${policy.updated}</p><nav class="regional-links" aria-label="Related policies"><a href="/privacy/">Privacy policy</a><a href="/gdpr/">GDPR notice</a><a href="/refund-policy/">Refund and cancellation</a><a href="/services/">Service scope</a></nav></div><div class="wrap article-layout"><aside class="article-aside reading-card"><h2>On this page</h2><nav aria-label="Policy sections">${sections.map(s=>`<a href="#policy-${s.number}">${escapeHtml(s.title)}</a>`).join("")}</nav></aside><div class="article-prose">${kind==="gdpr"?'<section class="reading-card"><h2>Where GDPR applies</h2><p>This notice explains our data-protection commitments and how to contact us. It is not a certification or a claim that GDPR applies to every interaction. The legal rights and obligations depend on the applicable law and circumstances.</p><p>Contact <a href="mailto:contact@eupathfinder.agency">contact@eupathfinder.agency</a> to ask about access, correction, deletion, restriction, portability, objection or withdrawal of consent. Do not send passport scans or sensitive records with an initial request.</p></section>':""}${kind==="refund-policy"?'<section class="reading-card"><h2>Before you pay</h2><p>Request a written service agreement, an itemised fee breakdown and the cancellation and refund terms for your particular service. The provisions below are subject to mandatory consumer rights and any applicable legal requirements.</p><p><a href="mailto:resolutions@eupathfinder.agency?subject=Cancellation%20or%20refund%20request">Email the refund team</a> · <a href="mailto:contact@eupathfinder.agency">Contact customer support</a></p></section>':""}${sections.map(legalSection).join("")}</div></div></article>`;
}
function renderClientSuccessPage() {
  const photoDetails = new Map(clientSuccessPhotos.map((photo) => [photo.file, photo]));
  const photoFiles = window.clientSuccessPhotoFiles ?? [...photoDetails.keys()];
  const photos = photoFiles.filter(file => photoDetails.has(file));
  const galleryItems = (files, defaultAlt, prioritizeFirst = false) => `
        <ul class="client-success-gallery" role="list">
          ${files.map((file, index) => {
            const { alt = defaultAlt, width, height } = photoDetails.get(file) ?? {};
            const dimensions = width && height ? ` width="${width}" height="${height}"` : "";
            return `<li>
              <figure>
                <img src="/images/client-success/${encodeURIComponent(file)}" alt="${escapeHtml(alt)}"${dimensions}
                  ${prioritizeFirst && index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
              </figure>
            </li>`;
          }).join("")}
        </ul>`;
  const photoGallery = photos.length
    ? `<section class="client-success-body" aria-labelledby="client-gallery-title">
        <h2 id="client-gallery-title">Client travel gallery</h2>
        <p class="client-gallery-note">These airport photos were shared with permission. They are a separate gallery, not a photo record of the Belarus case above.</p>
        ${galleryItems(photos, "Photo shared with EuPathFinder.Agency.", true)}
      </section>`
    : "";
  return `<article class="editorial-page client-success">
    <header class="wrap client-success-hero">
      <div class="client-success-intro">
        <h1>A New Chapter in Europe</h1>
        <p>Read a client travel story from our team and see photos shared with permission. Every work and visa application is assessed separately.</p>
      </div>
      <div class="client-success-mark" aria-hidden="true">
        <img class="client-success-brand" src="/brand-logo.png" width="120" height="130" alt="" decoding="async">
      </div>
    </header>
    <div class="wrap client-success-content">
      <section id="belarus-client-journey" class="client-success-body client-journey" aria-labelledby="belarus-journey-title">
        <p class="client-journey-label">Client travel story</p>
        <h2 id="belarus-journey-title">From Pakistan to Belarus</h2>
        <p>Four clients we supported travelled from Pakistan to Belarus. This story records their travel milestone. It does not report their employers, visa categories or employment outcomes.</p>
        <dl class="client-journey-facts">
          <div><dt>Departure</dt><dd>Pakistan</dd></div>
          <div><dt>Destination</dt><dd>Belarus</dd></div>
          <div><dt>Travel milestone</dt><dd>4 clients travelled</dd></div>
        </dl>
        <p class="client-journey-privacy">We’ve kept names, exact travel dates and personal documents private.</p>
      </section>
      ${photoGallery || '<p class="client-success-body">We’ll share client photos here with their permission.</p>'}
      <section class="client-success-contact">
        <div>
          <h2>Plan your next step</h2>
          <p>If you’re comparing destinations, start by checking the employer, written job terms and who handles the application. Use our <a href="/services/#check-a-work-offer">work-offer checklist</a> before you commit.</p>
          <p class="client-success-outcomes">Visa decisions are made by the destination’s immigration authority.</p>
        </div>
        <a class="button button-gold" href="/#contact">Speak with an adviser</a>
      </section>
    </div>
  </article>`;
}

function renderCanadaPage() {
  const message = "Hello EU PathFinder Agency, I would like information about Canada services.\nCurrent country of residence: \nOccupation and experience: \nPurpose of my enquiry: ";
  const work = "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/";
  const official = "https://www.canada.ca/en/immigration-refugees-citizenship/services/";
  const photo = editorialContent.photos.arrival;
  return `<article class="editorial-page canada-page">
    <header class="wrap client-success-hero canada-hero">
      <div class="client-success-intro">
        <p class="eyebrow">Canada</p>
        <h1>Planning to work in Canada?</h1>
        <p>Start with the two types of Canadian work permits. Then tell EU PathFinder Agency about your plans so we can discuss document preparation and relocation support.</p>
        <div class="hero-actions">
          <a class="button button-gold" href="${whatsappLink(whatsappNumber,message)}" target="_blank" rel="noopener noreferrer">Discuss Canada services on WhatsApp</a>
          <a class="text-link" href="${emailLink('Canada services enquiry',message)}">Email our team</a>
        </div>
      </div>
      <img class="canada-hero-photo" src="${photo.src}" alt="${escapeHtml(photo.alt)}" width="${photo.width}" height="${photo.height}" fetchpriority="high" decoding="async">
    </header>
    <nav class="wrap canada-page-nav" aria-label="On this page">
      <a href="#work-permits">Work permits</a>
      <a href="#other-canada-routes">Study, visit or immigrate</a>
      <a href="#canada-enquiries">Talk to our team</a>
    </nav>
    <div class="wrap canada-content">
      ${renderInternationalLandmark("Canada")}
      <section class="reading-card" id="work-permits" aria-labelledby="work-permits-title">
        <h2 id="work-permits-title">Canadian work permits at a glance</h2>
        <div class="canada-permits">
          <div>
            <h3>Employer-specific work permit</h3>
            <p>This permit limits where or for whom you can work according to its conditions. Ask the employer whether the role requires a Labour Market Impact Assessment (LMIA) or qualifies for an exemption, and what documents they will provide.</p>
            <a href="${work}employer-specific.html">Check employer-specific permit rules</a>
          </div>
          <div>
            <h3>Open work permit</h3>
            <p>This permit is not tied to a single employer. It is available only in certain situations, and restrictions may still apply. Check whether you meet an eligible category before planning around it.</p>
            <a href="${work}open-work-permit.html">Check open work permit eligibility</a>
          </div>
        </div>
        <p>A job offer by itself is not permission to work. Check the employer and written terms independently, then confirm your next step with <a href="${official}work-canada.html">Immigration, Refugees and Citizenship Canada (IRCC)</a>.</p>
      </section>
      <section class="reading-card" id="other-canada-routes" aria-labelledby="other-canada-routes-title">
        <h2 id="other-canada-routes-title">Other ways to come to Canada</h2>
        <ul>
          <li><a href="${official}study-canada.html">Study in Canada:</a> Check the rules for choosing a school and applying for a study permit.</li>
          <li><a href="${official}visit-canada.html">Visit Canada:</a> Check which travel document you need. Visiting and working are different purposes.</li>
          <li><a href="${official}immigrate-canada.html">Permanent immigration:</a> Compare routes such as Express Entry, the Provincial Nominee Program and family sponsorship. Each has its own requirements.</li>
        </ul>
        <p>Ask us what practical support is available for your plans. An enquiry does not establish eligibility.</p>
      </section>
      <section class="reading-card" id="canada-enquiries" aria-labelledby="canada-enquiries-title">
        <h2 id="canada-enquiries-title">What we can discuss with you</h2>
        <ul>
          <li>Non-sensitive documents and employment records to organize before your next step.</li>
          <li>Questions to take to a prospective employer and practical relocation planning.</li>
          <li>The service scope and what is included in a written agreement, before you pay anything.</li>
        </ul>
        <p>Tell us where you live, what work experience you have and whether you already have an offer. Please do not send passport scans or sensitive records in your first message.</p>
        <p>Employers make hiring decisions. For paid Canadian immigration advice or representation, confirm the individual is <a href="${official}immigration-citizenship-representative/choose.html">authorized under Canadian rules</a>. IRCC makes immigration decisions.</p>
        <div class="hero-actions">
          <a class="button button-gold" href="${whatsappLink(whatsappNumber,message)}" target="_blank" rel="noopener noreferrer">Ask about Canada services</a>
          <a class="text-link" href="/#destinations">Compare European destinations</a>
        </div>
      </section>
    </div>
  </article>`;
}

function renderAgencyInformationPage(kind) {
  const isAbout = kind === "about";
  const title = isAbout ? "About EU PathFinder Agency" : "Website and service terms";
  const intro = isAbout
    ? "EU PathFinder Agency helps eligible applicants secure jobs with overseas employers. As an independent intermediary, we coordinate with employers to confirm vacancy details, explain job requirements and help applicants obtain employer-issued documents for their work authorisation and visa applications."
    : "This page explains how to use the information on our site and what to confirm before agreeing to a service.";
  const body = isAbout
    ? `<section class="reading-card" id="what-we-check" aria-labelledby="about-check-title">
        <p class="eyebrow">Before you proceed</p>
        <h2 id="about-check-title">What We Check</h2>
        <p>When you enquire about a listed role, we go back to the employer to confirm the details that matter to you.</p>
        <dl class="about-check-grid">
          <div><dt>Who is hiring</dt><dd>Confirm the legal employer and where the work takes place.</dd></div>
          <div><dt>Whether the role is open</dt><dd>Check whether the employer is still recruiting and what they require.</dd></div>
          <div><dt>What the job involves</dt><dd>Ask for written duties, hours, contract terms and any housing arrangements.</dd></div>
          <div><dt>Who handles the paperwork</dt><dd>Identify the employer documents needed and who is responsible for the next step.</dd></div>
        </dl>
        <p><a class="text-link" href="/services/#check-a-work-offer">Read the work-offer checklist</a></p>
      </section>
      <section class="reading-card">
        <h2>International Employment Facilitation and Documentation Coordination</h2>
        <h3>Our Services</h3>
        <ol>
          <li><strong>Employer Engagement:</strong> We speak directly with overseas employers to identify vacancies and confirm the roles, requirements and employment terms they provide.</li>
          <li><strong>Vacancy Publication:</strong> We publish employer-confirmed vacancy information so you can compare roles and enquire about positions that match your experience.</li>
          <li><strong>Availability Verification:</strong> When you enquire, we check with the employer whether the role is still open and whether the requirements have changed.</li>
          <li><strong>Applicant Coordination:</strong> We explain the next steps and help you communicate with the prospective employer throughout the process.</li>
          <li><strong>Employment Documentation:</strong> When an employer moves forward with your application, we coordinate the preparation and delivery of the documents the employer provides to support it.</li>
        </ol>
        <p><a href="/services/">Explore Our Services</a> · <a href="/vacancies/">Browse Vacancy Information</a></p>
      </section>
      <section class="reading-card" id="who-does-what" aria-labelledby="about-roles-title">
        <h2 id="about-roles-title">Who Does What</h2>
        <dl class="about-roles-grid">
          <div><dt>EU PathFinder Agency</dt><dd>We help you explore roles, communicate with employers and coordinate employer-issued documents.</dd></div>
          <div><dt>The Employer</dt><dd>The employer selects candidates and issues job offers, contracts and its supporting paperwork.</dd></div>
          <div><dt>Government Authorities</dt><dd>The relevant authorities decide work authorisation and visa applications. A job offer is not a visa decision.</dd></div>
        </dl>
        <p>We are not the employer and do not issue job offers, work permits or visas. Recruitment or placement support requires a separate written agreement.</p>
      </section>
      <section class="reading-card" id="client-travel-story" aria-labelledby="about-travel-title">
        <p class="eyebrow">Client travel story</p>
        <h2 id="about-travel-title">A Travel Milestone in Belarus</h2>
        <ol class="about-check-grid">
          <li><strong>Before travel:</strong> EU PathFinder supported a group of four clients.</li>
          <li><strong>Travel milestone:</strong> All four travelled to Belarus.</li>
        </ol>
        <p>The story records their travel, not an employment outcome. We’ve kept names and personal documents private.</p>
        <p><a class="text-link" href="/client-success/#belarus-client-journey">Read the client travel story</a></p>
      </section>
      <section class="reading-card"><h2>Our Commitment</h2><p>We’ll explain what the employer has confirmed, what still needs checking and what you need to do next, so you can make an informed decision before proceeding.</p></section>
      <section class="reading-card" id="business-information">
        <h2>Business Information</h2>
        <p><strong>Trading Name:</strong> EU PathFinder Agency</p>
        <p><strong>Services:</strong> Overseas Employment Facilitation and Coordination of Employer-Issued Documentation</p>
        <p><strong>Website:</strong> <a href="/">www.eupathfinder.agency</a></p>
        <h3>Service Enquiries</h3>
        <p><strong>Middle East &amp; Africa:</strong> <a href="tel:${callNumber}">Call</a> or <a href="${whatsappLink(callNumber)}">WhatsApp +44 7822 037104</a>.</p>
        <p><strong>All Other Regions:</strong> <a href="${whatsappLink(otherRegionsNumber)}">WhatsApp +1 469 626 8272</a>.</p>
        <p><strong>Email:</strong> <a href="mailto:${contactEmail}">${contactEmail}</a></p>
        <h3>Refunds, Cancellations and Complaints</h3>
        <p><strong>Call:</strong> <a href="tel:${complaintsNumber}">+1 289 914 3132</a></p>
        <p><strong>Email:</strong> <a href="mailto:${resolutionsEmail}">${resolutionsEmail}</a></p>
      </section>`
    : `<section class="reading-card"><h2>Use the guides to prepare</h2><p>Our guides are general information, not a decision on your eligibility or a confirmed job offer. Verify current requirements with the relevant authority and confirm any offer directly with the named employer.</p></section><section class="reading-card"><h2>Confirm your service in writing</h2><p>Before you agree to a paid service, confirm who does each step, what is included, and the terms that apply to your case. See our <a href="/refund-policy/">Refund and Cancellation Policy</a> and <a href="/privacy/">Privacy Policy</a>. This page does not replace your written agreement or limit mandatory rights.</p></section>`;
  return `<article class="editorial-page services-editorial">${editorialHero(title,intro,"EU PathFinder Agency","meeting")}<div class="wrap editorial-body">${body}<section class="reading-card"><h2>Contact us</h2><p>Read our <a href="/legal-notice/">Legal Notice</a> and <a href="/disclaimer/">Disclaimer</a>. For enquiries, use the <a href="/#contact">contact details on our website</a>. For written cancellations, use the address in the <a href="/refund-policy/">refund policy</a>.</p></section></div></article>`;
}

const publicVacancyRows = [
  {
    "id": "epf-01",
    "country": "Albania",
    "title": "Marine repair and shipbuilding specialist",
    "workers": 40,
    "description": "Ship repair, welding and steel fabrication at shipyards. Professional marine trade experience required. Accommodation listed."
  },
  {
    "id": "epf-02",
    "country": "Belarus",
    "title": "Agricultural worker",
    "workers": 50,
    "description": "Livestock, orchards, field or greenhouse work. Eight-hour workday, accommodation and one meal per day listed."
  },
  {
    "id": "epf-03",
    "country": "Belgium",
    "title": "Manufacturing loader and warehouse packer",
    "workers": 30,
    "description": "Liège or Charleroi. 38 hours/week on shifts; 12-month renewable contract. Working French required; on-the-job training listed. Employer-assisted accommodation arrangements."
  },
  {
    "id": "epf-04",
    "country": "Bulgaria",
    "title": "Hotel staff, Varna, 2027 season",
    "workers": 40,
    "description": "Wait service, kitchen assistance, cleaning and housekeeping. Listed season: 1 May–30 September 2027. Accommodation and health insurance listed."
  },
  {
    "id": "epf-05",
    "country": "Bulgaria",
    "title": "Resort hotel staff, summer 2027",
    "workers": 40,
    "description": "Housekeeping, kitchens, wait service, reception and related resort roles. Listed season: late May–15 October 2027. Accommodation listed."
  },
  {
    "id": "epf-06",
    "country": "Czech Republic",
    "title": "Non-seasonal warehouse and general workers",
    "workers": 40,
    "description": "Storage, stock sorting, labeling and crop-production assistance. 40 hours/week; accommodation listed."
  },
  {
    "id": "epf-07",
    "country": "Czech Republic",
    "title": "Seasonal construction, cleaning, warehouse and forestry workers",
    "workers": null,
    "description": "Seasonal roles across four sectors. 40 hours/week; accommodation listed."
  },
  {
    "id": "epf-08",
    "country": "Czech Republic",
    "title": "Warehouse worker, two-year contract",
    "workers": 40,
    "description": "Warehouse duties; listed two-year contract, 40 hours/week and accommodation."
  },
  {
    "id": "epf-09",
    "country": "Czech Republic",
    "title": "Warehouse and storage workers",
    "workers": 40,
    "description": "Storage, picking, labeling and sorting; the listing also mentions crop-production support. Five days, 40 hours/week; accommodation listed."
  },
  {
    "id": "epf-10",
    "country": "Germany",
    "title": "Construction worker, Hamburg",
    "workers": 40,
    "description": "Construction support in Hamburg. Technical qualifications and relevant experience preferred. Accommodation is listed at worker cost."
  },
  {
    "id": "epf-11",
    "country": "Germany",
    "title": "Hotel cleaning staff, Hamburg",
    "workers": 40,
    "description": "Hotel cleaning in Hamburg. No specialist qualifications listed in the detailed description. Accommodation is listed at worker cost."
  },
  {
    "id": "epf-12",
    "country": "Germany",
    "title": "Poultry truck worker",
    "workers": 40,
    "description": "Unload and process poultry trucks. 35 hours/week, Monday–Friday. Accommodation is listed at worker cost."
  },
  {
    "id": "epf-13",
    "country": "Greece",
    "title": "Construction and restoration support worker, Mount Athos",
    "workers": 30,
    "description": "Site preparation, material handling and restoration support. 40 hours/week and a 12-month renewable contract listed. Accommodation, meals and work clothes listed."
  },
  {
    "id": "epf-14",
    "country": "Hungary",
    "title": "Seasonal agricultural worker",
    "workers": 40,
    "description": "Picking, sorting, packing and plant care. Six-month contract with possible extension and accommodation listed."
  },
  {
    "id": "epf-15",
    "country": "Kyrgyzstan",
    "title": "Experienced tailor",
    "workers": 40,
    "description": "Skilled tailoring; pay depends on skill and experience. 40 hours/week and accommodation listed."
  },
  {
    "id": "epf-16",
    "country": "Latvia",
    "title": "Construction assistant",
    "workers": 40,
    "description": "Materials handling, site preparation, scaffold support and supervised tool use. 40 hours/week; training and health insurance listed."
  },
  {
    "id": "epf-17",
    "country": "Moldova",
    "title": "Construction worker",
    "workers": 40,
    "description": "Masonry, concrete, painting, electrical, tiling and other construction trades. 40 hours/week; accommodation and formal employment contract listed."
  },
  {
    "id": "epf-18",
    "country": "Moldova",
    "title": "Additional construction listing",
    "workers": null,
    "description": "This entry is being reviewed for overlap. See the main Moldova construction listing for enquiries.",
    "review": true
  },
  {
    "id": "epf-19",
    "country": "Montenegro",
    "title": "Hotel, restaurant and construction staff",
    "workers": 40,
    "description": "Work in hospitality or construction. Monday–Friday, eight hours/day; optional Saturday work and accommodation listed."
  },
  {
    "id": "epf-20",
    "country": "North Macedonia",
    "title": "Warehouse worker, Skopje",
    "workers": null,
    "description": "Goods handling, packing, labeling and stock control. 40 hours/week; accommodation, local transport and work clothing listed."
  },
  {
    "id": "epf-21",
    "country": "Poland",
    "title": "Beef packaging worker, Myślachowice",
    "workers": 40,
    "description": "Meat packaging, vacuum equipment, scanning and picking. Chilled workspace. Accommodation, lunch and transport listed."
  },
  {
    "id": "epf-22",
    "country": "Poland",
    "title": "Beef packing worker, Końskowola",
    "workers": 40,
    "description": "Beef packing, labeling, vacuum equipment and warehouse handling. Chilled workspace. Accommodation, lunch and transport listed."
  },
  {
    "id": "epf-23",
    "country": "Poland",
    "title": "International C+E truck driver",
    "workers": 25,
    "description": "Poland and EU routes; 6/2 or 8/2 rotations listed. B and C+E licences, IDP and communicative English listed. Housing at worker cost."
  },
  {
    "id": "epf-24",
    "country": "Poland",
    "title": "Poultry processing worker, Smolina",
    "workers": 40,
    "description": "Sorting, cutting, packing and processing-equipment duties. Chilled workspace; accommodation and transport listed."
  },
  {
    "id": "epf-25",
    "country": "Poland",
    "title": "Poultry farm and processing worker, Daszyna",
    "workers": 40,
    "description": "Sorting, packing and weighing poultry. Accommodation, lunch and work clothing listed."
  },
  {
    "id": "epf-26",
    "country": "Portugal",
    "title": "Seasonal agricultural worker",
    "workers": 40,
    "description": "Seasonal agricultural work. Eight-hour workday and accommodation listed."
  },
  {
    "id": "epf-27",
    "country": "Romania",
    "title": "Cleaner",
    "workers": 40,
    "description": "Cleaning work; accommodation and work clothing listed. Five-day schedule in the detailed description."
  },
  {
    "id": "epf-28",
    "country": "Romania",
    "title": "Construction worker",
    "workers": 40,
    "description": "Maintenance, decorating and general construction trades. Accommodation and work clothing listed."
  },
  {
    "id": "epf-29",
    "country": "Romania",
    "title": "Courier",
    "workers": 40,
    "description": "Deliveries by foot, bicycle, moped or car. Accommodation and transport listed. Earnings vary with performance."
  },
  {
    "id": "epf-30",
    "country": "Romania",
    "title": "Housekeeper, nanny or caregiver",
    "workers": 40,
    "description": "Household, childcare or elder-care work depending on assignment. Caregiver roles list medical education; conversational Romanian or English listed."
  },
  {
    "id": "epf-31",
    "country": "Serbia",
    "title": "Cleaner and hygiene specialist",
    "workers": 30,
    "description": "Office and construction-site cleaning. Primary education required. 40 hours/week, Monday–Friday; accommodation listed, meals not included. Listed overtime premium: 26%."
  },
  {
    "id": "epf-32",
    "country": "Serbia",
    "title": "Construction helper",
    "workers": 70,
    "description": "Assist tradespeople, handle materials and help keep worksites clean. Primary education and fitness for manual work listed. 40 hours/week; accommodation listed, meals not included. Listed overtime premium: 26%."
  },
  {
    "id": "epf-33",
    "country": "Serbia",
    "title": "Driver",
    "workers": 10,
    "description": "Transport staff and materials and maintain vehicle records. Secondary education and a valid Category B licence required. 40 hours/week; accommodation listed, meals not included. Listed overtime premium: 26%."
  },
  {
    "id": "epf-34",
    "country": "Serbia",
    "title": "Loading and unloading worker",
    "workers": 70,
    "description": "Handle materials in warehouses and on worksites. Primary education and fitness for manual work listed. 40 hours/week; accommodation listed, meals not included. Listed overtime premium: 26%."
  }
];
const vacancyCountryId = name => 'vacancies-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
function vacancyWhatsApp(role = '') {
  const message = role ? `Hello EuPathFinder Agency, I’m asking about ${role}. Please confirm availability, written job terms and your service quote.` : 'Hello EuPathFinder Agency, please tell me about a vacancy and your service quote.';
  const query = encodeURIComponent(message);
  return `<div class="vacancy-contact-links"><a href="https://wa.me/447822037104?text=${query}">WhatsApp · Middle East &amp; Africa</a><a href="https://wa.me/14696268272?text=${query}">WhatsApp · All Other Regions</a></div>`;
}
function renderVacancyCatalogue() {
  const countries = [...new Set(publicVacancyRows.map(r => r.country))];
  return `<article class="editorial-page vacancy-catalogue">
    ${editorialHero('Overseas vacancy catalogue', 'Browse roles by country. Message us on WhatsApp to ask about current availability, written job terms and a service quote.', 'Work opportunities', 'logistics')}
    <div class="wrap editorial-body">
      <section class="reading-card" aria-labelledby="vacancy-catalogue-choose"><h2 id="vacancy-catalogue-choose">Choose a country</h2><nav class="regional-links" aria-label="Countries in the vacancy catalogue">${countries.map(c => `<a href="#${vacancyCountryId(c)}">${escapeHtml(c)}</a>`).join('')}</nav><p>Images are illustrations, not photos of the employer or worksite. Worker numbers show the employer request listed, not how many places remain. Employers select candidates; the relevant authorities decide visas and permits.</p></section>
      <section class="reading-card vacancy-finder" id="job-finder" aria-labelledby="job-finder-title" hidden>
        <h2 id="job-finder-title">Find roles that fit your experience</h2>
        <p>Choose what you do and where you’d like to work. This search uses the listings below, not a live availability or eligibility check.</p>
        <form data-job-finder-form>
          <div class="job-finder-fields">
            <label>Type of work <select name="sector"><option value="">Any type of work</option></select></label>
            <label>Destination <select name="country"><option value="">Any destination</option></select></label>
            <label>Language you can use at work <select name="language"><option value="">Any or not stated</option></select></label>
          </div>
          <div class="shortlist-controls"><button type="submit">Find roles</button><button type="reset">Reset filters</button></div>
        </form>
        <div data-job-finder-results hidden>
          <h3 data-job-finder-heading tabindex="-1">Matching listings</h3>
          <p role="status" data-job-finder-summary></p>
          <ul data-job-finder-list></ul>
          <a href="#shortlist">View job shortlist</a>
        </div>
        <p class="job-finder-note">Your choices stay on this page. When a language isn’t listed, ask our team before applying.</p>
      </section>
      <section class="reading-card vacancy-shortlist" id="shortlist" aria-labelledby="shortlist-title" hidden>
        <h2 id="shortlist-title" tabindex="-1">Job shortlist</h2>
        <p data-shortlist-guide>Save up to eight roles, then ask about all of them in one WhatsApp message.</p>
        <p class="shortlist-notice" role="status" data-shortlist-status></p>
        <ul data-shortlist-list></ul>
        <div data-shortlist-actions hidden>
          <div class="shortlist-controls"><button type="button" data-shortlist-copy>Copy share link</button><button type="button" data-shortlist-clear>Clear shortlist</button></div>
          <label data-shortlist-fallback hidden>Copy this link <input type="url" readonly></label>
          <p>Choose your WhatsApp region. Review the draft there before sending.</p>
          <div class="vacancy-contact-links"><a data-shortlist-wa="447822037104">WhatsApp · Middle East &amp; Africa</a><a data-shortlist-wa="14696268272">WhatsApp · All Other Regions</a></div>
        </div>
      </section>
      <nav class="shortlist-mobile" id="shortlist-mobile" aria-label="Job shortlist shortcut" hidden>
        <span data-shortlist-count></span>
        <a href="#shortlist">View shortlist</a>
      </nav>
      ${countries.map(country => `<section class="vacancy-country" id="${vacancyCountryId(country)}" aria-labelledby="${vacancyCountryId(country)}-heading"><h2 id="${vacancyCountryId(country)}-heading">${escapeHtml(country)}</h2><div class="vacancy-catalogue-grid">${publicVacancyRows.filter(r=>r.country===country).map(r => `<article class="reading-card vacancy-catalogue-card" id="${r.id}" aria-labelledby="${r.id}-title"><img class="vacancy-catalogue-art" src="/images/vacancies/${r.id}.jpg" width="640" height="640" loading="lazy" decoding="async" alt=""><div class="vacancy-catalogue-copy"><p class="eyebrow">${r.id.toUpperCase()} · ${r.review?'Under review':'Listed role'}</p><h3 id="${r.id}-title">${escapeHtml(r.title)}</h3><p>${escapeHtml(r.description)}</p>${r.workers ? `<p><strong>Listed request:</strong> ${r.workers} workers</p>` : ''}${r.review?'':`${vacancyWhatsApp(`${r.id.toUpperCase()} – ${r.title}, ${r.country}`)}<div class="shortlist-controls" data-shortlist-country="${escapeHtml(r.country)}"></div>`}</div></article>`).join('')}</div></section>`).join('')}
      <section class="reading-card"><h2>Before you apply</h2><p>Ask for the employer’s legal name, actual worksite, written pay and hours, contract dates, and any housing or insurance terms. Send only the role reference and a short description of your experience in your first message, not passport scans or payment details.</p>${vacancyWhatsApp()}<p><a href="/application-process/">Application process</a> · <a href="/legal-notice/">Legal notice</a> · <a href="/disclaimer/">Disclaimer</a></p></section>
    </div></article>`;
}

function renderEditorialPublication(page) {
  if (page.slug === "vacancies") return renderVacancyCatalogue();
  if (["destinations","work-with-us","application-process","legal-notice","disclaimer","armenia","hong-kong","saudi-arabia"].includes(page.slug)) return renderServiceInformation(page);
  if (["about","terms"].includes(page.slug)) return renderAgencyInformationPage(page.slug);
  if (page.slug === "canada") return renderCanadaPage();
  if (page.slug === "client-success") return renderClientSuccessPage();
  if(page.slug==="services")return renderFocusedServicesPage();
  if(page.slug==="insights")return renderInsightsPage();
  if(["gdpr","refund-policy"].includes(page.slug))return renderPolicyPage(page.slug);
  const article=editorialContent.articles.find(a=>'insights/'+a.slug===page.slug);
  return article?renderInsightArticle(article):renderNotFound();
}
function setupInsightFilters() {
  const buttons=document.querySelectorAll('[data-insight-filter]');
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.insightFilter;let count=0;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('[data-insight-category]').forEach(card=>{card.hidden=category!=="All"&&card.dataset.insightCategory!==category;if(!card.hidden)count++;});
    const status=document.querySelector('[data-insight-count]');if(status)status.textContent=`${count} ${count===1?'article':'articles'}`;
  }));
}

/* Original EuPathFinder content. Destination entries are preparation guides. */
const destinationOverview = [
  ["armenia","Armenia","Asia & Caucasus","Ask who prepares the employment-based residence application."],
  ["belarus","Belarus","Other Europe","Check employer paperwork separately from entry and stay."],
  ["belgium","Belgium","European Union","Identify the region where the work will take place."],
  ["bulgaria","Bulgaria","European Union","Match the employer, role and workplace across your records."],
  ["czechia","Czechia","European Union","Check whether the offered role needs a registered vacancy reference."],
  ["germany","Germany","European Union","Compare job duties with any qualification and recognition questions."],
  ["greece","Greece","European Union","Confirm contract dates and accommodation terms for seasonal roles."],
  ["hong-kong","Hong Kong","Asia & Caucasus","Check which employment route the employer proposes."],
  ["latvia","Latvia","European Union","Check which permission you need before starting work."],
  ["lithuania","Lithuania","European Union","Confirm where to apply given your nationality and residence."],
  ["moldova","Moldova","Other Europe","Separate the job contract from any entry or residence decision."],
  ["poland","Poland","European Union","Check who hires you if a staffing firm and worksite are different."],
  ["portugal","Portugal","European Union","Identify the steps before departure and after arrival."],
  ["romania","Romania","European Union","Ask the employer who supplies each part of the application."],
  ["serbia","Serbia","Other Europe","Pin down the proposed work route and current application stage."],
  ["slovakia","Slovakia","European Union","Compare the occupation, workplace and start date across the documents."],
  ["spain","Spain","European Union","Check what the employer handles and where you apply."],
  ["ukraine","Ukraine","Other Europe","Check current official travel advice and workplace conditions first."]
];

const internationalPlanning = [
  ["Europe","Germany","Compare the offered duties with your qualifications and check whether formal recognition is needed for the occupation. Ask the employer which work route they plan to support.","https://www.make-it-in-germany.com/en/visa-recognition","germany"],
  ["Europe","Spain","For a specialist role, ask whether the employer is pursuing the highly qualified professional route or another authorisation. Confirm who files and where you complete any visa step.","https://ciudadaniaexterior.inclusion.gob.es/en/web/unidadgrandesempresas/profesionales-altamente-cualificados","spain"],
  ["Europe","United Kingdom","For the Skilled Worker route, check the employer’s sponsorship and the occupation code before committing. If you change jobs or employers, check whether you must update your permission before starting.","https://www.gov.uk/skilled-worker-visa","uk"],
  ["Europe","Portugal","Separate the residence-visa step from the residence-permit step. Ask the employer for the written work terms and check which records the consulate and AIMA each need.","https://aima.gov.pt/pt/trabalhar","portugal"],
  ["Europe","France","Ask whether your situation requires the employer to obtain work authorisation. Check that the proposed start date and contract match the employment and immigration steps.","https://www.service-public.fr/particuliers/vosdroits/F2728","france"],
  ["Europe","Netherlands","If using the highly skilled migrant route, look up the exact legal employer in the IND recognised sponsor register. Ask which records the sponsor will submit for you.","https://ind.nl/en/residence-permits/work/highly-skilled-migrant","netherlands"],
  ["Europe","Estonia","Ask whether the employer plans to register short-term employment or support a residence permit for employment. Check what gives you permission to be in Estonia as well as to work.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-estonia_en","estonia"],
  ["Europe","Austria","Check how your job, qualifications and employer fit the proposed work route. Ask what would change if you move to a different employer.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","austria"],
  ["Europe","Belgium","Identify the region where you will actually work, not just the head office. Ask the employer which regional authority handles its part of the application.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","belgium"],
  ["Europe","Croatia","For hospitality or seasonal work, confirm the worksite, shift schedule and accommodation in writing. Check that the proposed permission covers your employment dates.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","croatia"],
  ["Europe","Czechia","If the employer proposes an Employee Card, ask for the relevant vacancy reference and verify that the occupation and workplace match the written offer.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","czechia"],
  ["Europe","Denmark","Ask which work scheme the employer intends to use and check whether your exact occupation and terms fit it. Keep the start date conditional on the correct permission.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","denmark"],
  ["Europe","Finland","Match the role to the proposed permit category. Ask the employer which employment details it will provide and compare them with your signed contract.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","finland"],
  ["Europe","Ireland","Check permit eligibility for the exact occupation and distinguish the employment permit, entry visa if needed, and registration after arrival.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","ireland"],
  ["Europe","Italy","Before paying or travelling, ask how the employer will confirm that its filing has been accepted. Keep the employer’s authorisation and your own visa or residence paperwork separate.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","italy"],
  ["Europe","Lithuania","Ask the employer to identify the route and filing channel. Check where you may submit based on your citizenship and current lawful residence.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","lithuania"],
  ["Europe","Luxembourg","Ask whether you need prior authorisation before travel and what to do after arrival. Keep copies of employment and address records for any registration.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","luxembourg"],
  ["Europe","Malta","Confirm whether the employer intends to support a Single Permit. Check the specific job and employer your application names before agreeing to a start date.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","malta"],
  ["Europe","Norway","If considering a skilled-worker permit, check how your training relates to the position and whether the offer meets the requirements for that route.","https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/","norway"],
  ["Europe","Poland","Ask whether a staffing company or the worksite operator is your legal employer. Check that your work authorisation and right to stay cover the arrangement.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","poland"],
  ["Europe","Romania","Ask the employer which authorisation it must obtain and when you should begin your own visa or residence step. Compare the proposed duties across the records.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","romania"],
  ["Europe","Sweden","Ask who starts the application and who supplies the offer and insurance information. Check the official requirements before choosing a first workday.","https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en","sweden"],
  ["Europe","Switzerland","Ask the employer which canton will handle the application and which rules apply to your nationality. Confirm that the employer intends to pursue the required authorisation.","https://www.sem.admin.ch/en/non-eu-efta-nationals","switzerland"],
  ["Asia & Middle East","Türkiye","Ask the employer to identify the correct application channel and its part of the process. Check which permission is needed before starting work and what happens if the job changes.","https://www.csgb.gov.tr/uigm/en/","turkey"],
  ["Asia & Middle East","Japan","Ask which status of residence fits the actual work and whether a Certificate of Eligibility is part of that route. Check instructions with the Japanese mission responsible for your application.","https://www.mofa.go.jp/j_info/visit/visa/long/index.html"],
  ["Asia & Middle East","Philippines","If your employer proposes the 9G pre-arranged employment route, ask how the employer will handle the petition and how it relates to any labour-side requirements.","https://immigration.gov.ph/pre-4-arranged-employment-visa-9g/"],
  ["Asia & Middle East","Saudi Arabia","Ask the employer to identify the visa category and check that your occupation and contract match. Brief travel and employment are different purposes; confirm the correct route before leaving.","https://my.gov.sa/en/services/2691970","saudi-arabia"],
  ["Asia & Middle East","Singapore","Ask the employer which pass category fits the job. Check its category-specific rules and confirm what must happen before your first day at work.","https://www.mom.gov.sg/passes-and-permits"],
  ["Asia & Middle East","United Arab Emirates","Confirm whether the employer is on the mainland or in a free zone and which authority handles the case. Compare the signed offer with the work-permit and residence steps.","https://icp.gov.ae/en/services/icp-service-packages/work-in-uae-package/"],
  ["Americas","Brazil","Use the official labour-residence guidance to identify the route for your written contract. Check document authentication and translation requirements before sending originals.","https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/portal-de-imigracao-laboral/autorizacao-de-residencia-laboral-1/autorizacao-de-residencia-laboral"],
  ["Americas","Canada","Check whether the proposed work permit is employer-specific. Ask the employer what evidence supports the offer and check whether a labour market assessment or an exemption applies.","https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/employer-specific.html","canada"],
  ["Americas","United States","Ask which temporary-worker category fits the job and who files any required petition. Read the category-specific restrictions before relying on a start date or planning a change of employer.","https://www.uscis.gov/working-united-states/temporary-nonimmigrant-workers"],
  ["Oceania","Australia","Ask the employer which sponsored stream fits the occupation and which parts of sponsorship, nomination and the applicant’s file remain outstanding.","https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/explore-options-for-employers"],
  ["Oceania","New Zealand","For an Accredited Employer Work Visa, check the employer’s accreditation and confirm the job offer is for the agreed role and worksite before you apply.","https://www.immigration.govt.nz/visas/accredited-employer-work-visa/"],
  ["Africa","South Africa","Confirm with Home Affairs which work-visa category fits your occupation and whether qualifications or employer documents must be assessed. Do not assume a job offer alone gives permission to start.","https://www.gov.za/about-government/government-system/home-affairs"]
];

const internationalLandmarks = {
  "Australia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sydney_opera_house_side_view.jpg/330px-Sydney_opera_house_side_view.jpg","Sydney Opera House and Sydney Harbour","Mfield, Matthew Field, http://www.photography.mattfield.com","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Sydney_opera_house_side_view.jpg"],
  "Austria": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Wien_-_Schloss_Sch%C3%B6nbrunn.JPG/330px-Wien_-_Schloss_Sch%C3%B6nbrunn.JPG","Schönbrunn Palace, Vienna","C.Stadler/Bwag","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Wien_-_Schloss_Sch%C3%B6nbrunn.JPG"],
  "Belgium": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Grand-Place%2C_Brussels_-_panorama%2C_June_2018.jpg/330px-Grand-Place%2C_Brussels_-_panorama%2C_June_2018.jpg","Grand-Place, Brussels","Celuici","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Grand-Place,_Brussels_-_panorama,_June_2018.jpg"],
  "Brazil": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg/330px-Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg","Iguaçu Falls on the Brazil–Argentina border","Mariordo (Mario Roberto Durán Ortiz)","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg"],
  "Canada": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/3Falls_Niagara.jpg/330px-3Falls_Niagara.jpg","Niagara Falls from the Canadian side","Saffron Blaze","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:3Falls_Niagara.jpg"],
  "Croatia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Dubrovnik_s_24.jpg/330px-Dubrovnik_s_24.jpg","Dubrovnik Old Town","Miroslav.vajdic","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Dubrovnik_s_24.jpg"],
  "Czechia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg/330px-Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg","Charles Bridge, Prague","A.Savin","FAL","http://artlibre.org/licence/lal/en","https://commons.wikimedia.org/wiki/File:Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg"],
  "Denmark": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/The_Nyhavn_Canal_3.jpg/330px-The_Nyhavn_Canal_3.jpg","Nyhavn, Copenhagen","European Commission","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:The_Nyhavn_Canal_3.jpg"],
  "Estonia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Old_Town_of_Tallinn%2C_Tallinn%2C_Estonia_-_panoramio_%2858%29.jpg/330px-Old_Town_of_Tallinn%2C_Tallinn%2C_Estonia_-_panoramio_%2858%29.jpg","Tallinn Old Town","Ben Bender","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Old_Town_of_Tallinn,_Tallinn,_Estonia_-_panoramio_(58).jpg"],
  "Finland": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Kirkko3.png/330px-Kirkko3.png","Helsinki Cathedral","Manster323","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Kirkko3.png"],
  "France": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/330px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg","Eiffel Tower, Paris","Benh LIEU SONG","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Tour_Eiffel_Wikimedia_Commons_(cropped).jpg"],
  "Germany": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/330px-Brandenburger_Tor_abends.jpg","Brandenburg Gate, Berlin","Thomas Wolf, www.foto-tw.de","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg"],
  "Ireland": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Cliffs-Of-Moher-OBriens-From-South.JPG/330px-Cliffs-Of-Moher-OBriens-From-South.JPG","Cliffs of Moher","Bjørn Christian Tørrissen","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Cliffs-Of-Moher-OBriens-From-South.JPG"],
  "Italy": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/330px-Colosseo_2020.jpg","Colosseum, Rome","FeaturedPics","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"],
  "Japan": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Autumn_leaf_color_and_Mount_Fuji_from_Lake_Kawaguchi.jpg/330px-Autumn_leaf_color_and_Mount_Fuji_from_Lake_Kawaguchi.jpg","Mount Fuji from Lake Kawaguchi","Alpsdake","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Autumn_leaf_color_and_Mount_Fuji_from_Lake_Kawaguchi.jpg"],
  "Lithuania": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Traku_pilis_by_Augustas_Didzgalvis.jpg/330px-Traku_pilis_by_Augustas_Didzgalvis.jpg","Trakai Island Castle","BigHead","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Traku_pilis_by_Augustas_Didzgalvis.jpg"],
  "Luxembourg": ["https://upload.wikimedia.org/wikipedia/commons/1/19/Adolphe_Bridge_%28LU%29_2006-09.jpg","Adolphe Bridge, Luxembourg City","Kaap bij Sneeuw","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Adolphe_Bridge_(LU)_2006-09.jpg"],
  "Malta": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Blick_auf_Valletta_vom_Grand_Harbour._-_panoramio.jpg/960px-Blick_auf_Valletta_vom_Grand_Harbour._-_panoramio.jpg","Valletta from Grand Harbour","Martin Furtschegger","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Blick_auf_Valletta_vom_Grand_Harbour._-_panoramio.jpg"],
  "Netherlands": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/KinderdijkMolens02.jpg/330px-KinderdijkMolens02.jpg","Kinderdijk windmills","Lucas Hirschegger","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:KinderdijkMolens02.jpg"],
  "New Zealand": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Aoraki_Mount_Cook.JPG/330px-Aoraki_Mount_Cook.JPG","Aoraki / Mount Cook","C.M. Lynch (talk · contribs)","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Aoraki_Mount_Cook.JPG"],
  "Norway": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Geirangerfjord_.jpg/330px-Geirangerfjord_.jpg","Geirangerfjord","Andreas Trepte","CC BY-SA 2.5","https://creativecommons.org/licenses/by-sa/2.5","https://commons.wikimedia.org/wiki/File:Geirangerfjord_.jpg"],
  "Philippines": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg/330px-Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg","Mayon Volcano, Albay","Patrickroque01","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Mount_Mayon_Cagsawa_field_view_close-up_(Busay,_Daraga,_Albay;_04-21-2023).jpg"],
  "Poland": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wawel_%284%29.jpg/330px-Wawel_%284%29.jpg","Wawel Castle, Kraków","Monika Towiańska","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Wawel_(4).jpg"],
  "Portugal": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/330px-Torre_Bel%C3%A9m_April_2009-4a.jpg","Belém Tower, Lisbon","Alvesgaspar","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Torre_Bel%C3%A9m_April_2009-4a.jpg"],
  "Romania": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/01_Chateau_Peles.jpg/330px-01_Chateau_Peles.jpg","Peleș Castle, Sinaia","Myrabella","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:01_Chateau_Peles.jpg"],
  "Saudi Arabia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Madain_Saleh_2017_02.jpg/960px-Madain_Saleh_2017_02.jpg","Qasr al-Farid at Hegra, Saudi Arabia","Ahmad AlHasanat","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Madain_Saleh_2017_02.jpg"],
  "Singapore": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Singapore_Merlion_BCT.jpg/330px-Singapore_Merlion_BCT.jpg","Merlion Park, Singapore","Bjørn Christian Tørrissen","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Singapore_Merlion_BCT.jpg"],
  "South Africa": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/330px-Table_Mountain_DanieVDM.jpg","Table Mountain, Cape Town","Danie van der Merwe from Cape Town, South Africa","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Table_Mountain_DanieVDM.jpg"],
  "Spain": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/SF_maig_2_cropped.jpg/330px-SF_maig_2_cropped.jpg","Sagrada Família, Barcelona","Canaan","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SF_maig_2_cropped.jpg"],
  "Sweden": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Gamla_stan_September_2014_01.jpg/330px-Gamla_stan_September_2014_01.jpg","Gamla Stan, Stockholm","Arild Vågen","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Gamla_stan_September_2014_01.jpg"],
  "Switzerland": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg/330px-Matterhorn_from_Domh%C3%BCtte_-_2.jpg","The Matterhorn","Photo: chil, on Camptocamp.org Derivative work:Zacharie Grossen","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Matterhorn_from_Domh%C3%BCtte_-_2.jpg"],
  "Türkiye": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/330px-Hagia_Sophia_%28228968325%29.jpeg","Hagia Sophia, Istanbul","Adli Wahid","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(228968325).jpeg"],
  "United Arab Emirates": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Al_Ain_%28Abu_Dhabi%29-_Jebel_Hafeet.jpg/960px-Al_Ain_%28Abu_Dhabi%29-_Jebel_Hafeet.jpg","View from Jebel Hafeet, Al Ain","Dr. Norbert Heidenbluth","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Al_Ain_(Abu_Dhabi)-_Jebel_Hafeet.jpg"],
  "United Kingdom": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/330px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg","Elizabeth Tower and the Palace of Westminster, London","Christian David","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster,_London.jpg"],
  "United States": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/330px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg","Statue of Liberty, New York Harbour","AskALotl","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Front_view_of_Statue_of_Liberty_(cropped).jpg"]
};

// Reuse the credited landmark imagery already published in the guides.
const extraPostcardFlagCodes = {
  Australia:"au", Brazil:"br", Canada:"ca", "Hong Kong":"hk", Japan:"jp",
  "New Zealand":"nz", Philippines:"ph", "Saudi Arabia":"sa", Singapore:"sg",
  "South Africa":"za", "United Arab Emirates":"ae", "United States":"us",
  Armenia:"am", "Türkiye":"tr"
};
const postcardNativeLabels = {
  Germany:["Deutschland","de-DE"], Portugal:["Portugal","pt-PT"],
  Czechia:["Česko","cs-CZ"], Spain:["España","es-ES"], France:["France","fr-FR"],
  Poland:["Polska","pl-PL"], Italy:["Italia","it-IT"], Romania:["România","ro-RO"]
};
function postcardAttributes(name) {
  const native = postcardNativeLabels[name];
  return `data-destination-postcard="${escapeHtml(name)}"${native ? ` data-pronunciation="${escapeHtml(native[0])}" data-pronunciation-lang="${native[1]}"` : ""}`;
}
function postcardFlag(name, country) {
  const code = country?.code || countries.find(c=>c.name===name)?.code || extraPostcardFlagCodes[name];
  return code ? `<img class="destination-postcard-flag" src="https://flagcdn.com/w80/${escapeHtml(code)}.png" alt="" width="50" height="35" loading="lazy" decoding="async">` : "";
}
function renderInternationalLandmark(country, eager = false) {
  const [src, label, artist, licence, licenceUrl, source] = internationalLandmarks[country];
  return `<figure class="planning-landmark" ${postcardAttributes(country)}><div class="destination-postcard-photo"><img src="${escapeHtml(src)}" alt="${escapeHtml(label)}" width="640" height="400" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">${postcardFlag(country)}</div><figcaption><a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a><span>Photo: ${escapeHtml(artist)} · ${licenceUrl ? `<a href="${escapeHtml(licenceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(licence)}</a>` : escapeHtml(licence)}</span></figcaption></figure>`;
}
function renderCountryPostcard(country) {
  if (internationalLandmarks[country.name]) return `<div class="wrap destination-postcard-section">${renderInternationalLandmark(country.name)}</div>`;
  const photo = countryPhotos[country.slug];
  if (!photo) return "";
  const commons = photo.match(/^https:\/\/thumb\.wikimedia\.org\/wikipedia\/commons\/thumb\/[^/]+\/[^/]+\/([^/]+)\//);
  const label = commons ? country.landmark : "Work and relocation illustration";
  const credit = commons ? `<a href="https://commons.wikimedia.org/wiki/File:${escapeHtml(commons[1])}" target="_blank" rel="noopener noreferrer">Image source and credits</a>` : "";
  return `<div class="wrap destination-postcard-section"><figure ${postcardAttributes(country.name)}><div class="destination-postcard-photo"><img src="${escapeHtml(photo)}" alt="${escapeHtml(label)}" width="960" height="600" loading="lazy" decoding="async">${postcardFlag(country.name,country)}</div><figcaption>${escapeHtml(label)} ${credit}</figcaption></figure></div>`;
}

function renderInternationalPlanning() {
  const regions = [...new Set(internationalPlanning.map(([region]) => region))];
  const idFor = region => 'planning-' + region.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-+$/, '');
  return `<section class="reading-card" id="international-planning" aria-labelledby="international-planning-title"><h2 id="international-planning-title">International work and relocation planning</h2><p>Start with the country and the job in your written offer. These planning notes link to official guidance and are separate from service availability or current job openings.</p><nav class="regional-links" aria-label="Jump to a planning region">${regions.map(region => `<a href="#${escapeHtml(idFor(region))}">${escapeHtml(region)}</a>`).join('')}</nav></section>
  ${regions.map(region => `<section aria-labelledby="${escapeHtml(idFor(region))}"><h2 id="${escapeHtml(idFor(region))}">${escapeHtml(region)}</h2><div class="route-card-grid">${internationalPlanning.filter(([group]) => group === region).map(([,name,check,official,slug]) => `<section class="reading-card route-info-card" aria-label="${escapeHtml(name)} planning">${renderInternationalLandmark(name)}<h3>${slug ? `<a href="/${escapeHtml(slug)}/">${escapeHtml(name)}</a>` : escapeHtml(name)}</h3><p>${escapeHtml(check)}</p><div class="service-info-links"><a class="text-link" href="${escapeHtml(official)}" aria-label="Official work guidance for ${escapeHtml(name)}" target="_blank" rel="noopener noreferrer">Official work guidance</a>${slug ? `<a class="text-link" href="/${escapeHtml(slug)}/" aria-label="Read the ${escapeHtml(name)} guide">Our country guide</a>` : ''}</div></section>`).join('')}</div></section>`).join('')}
  <section class="reading-card"><h2>Plan the move, not just the application</h2><ul><li><strong>Before signing:</strong> confirm who employs you, where you will work, and the duties and contract terms. Ask who is responsible for each filing.</li><li><strong>Before travel:</strong> check that you have the right permission to enter and to do the proposed work. If family will join you, check their separate residence, work and school rules.</li><li><strong>After arrival:</strong> check address registration, your permitted start date, and any local steps for tax, insurance or residence records.</li><li><strong>Before a change or renewal:</strong> keep expiry dates in your own calendar and check whether changing roles, employer or workplace affects your permission.</li></ul></section>`;
}

const serviceInformationCopy = {
  "work-with-us": {
    title: "Work with EU PathFinder Agency", intro: "The right starting point depends on whether you are applying for work, hiring, or coordinating on behalf of others.", label: "Who we help", image: "meeting",
    sections: [
      ["If you’re looking for work", "Start with your current country of residence, nationality, preferred destination and the tasks you’ve actually done. Include relevant training and say whether you already have a written offer. We can discuss document preparation, questions to ask the employer and what support may be available."],
      ["If you’re hiring", "Tell us the legal employer name, job title, worksite, how many people you need, and whether duties, hours and housing are already agreed. Confirm who is responsible for work authorization and whether a regulated recruitment partner is required."],
      ["If you represent an agency", "Tell us which organization you represent, the destination and who issued the job request. Before any engagement, confirm who may recruit or advertise, who is responsible for employer documents, and how candidate information may be shared. Do not send a candidate roster or identity documents in an initial enquiry."],
      ["What a written scope should cover", "Identify the employer and service provider separately, name the person responsible for each step, and record which documents or updates you will receive. Any recruitment or placement must be separately agreed and permitted under applicable rules."]
    ]
  },
  "application-process": {
    title: "What happens at each stage", intro: "Follow the case from a first enquiry to preparation for travel. Know who is responsible and what record to ask for at each step.", label: "Application process", image: "team",
    sections: [
      ["Describe the situation", "Share the intended destination, job type, nationality and current country of residence. If you already have an offer, say who issued it. Keep identity documents and banking information out of the first message."],
      ["Check the employer and role", "Confirm the legal employer, actual workplace and written duties. Check terms directly with the employer or an authorized party. If a recruiter is involved, ask for the permission or licence record that applies to that role."],
      ["Agree who does what", "Read the written service scope and separate the employer’s responsibilities from yours and any provider’s. Ask who will prepare documents, who can submit anything on your behalf, and who will notify you of changes."],
      ["Prepare the requested records", "Start from current official instructions for the route. Check which originals, translations or certifications are actually needed. Agree how any sensitive information will be transmitted before sharing it."],
      ["Check submission and outcome", "Ask for a filing acknowledgement or official reference if one is issued. A signed offer, employer letter or filing acknowledgement is not the same as an approval. Keep a copy of the decision and check what it allows before making commitments."],
      ["Plan arrival and later changes", "Confirm travel dates, workplace contact, housing arrangements and any registration required after arrival. Keep your records and check what changes if your contract ends, your employer changes or you want to renew."]
    ]
  },
  "legal-notice": {
    title: "Legal notice", intro: "This notice explains the role of EU PathFinder Agency and the boundaries of the support discussed on this website.", label: "Agency information", image: null,
    sections: [
      ["What we do", "EuPathFinder Agency provides administrative guidance and preparation support. We can discuss document checklists, employer matching and relocation planning. Refer to the written agreement for the identity of the contracting party and what work is included."],
      ["What we are not", "We are not a law firm, a licensed immigration consultancy or a money-services operator. We do not provide escrow, hold funds in trust or operate segregated client accounts. We do not hold a Trust or Company Service Provider (TCSP) licence."],
      ["Work that requires a licence", "Where a service requires immigration advice, representation or another regulated activity, that work must be carried out by a provider authorized in the relevant jurisdiction. Ask who would do the work and how to verify their authorization before you agree to proceed."],
      ["Questions or complaints", "Contact the service inbox about your scope or a planned engagement. Use the separate resolutions channel in our Refund and Cancellation Policy for refunds, cancellations or complaints."]
    ]
  },
  "disclaimer": {
    title: "Website disclaimer", intro: "Use the information on this site to prepare questions and check details with the right people.", label: "Agency information", image: null,
    sections: [
      ["General preparation information", "Our guides are not legal advice or an assessment of your individual eligibility. Rules and document requirements vary. Check the current instructions with the relevant official source before acting."],
      ["Work offers and applications", "A guide, enquiry, employer discussion or submitted application is not a promise of a job, visa or permit. Confirm written employment terms with the named employer. Check the status of your application using the official record."],
      ["Agreements and your rights", "The responsibilities, deliverables and terms for an engagement belong in a written agreement. Nothing on this page replaces mandatory legal rights. See our Website and Service Terms, Privacy Policy, and Refund and Cancellation Policy."]
    ]
  },
  "armenia": {
    title: "Prepare to work in Armenia", intro: "Before you make plans, agree what the employer will do and where to verify the employment-related residence process.", label: "Destination guide", image: "logistics",
    sections: [
      ["Start with the employer", "Get the legal employer’s name, work location, job duties and written offer. Ask how you will be told when any application is filed and what replaces a draft offer once the terms are finalized."],
      ["Identify the relevant permission", "Ask which official process applies to the proposed work and who must complete each step. Use the official guidance to check the application channel and what you can verify yourself."],
      ["Prepare for arrival", "Confirm housing, the start date and what you must do before beginning work. Keep the employment agreement and immigration records separate."]
    ]
  },
  "saudi-arabia": {
    title: "Working in Saudi Arabia",
    intro: "Get the written offer, confirm the work-visa steps with your Saudi employer, and know what to check before your first day.",
    label: "Destination guide", image: null,
    sections: [
      ["Start with the employer", "Confirm the legal employer, the work location and the occupation. Ask for a written employment contract and compare its duties, hours, start date and accommodation terms with the offer."],
      ["Confirm the visa route", "Ask the employer what it will file, which employment visa applies and how you will get the official reference. Use the responsible Saudi embassy or consulate to confirm your own submission steps."],
      ["Prepare only what the route asks for", "Check passport validity and whether medical screening, biometrics, qualification verification or translations apply. Share sensitive documents only through channels you have independently verified."],
      ["Check permission before you start", "Ask which employer-side work-permit and residence steps remain after arrival. Compare the occupation and employer on the official records with your contract before starting work."]
    ]
  },
  "hong-kong": {
    title: "Prepare to work in Hong Kong", intro: "Check the proposed duties and employment route with the employer before putting together an application.", label: "Destination guide", image: "arrival",
    sections: [
      ["Get a full job description", "Confirm the employer’s legal name, workplace, day-to-day duties and the experience required. Ask for the occupation or employment category the employer proposes."],
      ["Check the current route", "Different official employment schemes can have different conditions. Compare the employer’s suggestion with the Immigration Department’s current guidance rather than assuming every offer uses the same process."],
      ["Plan your first weeks separately", "Ask what the employer covers, who arranges housing, and when the employer expects you to start. Verify the permission and any conditions before booking travel or committing to a start date."]
    ]
  }
};

function renderEmployerIntake() {
  return `<section class="reading-card employer-intake" id="hire-with-us" aria-labelledby="hire-with-us-title">
    <p class="eyebrow">For employers</p>
    <h2 id="hire-with-us-title">Hire With Us</h2>
    <p>Tell EU PathFinder where you’re hiring, which roles you need to fill and when you want people to start. We can then discuss the requirements and whether we can support the search.</p>
    <form data-employer-intake hidden>
      <div class="employer-intake-fields">
        <label>Country or work location <input name="location" type="text" required maxlength="90" autocomplete="off" placeholder="e.g. Portugal, Porto"></label>
        <label>Role or roles <input name="roles" type="text" required maxlength="120" autocomplete="off" placeholder="e.g. Warehouse operatives"></label>
        <label>Number of workers <input name="headcount" type="number" required min="1" step="1" max="100000" inputmode="numeric"></label>
        <label>Hiring window <input name="window" type="text" maxlength="90" autocomplete="off" placeholder="e.g. March–April (optional)"></label>
      </div>
      <details class="employer-requirements">
        <summary>Role requirements (optional)</summary>
        <p>Add what you know. We can discuss anything that is still open.</p>
        <div class="employer-intake-fields">
          <label>Main duties <input name="duties" maxlength="140" autocomplete="off" placeholder="e.g. Picking, packing and stock handling"></label>
          <label>Required skills or licences <input name="skills" maxlength="140" autocomplete="off" placeholder="e.g. Forklift certificate"></label>
          <label>Hours or shifts <input name="schedule" maxlength="100" autocomplete="off" placeholder="e.g. 40 hours a week, two shifts"></label>
          <label>Employer-side paperwork <select name="paperwork">
            <option value="">Not stated yet</option>
            <option value="available">Our team can prepare employer documents</option>
            <option value="discuss">We need to discuss what’s required</option>
          </select></label>
        </div>
      </details>
      <button type="submit" class="button button-gold">Prepare email draft</button>
    </form>
    <section class="employer-intake-review" data-employer-review hidden aria-labelledby="employer-review-title">
      <h3 id="employer-review-title" tabindex="-1">Review your hiring enquiry</h3>
      <label for="employer-draft-text">Message to EU PathFinder</label>
      <textarea id="employer-draft-text" rows="9" readonly></textarea>
      <div class="employer-intake-actions">
        <a class="button button-gold" data-employer-email>Open email draft</a>
        <button class="button" type="button" data-employer-copy>Copy message</button>
      </div>
      <p role="status" data-employer-status></p>
    </section>
    <p>Your entries stay on this page until you choose to send an email. Nothing is published. Please don’t include candidate records or identity documents.</p>
    <p>Prefer to write directly? <a href="mailto:${contactEmail}?subject=Employer%20hiring%20enquiry">${contactEmail}</a>.</p>
  </section>`;
}

function renderServiceInformation(page) {
  const infoNav = `<nav class="regional-links service-info-links" aria-label="Planning resources"><a href="/destinations/">Destination directory</a><a href="/work-with-us/">Who we help</a><a href="/application-process/">Application process</a><a href="/vacancies/">Vacancy information</a></nav>`;
  const policyNav = `<nav class="regional-links service-info-links" aria-label="Related policies"><a href="/legal-notice/">Legal Notice</a><a href="/disclaimer/">Disclaimer</a><a href="/terms/">Service terms</a><a href="/privacy/">Privacy</a><a href="/refund-policy/">Refunds and cancellations</a></nav>`;
  if (page.slug === "destinations") {
    const featured = new Set(destinationOverview.map(([slug])=>slug));
    const rest = countries.filter(c=>!featured.has(c.slug));
    return `<article class="editorial-page service-info-page">${editorialHero("Compare destinations", "Use these guides to prepare questions about the employer, work permission and moving abroad. If a role is already on your radar, check the vacancy and written offer separately.", "Destination directory", "arrival")}
      <div class="wrap editorial-body">${infoNav}
       <nav class="regional-links" aria-label="Destination tools"><a href="#destination-flight">Explore the globe</a><a href="#compare-destinations">Compare two destinations</a><a href="#international-planning">Jump to international country planning</a></nav>
       <div id="destination-flight" data-destination-flight></div>
       <section id="compare-destinations" data-epf-compare></section>
       <div class="route-card-grid" aria-label="Featured destinations">
        ${destinationOverview.map(([slug,name,region,check])=>`<section class="reading-card route-info-card"><p class="eyebrow">${escapeHtml(region)}</p><h2><a href="/${slug}/">${escapeHtml(name)}</a></h2><p>${escapeHtml(check)}</p><a class="text-link" href="/${slug}/" aria-label="Read the ${escapeHtml(name)} guide">Read the guide</a></section>`).join("")}
       </div>
       <section class="reading-card"><h2>More destination guides</h2><div class="destination-pills">${rest.map(c=>`<a class="destination-pill" href="/${escapeHtml(c.slug)}/">${escapeHtml(c.name)}</a>`).join("")}<a class="destination-pill" href="/canada/">Canada</a></div></section>
       ${renderInternationalPlanning()}
      </div></article>`;
  }
  const data = serviceInformationCopy[page.slug];
  if (!data) return renderNotFound();
  const official = {
    armenia: ["Armenia’s employment-based residence guidance","https://migration.mia.gov.am/en/acquiring-employment-based-residence-status"],
    "hong-kong": ["Hong Kong Immigration Department: employment guidance","https://www.immd.gov.hk/eng/services/visas/GEP.html"],
    "saudi-arabia": ["Saudi government: permanent work visa","https://my.gov.sa/en/services/2691970"]
  }[page.slug];
  const legal = page.slug === "legal-notice" || page.slug === "disclaimer";
  const saudi = page.slug === "saudi-arabia";
  return `<article class="editorial-page service-info-page${data.image || saudi ? "" : " service-info-legal"}">
    ${saudi ? `<header class="editorial-hero wrap"><div><p class="eyebrow">${escapeHtml(data.label)}</p><h1>${escapeHtml(data.title)}</h1><p class="editorial-intro">${escapeHtml(data.intro)}</p></div>${renderInternationalLandmark("Saudi Arabia", true)}</header>` : editorialHero(data.title,data.intro,data.label,data.image)}
    <div class="wrap editorial-body">
      ${legal ? policyNav : infoNav}
      ${saudi ? `<nav class="regional-links" aria-label="Related country guides"><a href="/destinations/#international-planning">Compare destinations</a><a href="/europe-jobs-from-saudi-arabia/">Living in Saudi Arabia and planning to work in Europe?</a></nav>` : ""}
      ${page.slug === "work-with-us" ? renderEmployerIntake() : ""}
      <div class="service-info-grid">${data.sections.map(([title,body])=>`<section class="reading-card"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p></section>`).join("")}</div>
      ${page.slug === "application-process" ? '<section data-epf-preparation></section>' : ''}
      ${official ? `<section class="reading-card"><h2>Official starting point</h2><p><a href="${escapeHtml(official[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(official[0])}</a></p></section>` : ""}
      <section class="reading-card service-info-next"><div><h2>Ask EuPathFinder</h2><p>${legal ? "For a service question, use our enquiries inbox. For a refund, cancellation or complaint, contact resolutions." : "Tell us the destination and the specific information you need. Please keep sensitive records out of your first message."}</p></div><div class="service-info-links"><a class="button button-gold" href="mailto:${contactEmail}">Email service enquiries</a>${legal ? `<a class="text-link" href="mailto:${resolutionsEmail}">Email resolutions</a>` : ""}</div></section>
    </div></article>`;
}
