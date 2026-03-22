/**
 * /callback - Kintone redirects here after user approves OAuth
 * params: code, state
 */
export const handler = async (event) => {
  const { code, state, error } = event.queryStringParameters || {};

  if (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error }),
    };
  }

  if (!code) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing code parameter" }),
    };
  }

  if (!state) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing state parameter" }),
    };
  }

  const appRedirect = `kin-eye://oauth/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;

  return {
    statusCode: 200,
    headers: { "Content-Type": "text/html" },
    body: `<!DOCTYPE html>
<html>
<head><title>Redirecting...</title></head>
<body>
<script>
  window.location.href = "${appRedirect}";
  setTimeout(() => window.close(), 500);
</script>
<p>Opening app...</p>
</body>
</html>`,
  };
};