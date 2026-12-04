// Password-protects everything under /admin/ (Decap CMS + Visual Studio).
// Set ADMIN_USERNAME and ADMIN_PASSWORD in Netlify → Site configuration → Environment variables.
// If they are not set, access is denied (fails closed).

const enc = new TextEncoder();

// Constant-time string comparison
function safeEqual(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  const len = Math.max(x.length, y.length);
  for (let i = 0; i < len; i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

function challenge() {
  return new Response("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Alkos Media Admin", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export default async (request, context) => {
  const user = Deno.env.get("ADMIN_USERNAME");
  const pass = Deno.env.get("ADMIN_PASSWORD");
  if (!user || !pass) {
    return new Response("Admin is locked: credentials are not configured.", { status: 503 });
  }

  const header = request.headers.get("authorization") || "";
  if (!header.startsWith("Basic ")) return challenge();

  let decoded = "";
  try {
    const bytes = Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0));
    decoded = new TextDecoder().decode(bytes);
  } catch (_) {
    return challenge();
  }
  const i = decoded.indexOf(":");
  if (i < 0) return challenge();

  const okUser = safeEqual(decoded.slice(0, i), user);
  const okPass = safeEqual(decoded.slice(i + 1), pass);
  if (!(okUser && okPass)) return challenge();

  const response = await context.next();
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
};

export const config = { path: ["/admin", "/admin/*", "/studio.html"] };
