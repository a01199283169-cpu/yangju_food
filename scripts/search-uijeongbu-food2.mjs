const html = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("경기도 의정부시_식품"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
for (const id of ids.slice(0, 10)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  console.log(id, page.match(/<title>([^<]+)/)?.[1]?.slice(0, 75));
}

// odcloud: search authorized datasets via infuser meta on yangju page
const page3079041 = await fetch("https://www.data.go.kr/data/3079041/fileData.do", {
  headers: { "User-Agent": "Mozilla/5.0" },
}).then((r) => r.text());
const links = [...page3079041.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]);
console.log("\nrelated on yangju page:", links);

// search infuser openapi list
const key =
  "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a";
const listUrl = `https://api.odcloud.kr/api/uddi:catalog?page=1&perPage=100&serviceKey=${key}`;
const list = await fetch(listUrl).then((r) => r.json()).catch((e) => ({ err: e.message }));
console.log("\ncatalog:", list.code ?? list.totalCount, list.msg ?? "");
