import { test } from "node:test";
import assert from "node:assert/strict";
import { isHidden, sendEntry, onRequest } from "./_middleware.js";

test("source files and folders answer 404, pages do not", () => {
  for (const path of ["/%70ackage.json", "//README.md", "/brand/%4EOTES.md", "/%66unctions/mcp.js", "/server%2Freference-check/README.md", "/netlify.toml", "/.gitignore", "/%E0%A4%A", "/README.md", "/package.json", "/docs/x.md", "/server/a.mjs", "/functions/mcp.js", "/node_modules/zod/x", "/netlify/functions/mcp.mjs", "/docs"]) {
    assert.equal(isHidden(path), true, path);
  }
  for (const path of ["/", "/about/", "/reporting/", "/brand/", "/documents/", "/server-room/"]) {
    assert.equal(isHidden(path), false, path);
  }
});

test("a form entry becomes one email with every field but the form name and the trap", async () => {
  let sent;
  const fakeFetch = async (url, init) => { sent = { url, init }; return new Response("{}", { status: 201 }); };
  const env = { BREVO_API_KEY: "k", FORM_TO: "to@example.com", FORM_FROM: "from@example.com" };
  const fields = new URLSearchParams("form-name=contact&name=Sam&email=sam@example.com&message=Hello&referral-source=");
  const res = await sendEntry(fields, env, fakeFetch);
  assert.equal(res.status, 201);
  assert.equal(sent.url, "https://api.brevo.com/v3/smtp/email");
  assert.equal(sent.init.headers["api-key"], "k");
  const body = JSON.parse(sent.init.body);
  assert.deepEqual(body.to, [{ email: "to@example.com" }]);
  assert.equal(body.sender.email, "from@example.com");
  assert.equal(body.subject, "New contact entry from the website");
  assert.equal(body.textContent, "name: Sam\nemail: sam@example.com\nmessage: Hello");
  assert.deepEqual(body.replyTo, { email: "sam@example.com" });
});

test("an entry without a usable email address gets no reply-to", async () => {
  let body;
  const fakeFetch = async (_url, init) => { body = JSON.parse(init.body); return new Response("{}"); };
  await sendEntry(new URLSearchParams("form-name=readiness-check&email=not-an-address"), { FORM_TO: "a@b.c", FORM_FROM: "a@b.c", BREVO_API_KEY: "k" }, fakeFetch);
  assert.equal(body.replyTo, undefined);
});

const post = (path, body, extra = {}) => new Request(`https://alignmentandintegration.com${path}`, {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded", ...extra },
  body,
});
const env = { BREVO_API_KEY: "k", FORM_TO: "a@b.c", FORM_FROM: "a@b.c" };

test("www and the old domain redirect to the bare domain, keeping path and query", async () => {
  const next = async () => new Response("page");
  for (const host of ["www.alignmentandintegration.com", "align-n-integrate.com", "www.align-n-integrate.com"]) {
    const res = await onRequest({ request: new Request(`https://${host}/about/?x=1`), env, next });
    assert.equal(res.status, 301, host);
    assert.equal(res.headers.get("location"), "https://alignmentandintegration.com/about/?x=1", host);
  }
  assert.equal(await (await onRequest({ request: new Request("https://alignmentandintegration.com/about/"), env, next })).text(), "page");
});

test("only the two forms the pages carry are accepted, and big posts are refused", async () => {
  const next = async () => new Response("page");
  assert.equal((await onRequest({ request: post("/", "form-name=anything&message=spam"), env, next })).status, 404);
  assert.equal((await onRequest({ request: post("/", "form-name=contact&referral-source=bot"), env, next })).status, 200);
  const big = "form-name=contact&message=" + "x".repeat(17 * 1024);
  assert.equal((await onRequest({ request: post("/", big), env, next })).status, 413);
});
