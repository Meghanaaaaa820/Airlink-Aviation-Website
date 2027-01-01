const { test } = require("node:test");
const assert = require("node:assert/strict");
for (const k of [
  "DATABASE_URL",
  "RESEND_FROM_EMAIL",
  "RESEND_API_KEY",
  "ENQUIRY_TO_EMAIL",
])
  delete process.env[k];
const app = require("./server");
test("catalogue and enquiry behaviour without external services", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await new Promise((resolve) => server.once("listening", resolve));
  const get = (path, opts) =>
    fetch("http://127.0.0.1:" + server.address().port + path, opts);
  const list = await (await get("/api/products")).json();
  assert.equal(list.length, 10);
  for (const p of list) {
    assert.equal((await get("/products/" + p.slug)).status, 200);
    for (const img of p.gallery) assert.equal((await get(img)).status, 200);
  }
  for (const d of await (await get("/api/resources")).json())
    assert.equal(
      (await get(d.href)).headers.get("content-type"),
      "application/pdf",
    );
  assert.equal((await get("/api/products/no-such-product")).status, 404);
  assert.equal(
    (await (await get("/api/products?featured=true")).json()).length,
    3,
  );
  const post = (body) =>
    get("/api/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  assert.equal((await post({})).status, 400);
  const data = {
    name: "Sample",
    phone: "1234567890",
    company: "Test",
    email: "test@example.org",
    message: "Test only",
    requirement: "Quote",
    productSlug: "microd-connectors",
  };
  assert.equal((await post(data)).status, 503);
  Object.assign(process.env, {
    RESEND_API_KEY: "mock",
    RESEND_FROM_EMAIL: "test@example.org",
    ENQUIRY_TO_EMAIL: "sales@example.org",
  });
  const original = global.fetch;
  t.mock.method(global, "fetch", (url, opts) =>
    url.startsWith("http://127.")
      ? original(url, opts)
      : Promise.resolve({
          ok: JSON.parse(opts.body).text.includes("Micro-D Connectors"),
        }),
  );
  assert.equal((await post(data)).status, 201);
});
