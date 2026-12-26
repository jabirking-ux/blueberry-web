// Tiny Cloudflare Worker for Blueberry GitHub OAuth token exchange.
// Set secrets in Cloudflare Dashboard or via:
//   wrangler secret put GITHUB_CLIENT_ID
//   wrangler secret put GITHUB_CLIENT_SECRET
const ALLOWED_ORIGIN = "https://jabirking-ux.github.io";

function corsHeaders(origin) {
  const allow = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: corsHeaders(origin),
      });
    }

    try {
      const { code } = await request.json();
      if (!code || typeof code !== "string") {
        return new Response(JSON.stringify({ error: "Missing code" }), {
          status: 400,
          headers: corsHeaders(origin),
        });
      }

      const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const tokenData = await tokenRes.json();
      if (!tokenData.access_token) {
        return new Response(JSON.stringify({ error: tokenData.error_description || "Token exchange failed" }), {
          status: 401,
          headers: corsHeaders(origin),
        });
      }

      const userRes = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "blueberry-oauth-worker",
        },
      });
      const user = await userRes.json();
      return new Response(
        JSON.stringify({
          login: user.login,
          name: user.name || user.login,
          avatar_url: user.avatar_url,
          html_url: user.html_url,
        }),
        { status: 200, headers: corsHeaders(origin) }
      );
    } catch {
      return new Response(JSON.stringify({ error: "Server error" }), {
        status: 500,
        headers: corsHeaders(origin),
      });
    }
  },
};
