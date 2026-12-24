const COOKIE = "session";
const DAYS = 90;
const MINIMUM = 14;
const text = new TextEncoder();

const key = (password) => crypto.subtle.importKey("raw", text.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const hex = (buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
const bytes = (value) => new Uint8Array((value.match(/../g) || []).map((pair) => parseInt(pair, 16)));

async function issue(password) {
  const expires = String(Date.now() + DAYS * 86400000);
  return `${expires}.${hex(await crypto.subtle.sign("HMAC", await key(password), text.encode(expires)))}`;
}

async function signedIn(request, password) {
  const match = (request.headers.get("Cookie") || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d{13})\\.([0-9a-f]{64})(?:;|$)`));
  if (!match || Number(match[1]) < Date.now()) return false;
  return crypto.subtle.verify("HMAC", await key(password), bytes(match[2]), text.encode(match[1]));
}

async function matches(attempt, password) {
  if (!attempt || attempt.length > 256) return false;
  const proof = await crypto.subtle.sign("HMAC", await key(attempt), text.encode("sign in"));
  return crypto.subtle.verify("HMAC", await key(password), proof, text.encode("sign in"));
}

function page(status, message, form = true) {
  const body = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sign in</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:1rem;background:#212a29;color:#e9e6d6;font:1rem/1.5 "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif}
main{width:100%;max-width:22rem;padding:1.5rem;background:#2a3533;border:1px solid #465552}
h1{margin:0 0 1rem;font:600 1.75rem/1.1 Bahnschrift,"DIN Alternate","Roboto Condensed","Arial Narrow",sans-serif;font-stretch:85%}
label{display:block;margin-bottom:.35rem;color:#afb9b0;font-size:.9rem}
input,button{width:100%;padding:.65rem .75rem;border:1px solid #465552;border-radius:0;font:inherit}
input{background:#18201f;color:inherit}
button{margin-top:.75rem;background:#d9b25a;border-color:#d9b25a;color:#212a29;font-weight:600;cursor:pointer}
input:focus-visible,button:focus-visible{outline:2px solid #8fc4da;outline-offset:2px}
p{margin:0}
form+p,p+form{margin-top:1rem}
[role=alert]{color:#f0a07c}
</style>
</head>
<body>
<main>
<h1>Order of Battle</h1>
${message ? `<p role="alert">${message}</p>` : ""}
${form ? `<form method="post" action="/sign-in">
<input type="text" name="username" value="order-of-battle" autocomplete="username" hidden>
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
<button>Sign in</button>
</form>` : ""}
</main>
</body>
</html>`;
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "same-origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const password = env.SITE_PASSWORD || "";
    if (password.length < MINIMUM) return page(503, `This site is locked. Set a SITE_PASSWORD secret of at least ${MINIMUM} characters in Cloudflare.`, false);
    const url = new URL(request.url);
    if (url.pathname === "/sign-in" && request.method === "POST") {
      const attempt = await request.formData().then((form) => String(form.get("password") || ""), () => "");
      if (!(await matches(attempt, password))) return page(401, "Wrong password. Try again.");
      return new Response(null, {
        status: 303,
        headers: {
          Location: "/",
          "Cache-Control": "no-store",
          "Set-Cookie": `${COOKIE}=${await issue(password)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`
        }
      });
    }
    if (!(await signedIn(request, password))) return page(401, "");
    if (url.pathname === "/sign-in") return Response.redirect(new URL("/", url), 303);
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("Cache-Control", url.pathname.startsWith("/assets/photos/") && asset.ok ? "private, max-age=2592000" : "private, no-cache");
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  }
};
