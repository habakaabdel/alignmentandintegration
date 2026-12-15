import { test } from "node:test";
import assert from "node:assert/strict";
import { isHidden, sendEntry } from "./_middleware.js";

test("source files and folders answer 404, pages do not", () => {
  for (const path of ["/README.md", "/package.json", "/docs/x.md", "/server/a.mjs", "/functions/mcp.js", "/node_modules/zod/x", "/netlify/functions/mcp.mjs", "/docs"]) {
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
