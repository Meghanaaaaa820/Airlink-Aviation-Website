if (require.main === module && require("node:fs").existsSync(__dirname + "/.env")) {
  process.loadEnvFile(__dirname + "/.env");
}
const express = require("express"),
  { Pool } = require("pg");
const v = require("./views"),
  products = require("./catalogue");
const app = express();
const env = process.env;
const db = env.DATABASE_URL
  ? new Pool({
      connectionString: env.DATABASE_URL,
      connectionTimeoutMillis: 5000,
      statement_timeout: 7000,
      max: 5,
    })
  : null;
db?.on("error", () => console.error("Database connection interrupted"));
app.disable("x-powered-by");
if (env.RENDER) app.set("trust proxy", 1);
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy":
      "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  });
  next();
});
app.use(express.static(__dirname + "/public", { maxAge: "1h" }));
app.use(
  express.json({ limit: "32kb" }),
  express.urlencoded({ extended: false, limit: "32kb" }),
);
const find = (slug) => products.find((p) => slug === p.slug);
app.get("/api/healthz", (req, res) => res.json({ status: "ok" }));
app.get("/api/products", (req, res) => {
  const { category, featured, search = "" } = req.query;
  res.json(
    products.filter(
      (p) =>
        (!category || category === "all" || category === p.category) &&
        (featured === undefined || String(p.featured) === featured) &&
        [p.name, p.description, p.category, p.slug, ...p.features]
          .join(" ")
          .toLowerCase()
          .includes(String(search).toLowerCase()),
    ),
  );
});
app.get("/api/products/:slug", (req, res) => {
  const p = find(req.params.slug);
  if (!p) return res.status(404).json({ error: "Product not found" });
  res.json({
    ...p,
    relatedProducts: products
      .filter((x) => x !== p && x.category === p.category)
      .slice(0, 3),
  });
});
app.get("/api/site/summary", (req, res) =>
  res.json({
    productCount: products.length,
    capabilityCount: 4,
    supportLabel: "Lifecycle support",
    qualityLabel: "Quality-led systems",
  }),
);
app.get("/api/resources", (req, res) =>
  res.json(
    v.docs.map((d) => ({
      ...d,
      category: "Technical",
      type: "PDF",
      actionLabel: "Download",
    })),
  ),
);
const attempts = new Map();
setInterval(() => {
  for (const [key, val] of attempts)
    if (val.until < Date.now()) attempts.delete(key);
}, 60000).unref();
app.post("/api/enquiries", async (req, res) => {
  const fail = (status, error) => res.status(status).json({ error });
  if (req.get("Sec-Fetch-Site") === "cross-site")
    return fail(403, "Open the form on our site.");
  const input = req.body || {},
    d = {};
  for (const [key, max] of Object.entries(v.fields)) {
    const value = input[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.length > max ||
      value.includes("\0")
    )
      return fail(400, "Please check " + key + ".");
    d[key] = value.trim();
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ||
    /[\r\n]/.test(d.name) ||
    d.phone.replace(/\D/g, "").length < 7
  )
    return fail(400, "Check your name, email address and phone number.");
  const p = find(input.productSlug);
  if (input.productSlug && !p) return fail(400, "Select a listed product.");
  const recent = attempts.get(req.ip);
  const limit =
    recent?.until > Date.now() ? recent : { until: Date.now() + 600000, n: 0 };
  attempts.set(req.ip, limit);
  if (++limit.n > 6)
    return fail(
      429,
      "Please wait ten minutes or email sales@airlinkaviation.in.",
    );
  let id;
  if (db)
    try {
      const result = await db.query(
        "INSERT INTO enquiries(product_slug,name,company,email,phone,requirement,message) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id",
        [
          p?.slug || null,
          d.name,
          d.company,
          d.email,
          d.phone,
          d.requirement,
          d.message,
        ],
      );
      id = String(result.rows[0].id);
    } catch {
      console.error("Enquiry database write failed");
    }
  const to = (env.ENQUIRY_TO_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  let sent = false;
  if (to.length && env.RESEND_FROM_EMAIL && env.RESEND_API_KEY)
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + env.RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.RESEND_FROM_EMAIL,
          to,
          reply_to: d.email,
          subject: "Airlink enquiry — " + (p?.name || "General"),
          text: [
            "Product: " + (p?.name || "General"),
            ...Object.entries(d).map(([k, s]) => k + ": " + s),
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(10000),
      });
      sent = response.ok;
    } catch {
      console.error("Email request failed");
    }
  if (!sent && !id)
    return fail(
      503,
      "Submission could not be confirmed. Please email sales@airlinkaviation.in directly.",
    );
  if (!sent) console.error("Email notification unconfirmed for enquiry " + id);
  res
    .status(201)
    .json({
      id: id || null,
      message: sent
        ? "Thank you. Your enquiry has been sent to Airlink."
        : "Enquiry #" +
          id +
          " saved. Email notification could not be confirmed. Please call sales for urgent requests.",
    });
});
app.use("/api", (req, res) =>
  res.status(404).json({ error: "Unknown endpoint" }),
);
for (const [path, view] of Object.entries({
  "/": v.home,
  "/about": v.about,
  "/products": v.catalogue,
  "/capabilities": v.capabilities,
  "/resources": v.resources,
  "/contact": v.contact,
})) {
  app.get(path, (req, res) => res.send(view(req.query.product)));
}
app.get("/products/:slug", (req, res, next) => {
  const p = find(req.params.slug);
  if (p) return res.send(v.detail(p));
  next();
});
app.get("/robots.txt", (req, res) =>
  res.type("text").send("User-agent: *\nAllow: /\nDisallow: /api/\n"),
);
app.use((req, res) => res.status(404).send(v.missing()));
app.use((err, req, res, next) =>
  res.status(err.status || 500).json({ error: "Unable to complete request." }),
);
if (require.main === module) app.listen(Number(env.PORT || 3000), "0.0.0.0");
module.exports = app;
