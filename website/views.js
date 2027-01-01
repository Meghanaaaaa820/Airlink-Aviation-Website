const products = require("./catalogue");
const nav = [
  "Home",
  "About",
  "Capabilities",
  "Products",
  "Resources",
  "Contact",
];
const link = (s) => (s === "Home" ? "/" : "/" + s.toLowerCase());
const path = (p) => "/products/" + p.slug;
const arrow =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
const btn = (url, label, cls = "btn") =>
  `<a class="${cls}" href="${url}">${label} ${arrow}</a>`;
const tag = (t) => `<div class="tag">${t}</div>`;
const mail =
  '<a href="mailto:sales@airlinkaviation.in">sales@airlinkaviation.in</a>';
const phone = '<a href="tel:+918277908949">+91 82779 08949</a>';
const address =
  "1st A, 1996/1997, 2nd Floor, 7th Cross, Judicial Layout, Bengaluru, Karnataka 560064, India";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const logo =
  '<a href="/" class="brand"><img src="/img/airlink.webp" alt="Airlink Aviation home"></a>';
const page = (
  section,
  body,
  title = section,
  desc = "Cable and wire harness manufacturing, Micro-D connectors and electronic system integration in Bengaluru, India.",
) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Airlink Aviation</title><meta name="description" content="${esc(desc)}"><link rel="preload" as="font" href="/inter.woff2" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/flight.css"><script defer src="/ui.js"></script></head>
<body><a class="skip" href="#main">Skip to content</a><header><div class="wrap bar">${logo}<nav id="links">${nav.map((n) => `<a href="${link(n)}" ${n === section ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>${btn("/contact#quote", "Request a Quote", "btn top")}<button id="menu" aria-label="Menu" aria-controls="links" aria-expanded="false">☰</button></div></header>
<main id="main">${body}</main>
<footer><div class="wrap foot"><div><strong>Airlink Aviation Pvt Ltd</strong><p>${address}</p></div><div>${mail}${phone}</div><div><a href="/resources">Technical resources</a><a href="https://in.linkedin.com/company/airlink-aviation-pvt-ltd">LinkedIn ↗</a></div></div><div class="wrap legal">© ${new Date().getFullYear()} Airlink Aviation Pvt Ltd</div></footer></body></html>`;
const card = (p) =>
  `<a class="card" href="${path(p)}" data-cat="${p.category}" data-search="${esc([p.name, p.slug, p.category, p.description, ...p.features].join(" "))}"><div class="photo"><img src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="name">${p.name}${arrow}</div></a>`;
const grid = (ps) => `<div class="grid">${ps.map(card).join("")}</div>`;
const heading = (t, h) =>
  `<div class="intro"><div class="wrap">${tag(t)}<h1>${h}</h1></div></div>`;
const tooling = `<section class="wash press"><div class="wrap split space"><div>${tag("In-house manufacturing")}<h2>Precision crimping</h2><p>Our Bengaluru team matches each wire gauge and contact to its tooling. A reel feeds contacts into the press, which crimps them onto prepared wires.</p><p>For a tooling review, send the contact part number and wire specification with your enquiry.</p>${btn("/contact?product=cable-wire-harness-solutions", "Discuss a harness", "text")}</div><div class="tools"><figure><img src="/img/front.png" alt="Front view of the Airlink bench crimping press"><figcaption>Front view</figcaption></figure><figure><img src="/img/side.png" alt="Crimp applicator and feed at the Airlink workshop"><figcaption>Side view</figcaption></figure></div></div></section>`;
const slides = [
  [
    "Aerospace & Defence Manufacturing",
    "Cable & Wire<br><em>Harnesses</em>",
    "Custom wiring harnesses and precision interconnects for aircraft, defence electronics and naval systems.",
    "/products",
    "Explore Products",
    "hero.png",
  ],
  [
    "Precision interconnects",
    "Micro-D<br><em>Connectors</em>",
    "High-density 1.27 mm pitch connectors for cable assemblies and printed circuit boards.",
    path(products[1]),
    "View Micro-D",
    "i01-199.png",
  ],
  [
    "Avionics & electronics",
    "System & Panel<br><em>Integration</em>",
    "From custom control panels to integrated electronic assemblies, built to print or to specification.",
    path(products[6]),
    "View Integration",
    "hangar.png",
  ],
];
const areas = [
  ["Featured", [0, 1, 2]],
  ["Aerospace & UAVs", [0, 1, 7]],
  ["Defence communications", [2, 8, 4]],
  ["Naval systems", [5, 6, 7]],
  ["Optical links", [3, 0, 4]],
];
const icons = [
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "M21 3c1 1 0 3-1 4l-4 4 2 9-2 1-5-7-5 4 .5 3-1 .5L2 18l.5-1 3 .5 4-5-7-5 1-2 9 2 4-4c1-1 3-2 5 0Z",
  "M7 4C2 7 2 14 7 17M17 4c5 3 5 10 0 13M9 7c-3 2-3 5 0 7M15 7c3 2 3 5 0 7M12 10 9 21h6z",
  "M4 17 2 11l10-3 10 3-2 6M6 10V5h12v5M12 5V2M12 8v8M2 20q3 2 5 0t5 0 5 0 5 0",
  "M2 9h6c5 0 5-6 10-6h4M2 12h20M2 15h6c5 0 5 6 10 6h4M17 1v4M17 10v4M17 19v4",
];
const explorer = `<section id="explore" class="wrap space"><div class="row"><div>${tag("Product finder")}<h2>Explore by application</h2></div>${btn("/products", "All products", "text")}</div><div class="tabs" role="group" aria-label="Filter by application">${areas.map(([label], i) => `<button aria-pressed="${i === 0}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>${label}</button>`).join("")}</div><div aria-live="polite">${areas.map(([label, ids], i) => `<div class="results" ${i ? "hidden" : ""}>${grid(ids.map((id) => products[id]))}</div>`).join("")}</div></section>`;
const builder = `<section class="builder" id="configure"><div class="wrap split space"><div>${tag("Custom assemblies")}<h2>Plan your harness</h2><p>Choose a layout and shielding option. We’ll carry your selections into the quote form so you can add connector part numbers and dimensions.</p></div><form method="get" action="/contact"><input type="hidden" name="product" value="cable-wire-harness-solutions"><label>Harness layout<select name="layout"><option>Multi-branch</option><option>Pigtail</option><option>Back-to-back</option><option>To be decided</option></select></label><label>Shielding<select name="shield"><option>Metal braid</option><option>Unshielded</option><option>Need advice</option></select></label><label class="full">Quantity<input name="qty" type="number" min="1" max="999999" required value="1"></label><button class="btn full">Continue to quote ${arrow}</button></form></div></section>`;
const home = () =>
  page(
    "Home",
    `<section class="hero" aria-label="Highlights"><div aria-live="polite">${slides.map(([t, h, d, url, label, img], i) => `<article class="slide s${i}" ${i ? "hidden" : ""}><div class="instrument"><img class="back" src="/img/${img}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div><div class="wrap copy">${tag(t)}<h1>${h}</h1><p>${d}</p><div class="actions">${btn(url, label)}<a class="outline" href="#configure">Plan a harness</a></div></div></article>`).join("")}</div><div class="wrap controls"><button aria-label="Previous slide">${arrow}</button><button aria-label="Next slide">${arrow}</button><b id="num">01</b><div class="track"><i></i></div>03</div></section>
${explorer}${builder}${tooling}`,
    "Aerospace Cable & Wire Harnesses",
  );
const catalogue = () =>
  page(
    "Products",
    heading("Airlink Aviation", "Product catalogue") +
      `<section class="wrap space"><div class="filters"><input id="search" type="search" placeholder="Search products or specifications" aria-label="Search products"><select id="category" aria-label="Product category"><option value="">All categories</option>${[...new Set(products.map((p) => p.category))].map((c) => `<option>${c}</option>`).join("")}</select><button id="reset">Clear filters</button></div><p id="count" role="status">10 products</p>${grid(products)}</section>`,
  );
const choices = `<div class="spec-choice"><label>Contact count<select id="pins"><option value="">Select pins</option>${[9, 15, 21, 25, 31, 37, 51].map((n) => `<option value="${n}">${n} pins</option>`).join("")}</select></label><label>Interface<select id="interface"><option value="">Select interface</option><option>Wire-to-wire</option><option>Board-to-wire</option></select></label></div>`;
const detail = (p) =>
  page(
    "Products",
    `<section class="wrap space"><a class="crumb" href="/products">← All products</a><div class="split product"><div><div class="photo"><img id="large" src="${p.image}" alt="${p.name}"></div>${p.gallery.length > 1 ? `<div class="thumbs">${p.gallery.map((g, i) => `<button aria-pressed="${!i}" aria-label="View image ${i + 1}"><img src="${g}" alt=""></button>`).join("")}</div>` : ""}</div><div>${tag(p.category)}<h1>${p.name}</h1><p>${p.description}</p>${p.id === 2 ? choices : ""}${btn("/contact?product=" + p.slug, "Request a Quote")}${p.id === 2 ? btn("/micro-d.pdf", "Micro-D datasheet (PDF)", "text") : ""}</div></div><h2>Technical details</h2><dl>${p.specifications.map((s) => `<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join("")}</dl><p>Confirm the exact configuration against your drawing before ordering.</p></section>${p.id === 1 ? builder + tooling : ""}<section class="wrap space"><h2>Explore more products</h2>${grid(
      products
        .filter((x) => x !== p)
        .sort(
          (a, b) => (b.category === p.category) - (a.category === p.category),
        )
        .slice(0, 3),
    )}</section>`,
    p.name,
    p.description,
  );
const about = () =>
  page(
    "About",
    heading("About us", "Airlink Aviation Pvt Ltd") +
      `<section class="wrap space split"><img class="wide" src="/img/hangar.png" alt="Aircraft in a hangar"><div><h2>Engineering in Bengaluru</h2><p>We design and manufacture cable harnesses and electronic assemblies for aerospace, defence, naval and unmanned platforms.</p><p>Our team can work from your released drawing or develop a design from interface and performance requirements. We also source connectors, cables and components for the build.</p>${btn("/capabilities", "Our Capabilities")}</div></section>`,
  );
const capabilities = () =>
  page(
    "Capabilities",
    heading("Engineering & manufacturing", "Our capabilities") +
      `<section class="wrap space"><h2>From drawing to assembly</h2><div class="steps">${[
        [
          "Design",
          "Define routing, interfaces, packaging and component choices from drawings or functional requirements.",
        ],
        [
          "Development",
          "Build prototypes for fit checks, testing and qualification.",
        ],
        [
          "Manufacturing",
          "Crimp, solder, lace, braid and protect cable assemblies, from pigtails to large looms.",
        ],
        [
          "Integration",
          "Wire control panels and integrate displays, modules and chassis for functional testing.",
        ],
      ]
        .map(
          ([h, d], i) => `<div><b>0${i + 1}</b><h3>${h}</h3><p>${d}</p></div>`,
        )
        .join("")}</div></section>` +
      tooling,
  );
const docs = [
  {
    id: 1,
    title: "Airlink Aviation company profile",
    description:
      "Manufacturing capabilities, applications and product families",
    href: "/airlink-profile.pdf",
  },
  {
    id: 2,
    title: "Micro-D connector datasheet",
    description:
      "Configurations, electrical ratings, materials and mounting details",
    href: "/micro-d.pdf",
  },
];
const resources = () =>
  page(
    "Resources",
    heading("Downloads", "Technical resources") +
      `<section class="wrap space">${docs.map((d) => `<div class="row resource"><div><h3>${d.title}</h3><p>${d.description}</p></div><a class="text" download href="${d.href}">Download PDF ↓</a></div>`).join("")}</section>`,
  );
const fields = {
  name: 160,
  company: 180,
  email: 254,
  phone: 40,
  requirement: 120,
  message: 4000,
};
const contact = (slug) =>
  page(
    "Contact",
    heading("Contact Airlink", "Request a quote") +
      `<section class="wrap space split contact"><div><h2>Talk to our team</h2><p>${mail}<br><a href="mailto:info@airlinkaviation.in">info@airlinkaviation.in</a></p><p>${phone}<br><a href="tel:+918700454009">+91 87004 54009</a></p><p>${address}</p>${btn("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address), "Open in Maps", "text")}</div><form id="quote" action="/api/enquiries" method="post">${["Name", "Company", "Email", "Phone"].map((k, i) => `<label>${k}<input required type="${["text", "text", "email", "tel"][i]}" name="${k.toLowerCase()}" maxlength="${fields[k.toLowerCase()]}"></label>`).join("")}<label>Product<select name="productSlug"><option value="">General enquiry</option>${products.map((p) => `<option value="${p.slug}" ${p.slug === slug ? "selected" : ""}>${p.name}</option>`).join("")}</select></label><label>Requirement<select name="requirement"><option>Quotation</option><option>Technical support</option><option>Custom development</option><option>Other</option></select></label><label class="full">Message<textarea required name="message" rows="5" maxlength="4000" placeholder="Include quantities, part numbers and delivery requirements."></textarea></label><small class="full">We use these details to respond to your enquiry. Please leave out confidential project information.</small><button class="btn full">Send enquiry ${arrow}</button><div class="full" role="status"></div></form></section>`,
  );
module.exports = {
  home,
  about,
  capabilities,
  resources,
  catalogue,
  detail,
  contact,
  fields,
  docs,
  missing: () =>
    page(
      "",
      heading("404", "Page not found") +
        '<div class="wrap space">' +
        btn("/products", "Browse products") +
        "</div>",
      "Page not found",
    ),
};
