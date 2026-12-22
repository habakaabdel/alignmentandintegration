// Runs before every request on Cloudflare Pages. It carries the three things
// the _redirects file cannot: the old domain's redirect, the source files that
// must answer 404 (the publish root is the repo root), and the form posts.

// The old domain and the www name both send visitors to the bare domain.
const OLD_HOSTS = new Set(["align-n-integrate.com", "www.align-n-integrate.com", "www.alignmentandintegration.com"]);

const HIDDEN_FILES = new Set([
  "/README.md", "/design.md", "/HANDOFF.md", "/brand/NOTES.md",
  "/package.json", "/package-lock.json", "/netlify.toml", "/.gitignore",
]);
const HIDDEN_DIRS = ["/docs/", "/server/", "/netlify/", "/node_modules/", "/functions/"];

// The path as the file store will read it: decoded, with doubled slashes merged.
export function plainPath(raw) {
  let path;
  try { path = decodeURIComponent(raw); } catch { return null; }
  return path.replace(/\/{2,}/g, "/");
}

export function isHidden(raw) {
  const path = plainPath(raw);
  if (path === null) return true;
  return HIDDEN_FILES.has(path) || HIDDEN_DIRS.some((dir) => path.startsWith(dir) || path === dir.slice(0, -1));
}

// The two forms the pages carry; anything else is refused.
export const FORMS = new Set(["contact", "readiness-check"]);
const HONEYPOT = "referral-source";
export const MAX_BODY = 16 * 1024;

// One email per form entry, sent through Brevo's transactional API.
export async function sendEntry(fields, env, fetchImpl = fetch) {
  const formName = fields.get("form-name");
  const lines = [];
  for (const [key, value] of fields) {
    if (key === "form-name" || key === HONEYPOT) continue;
    lines.push(`${key}: ${value}`);
  }
  const replyTo = fields.get("email");
  const body = {
    sender: { email: env.FORM_FROM, name: "alignmentandintegration.com" },
    to: [{ email: env.FORM_TO }],
    subject: `New ${formName} entry from the website`,
    textContent: lines.join("\n") || "(empty entry)",
  };
  if (replyTo && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(replyTo)) body.replyTo = { email: replyTo };
  return fetchImpl("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
  });
}

// What a browser without script sees after a native post.
const SENT_PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sent</title><p>Thank you. Your message was sent.</p><p><a href="/">Back to the site</a></p></html>`;

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  if (OLD_HOSTS.has(url.hostname)) {
    return Response.redirect(`https://alignmentandintegration.com${url.pathname}${url.search}`, 301);
  }

  if (isHidden(url.pathname)) {
    const page = await env.ASSETS.fetch(new URL("/404.html", url));
    return new Response(page.body, { status: 404, headers: page.headers });
  }

  const type = request.headers.get("content-type") || "";
  if (request.method === "POST" && type.includes("application/x-www-form-urlencoded") && url.pathname !== "/mcp") {
    if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return new Response("Too large", { status: 413 });
    const text = await request.text();
    if (text.length > MAX_BODY) return new Response("Too large", { status: 413 });
    const fields = new URLSearchParams(text);
    if (!FORMS.has(fields.get("form-name"))) return new Response("Not found", { status: 404 });
    if (fields.get(HONEYPOT)) return new Response("OK"); // a filled trap field is a robot: accept, send nothing
    if (!env.BREVO_API_KEY || !env.FORM_TO || !env.FORM_FROM) {
      console.error("form: BREVO_API_KEY, FORM_TO or FORM_FROM not set");
      return new Response("Form not configured", { status: 503 });
    }
    const sent = await sendEntry(fields, env);
    if (!sent.ok) {
      console.error("form: Brevo answered", sent.status);
      return new Response("Could not send", { status: 502 });
    }
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/html")) return new Response(SENT_PAGE, { headers: { "content-type": "text/html; charset=utf-8" } });
    return new Response("OK");
  }

  return next();
}
