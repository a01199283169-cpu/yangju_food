const html = await fetch(
  "https://file.localdata.go.kr/file/excellent_restaurant_info/info",
  {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Referer: "https://www.data.go.kr/",
    },
  }
).then((r) => r.text());

const idx = html.indexOf("excellent");
console.log("excellent idx:", idx);
if (idx >= 0) console.log(html.slice(idx - 100, idx + 300));

const all = [...html.matchAll(/excellent[^"'\s<>]*/gi)].map((m) => m[0]);
console.log("\nmatches:", [...new Set(all)]);

const restaurant = [...html.matchAll(/restaurant[^"'\s<>]*/gi)].map((m) => m[0]);
console.log("restaurant:", [...new Set(restaurant)].slice(0, 10));

// file-cat sections
const cats = [...html.matchAll(/id="file-cat-\d+"[^>]*>[\s\S]{0,500}/g)].slice(0, 5);
cats.forEach((c) => console.log("\n---", c[0].slice(0, 200)));
