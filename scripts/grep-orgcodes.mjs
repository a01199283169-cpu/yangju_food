const html = await fetch(
  "https://file.localdata.go.kr/file/excellent_restaurant_info/info",
  {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Referer: "https://www.data.go.kr/data/15076765/fileData.do",
      Accept: "text/html",
    },
  }
).then((r) => r.text());

const orgCodes = [...html.matchAll(/data-download-url="([^"]+)"/g)].map((m) => m[1]);
const gyeonggi = orgCodes.filter((u) => /41|경기|411|412|413|414|415|416|418|419/i.test(u));
console.log("total org codes:", orgCodes.length);
console.log("gyeonggi related:", gyeonggi.slice(0, 30).join("\n"));

const uij = orgCodes.filter((u) => /의정부|41150|uijeong/i.test(u));
console.log("\nuijeongbu:", uij);

// search 의정부 text in page
const idx = html.indexOf("의정부");
console.log("\ntext around 의정부:", html.slice(idx - 150, idx + 200));
