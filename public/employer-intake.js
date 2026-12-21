(() => {
  "use strict";
  const form = document.querySelector("[data-employer-intake]");
  if (!form) return;
  const review = document.querySelector("[data-employer-review]");
  const field = review.querySelector("textarea");
  const email = review.querySelector("[data-employer-email]");
  const status = review.querySelector("[data-employer-status]");
  const get = name => form.elements.namedItem(name);
  const clean = val => val.trim().replace(/\s+/gu, " ");

  const invalidate = () => {
    review.hidden = true;
    email.removeAttribute("href");
    field.value = "";
    status.textContent = "";
  };

  form.addEventListener("input", () => {
    for (const name of ["location","roles"]) get(name).setCustomValidity("");
    invalidate();
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    for (const name of ["location","roles"]) {
      get(name).setCustomValidity(clean(get(name).value) ? "" : "Please enter a value.");
    }
    if (!form.reportValidity()) return;
    const location = clean(get("location").value).slice(0,90);
    const roles = clean(get("roles").value).slice(0,120);
    const headcount = String(get("headcount").valueAsNumber);
    const window = clean(get("window").value).slice(0,90) || "To be discussed";
    const optional = [
      ["duties", "Main duties", 140], ["skills", "Required skills or licences", 140],
      ["schedule", "Hours or shifts", 100]
    ].flatMap(([name, label, max]) => {
      const value = clean(get(name).value).slice(0,max);
      return value ? [label + ": " + value] : [];
    });
    const paperwork = get("paperwork").value;
    if (paperwork === "available") optional.push("Employer-side paperwork: Our team can prepare employer documents.");
    if (paperwork === "discuss") optional.push("Employer-side paperwork: We need to discuss what’s required.");
    const body = [
      "Hello EU PathFinder Agency,", "", "I’d like to discuss hiring support for these roles:", "",
      "Work location: " + location, "Roles: " + roles, "Number of workers: " + headcount,
      "Hiring window: " + window, ...optional, "", "Please let me know what you need to assess whether you can assist."
    ].join("\r\n");
    field.value = body;
    const recipient = "contact@eupathfinder.agency";
    email.href = "mailto:" + recipient + "?subject=Employer%20hiring%20enquiry&body=" + encodeURIComponent(body.replace(/[\uD800-\uDFFF]/gu, "\uFFFD"));
    status.textContent = "Draft only. Review it in your email app before sending.";
    review.hidden = false;
    review.querySelector("h3").focus();
  });
  review.querySelector("[data-employer-copy]").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = "Message copied. Nothing was sent.";
    } catch {
      field.focus();
      field.select();
      status.textContent = "The message is selected. Copy it to paste into your email app.";
    }
  });
  form.hidden = false;
})();
