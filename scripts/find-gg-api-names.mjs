const res = await fetch("https://data.gg.go.kr/portal/openapi/usagePage.do", {
  headers: { "User-Agent": "Mozilla/5.0" },
});
const html = await res.text();
const apis = [...html.matchAll(/openapi\.gg\.go\.kr\/([A-Z0-9_]+)/g)].map((m) => m[1]);
console.log([...new Set(apis)].slice(0, 30).join("\n"));
