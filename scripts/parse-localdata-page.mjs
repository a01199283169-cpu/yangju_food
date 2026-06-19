const pageUrl = "https://file.localdata.go.kr/file/excellent_restaurant_info/info";
const html = await fetch(pageUrl, {
  headers: {
    "User-Agent": "Mozilla/5.0",
    Referer: "https://www.data.go.kr/data/15076765/fileData.do",
  },
}).then((r) => r.text());

const links = [...html.matchAll(/(?:href|src|action)=["']([^"']+)["']/gi)].map((m) => m[1]);
const csvLinks = links.filter((l) => /csv|download|file|excellent|\.zip/i.test(l));
console.log("links:", [...new Set(csvLinks)].slice(0, 20).join("\n"));

// script 내 URL
const scripts = [...html.matchAll(/https?:[^"'\s]+/g)].map((m) => m[0]);
const interesting = scripts.filter((u) =>
  /localdata|csv|excellent|download/i.test(u)
);
console.log("\nscript urls:", [...new Set(interesting)].slice(0, 15).join("\n"));

// onclick / function
const fn = [...html.matchAll(/function\s+\w+[^}]+\}/g)]
  .map((m) => m[0])
  .filter((s) => /location|href|download|csv/i.test(s))
  .slice(0, 3);
fn.forEach((f) => console.log("\nfn:", f.slice(0, 300)));
