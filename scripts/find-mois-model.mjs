const html = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("행정안전부_모범음식점정보"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
console.log("ids:", ids);

for (const id of ids.slice(0, 5)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)/)?.[1];
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  const rows = page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1];
  const urlField = page.match(/https:\/\/file\.localdata\.go\.kr[^"'<\s]+/);
  console.log("\n", id, title?.slice(0, 70));
  console.log(" file:", file, "rows:", rows);
  console.log(" ext:", urlField?.[0]);
}
