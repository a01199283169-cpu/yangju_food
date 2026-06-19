const html = await fetch(
  "https://file.localdata.go.kr/file/excellent_restaurant_info/info",
  { headers: { "User-Agent": "Mozilla/5.0", Referer: "https://www.data.go.kr/" } }
).then((r) => r.text());

const idx = html.indexOf("download-btn");
console.log(html.slice(idx, idx + 800));

const idx2 = html.indexOf("file-download");
console.log("\n--- file-download ---\n", html.slice(idx2, idx2 + 600));

const idx3 = html.indexOf("excellent_restaurant");
console.log("\n--- excellent ---\n", html.slice(idx3, idx3 + 1000));
