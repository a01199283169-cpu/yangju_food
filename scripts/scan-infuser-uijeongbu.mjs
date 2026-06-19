/** infuser namespace id 범위에서 의정부 모범음식점 API 탐색 */
const targets = [];

for (let id = 3070000; id <= 3085000; id += 50) {
  targets.push(`${id}/v1`);
}

let hits = 0;
for (const ns of targets) {
  const res = await fetch(`https://infuser.odcloud.kr/oas/docs?namespace=${ns}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) continue;
  const text = await res.text();
  if (!text.includes("의정부") || !/음식|모범|맛/.test(text)) continue;
  const title = text.match(/"title":"([^"]+)"/)?.[1];
  const path = text.match(/"paths":\{"(\/[^"]+)"/)?.[1];
  console.log(ns.replace("/v1", ""), title, path);
  hits += 1;
  if (hits >= 5) break;
}
console.log("done, hits:", hits);
