const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const toggle = (open) => {
  $("#menu").setAttribute("aria-expanded", open);
  $("nav").classList.toggle("open", open);
};
$("#menu").onclick = () => toggle(!$("nav").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
let current = 0;
const slides = all(".slide");
all(".controls button").forEach(
  (b, i) =>
    (b.onclick = () => {
      current = (current + (i ? 1 : -1) + slides.length) % slides.length;
      slides.forEach((s, j) => (s.hidden = j !== current));
      $("#num").textContent = "0" + (current + 1);
      $(".track i").style.transform = "translateX(" + current * 100 + "%)";
    }),
);
if ($("#search")) {
  const input = $("#search"),
    cat = $("#category"),
    cards = all(".card");
  const params = new URLSearchParams(location.search);
  input.value = params.get("search") || "";
  cat.value = params.get("category") || "";
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/fiber/g, "fibre")
      .replace(/[^a-z0-9]/g, "");
  function filter() {
    let n = 0;
    for (const c of cards) {
      c.hidden = !!(
        (cat.value && cat.value !== c.dataset.cat) ||
        !input.value
          .trim()
          .split(/\s+/)
          .every((t) => clean(c.dataset.search).includes(clean(t)))
      );
      if (!c.hidden) n++;
    }
    $("#count").textContent = n
      ? n + " product" + (n === 1 ? "" : "s")
      : "No matching products. Try another term or clear the filters.";
    const q = new URLSearchParams();
    if (input.value) q.set("search", input.value);
    if (cat.value) q.set("category", cat.value);
    history.replaceState(null, "", location.pathname + (q.size ? "?" + q : ""));
  }
  input.oninput = cat.onchange = filter;
  $("#reset").onclick = () => {
    input.value = cat.value = "";
    filter();
    input.focus();
  };
  filter();
}
all(".thumbs button").forEach(
  (b) =>
    (b.onclick = () => {
      $("#large").src = b.querySelector("img").src;
      all(".thumbs button").forEach((x) =>
        x.setAttribute("aria-pressed", x === b),
      );
    }),
);
const form = $("#quote");
if (form)
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector("button"),
      status = form.querySelector("[role=status]");
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      status.textContent = data.message || data.error;
      if (response.ok) form.reset();
    } catch {
      status.textContent =
        "Delivery unconfirmed. Please contact sales@airlinkaviation.in.";
    } finally {
      button.disabled = false;
    }
  };
if ($("#pins")) {
  $("#pins").onchange = $("#interface").onchange = () => {
    const params = new URLSearchParams({
      product: "microd-connectors",
      pins: $("#pins").value,
      connection: $("#interface").value,
    });
    $(".product .btn").href = "/contact?" + params;
  };
}
if (form && form.elements.productSlug.value === "microd-connectors") {
  const q = new URLSearchParams(location.search),
    n = q.get("pins"),
    type = q.get("connection");
  const options = [
    ["9", "15", "21", "25", "31", "37", "51"].includes(n) ? n + " pins" : "",
    ["Wire-to-wire", "Board-to-wire"].includes(type) ? type : "",
  ].filter(Boolean);
  if (options.length)
    form.elements.message.value =
      "Micro-D connector, " + options.join(", ") + ".\n";
}
all(".tabs button").forEach(
  (button, i) =>
    (button.onclick = () => {
      all(".tabs button").forEach((item, j) =>
        item.setAttribute("aria-pressed", String(i === j)),
      );
      all(".results").forEach((panel, j) => (panel.hidden = i !== j));
    }),
);
if (
  form &&
  form.elements.productSlug.value === "cable-wire-harness-solutions"
) {
  const params = new URLSearchParams(location.search);
  const layout = params.get("layout"),
    shield = params.get("shield"),
    qty = Number(params.get("qty"));
  if (
    ["Multi-branch", "Pigtail", "Back-to-back", "To be decided"].includes(
      layout,
    ) &&
    ["Metal braid", "Unshielded", "Need advice"].includes(shield) &&
    Number.isInteger(qty) &&
    qty > 0 &&
    qty <= 999999
  ) {
    form.elements.message.value =
      "Harness layout: " +
      layout +
      "\nShielding: " +
      shield +
      "\nQuantity: " +
      qty +
      "\n";
  }
}
