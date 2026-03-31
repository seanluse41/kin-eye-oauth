/**
 * POST /exchange
 * Body: { code, redirectUri, clientId, clientSecret, subdomain, domain }
 */
export const handler = async (event) => {
  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const { code, redirectUri, clientId, clientSecret, subdomain, domain } = body;

  if (!code || !redirectUri || !clientId || !clientSecret || !subdomain || !domain) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing required fields" }),
    };
  }

  const authHeader = "Basic " + Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const tokenUrl = `https://${subdomain}.${domain}/oauth2/token`;

  const params = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  });

  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const data = await response.json();

  if (!response.ok) {
    return {
      statusCode: response.status,
      body: JSON.stringify({ error: "Token exchange failed", detail: data }),
    };
  }

  return {
    statusCode: 200,
    headers: { "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(data),
  };
};
