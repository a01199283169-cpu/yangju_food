const key =
  "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a";

const namespaces = ["15105675/v1", "3070764/v1", "15057674/v1"];

for (const ns of namespaces) {
  const swagger = await fetch(`https://infuser.odcloud.kr/oas/docs?namespace=${ns}`, {
    headers: { Accept: "application/json" },
  }).then((r) => r.text());
  const title = swagger.match(/"title":"([^"]+)"/)?.[1];
  const path = swagger.match(/"paths":\{"(\/[^"]+)"/)?.[1];
  console.log("\n", ns, title, path ?? "no path");
  if (path) {
    const url = `https://api.odcloud.kr/api${path}?serviceKey=${key}&page=1&perPage=3`;
    const j = await fetch(url).then((r) => r.json());
    console.log("  ->", j.totalCount ?? j.code, j.msg ?? "", j.data?.[0]?.["업소명"] ?? "");
  }
}

// 동두천 API 테스트
const ddc =
  "/3072010/v1/uddi:3ffb6608-0235-4b22-b119-b56bb4866e46";
const ddcJson = await fetch(
  `https://api.odcloud.kr/api${ddc}?serviceKey=${key}&page=1&perPage=100`
).then((r) => r.json());
console.log("\n동두천 API:", ddcJson.totalCount, ddcJson.code, ddcJson.msg);

// 의정부 namespace brute: search infuser titles
const probeIds = [
  "3079000/v1",
  "3079100/v1",
  "3079200/v1",
  "3078500/v1",
  "3078000/v1",
  "15110000/v1",
];
for (const ns of probeIds) {
  const swagger = await fetch(`https://infuser.odcloud.kr/oas/docs?namespace=${ns}`).then(
    (r) => r.text()
  );
  if (!swagger.includes("의정부")) continue;
  const title = swagger.match(/"title":"([^"]+)"/)?.[1];
  const path = swagger.match(/"paths":\{"(\/[^"]+)"/)?.[1];
  console.log("UIJ?", ns, title, path);
}
