// netlify/functions/fetch-csv.js
export async function handler(event) {
  try {
    const url = (event.queryStringParameters && event.queryStringParameters.url) || "";
    if (!url) return { statusCode: 400, body: "Missing ?url=" };

    const idMatch = url.match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    let gid = "0";
    const gidMatch = url.match(/[#&?]gid=([0-9]+)/);
    if (gidMatch) gid = gidMatch[1];

    const candidates = [];
    if (idMatch) {
      const id = idMatch[1];
      candidates.push(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`);
      candidates.push(`https://docs.google.com/spreadsheets/d/${id}/pub?gid=${gid}&single=true&output=csv`);
      candidates.push(`https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&gid=${gid}`);
    } else {
      candidates.push(url);
    }

    let text = null;
    for (const u of candidates) {
      try {
        const res = await fetch(u, { redirect: "follow", headers: { "User-Agent": "NetlifyFunction" } });
        if (res.ok) {
          const body = await res.text();
          if (body && body.length > 0) { text = body; break; }
        }
      } catch (e) {}
    }

    if (!text) return { statusCode: 502, body: "All fetch attempts failed. Check Sheet sharing or publish settings." };

    return { statusCode: 200,
      headers: { "Content-Type": "text/csv; charset=utf-8", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" },
      body: text };
  } catch (e) {
    return { statusCode: 500, body: "Server error: " + (e?.message || String(e)) };
  }
}
