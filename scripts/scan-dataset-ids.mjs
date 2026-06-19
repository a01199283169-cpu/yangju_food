/** odcloud dataset id 주변에서 의정부 모범음식점 탐색 */
const baseIds = [];
for (let i = 3078500; i <= 3079500; i += 1) baseIds.push(String(i));

let found = 0;
for (const id of baseIds) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  if (!page.includes("의정부") || !/음식|모범|맛/.test(page)) continue;
  const title = page.match(/<title>([^<]+)/)?.[1] ?? "";
  if (!/음식|모범|맛/.test(title)) continue;
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  console.log(id, title.slice(0, 80), file);
  found += 1;
  if (found >= 10) break;
}

console.log("found", found);
