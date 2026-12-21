(() => {
  "use strict";
  const checklist = document.querySelector(".offer-checklist");
  if (!checklist) return;
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const status = checklist.querySelector("[data-offer-progress]");
  const reset = checklist.querySelector("[data-offer-reset]");
  const update = () => {
    const first = boxes.find(box => !box.checked);
    const count = boxes.filter(box => box.checked).length;
    status.textContent = count + " of " + boxes.length + " checked. " +
      (first ? "Next: " + first.dataset.next : "All items marked. This does not verify the offer or confirm a visa or permit.");
  };
  const clear = () => {for (const box of boxes) box.checked = false; update();};
  for (const box of boxes) box.addEventListener("change", update);
  reset.addEventListener("click", clear);
  window.addEventListener("pageshow", event => { if (event.persisted) clear(); });
  clear();
  checklist.hidden = false;
})();
