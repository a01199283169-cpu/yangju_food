const res = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("경기도 의정부시"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
);
const html = await res.text();
const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
console.log("ids", ids.slice(0, 20));

for (const id of ids.slice(0, 12)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  const rows = page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1];
  if (/음식|모범|식품|맛/.test(title)) {
    console.log(id, rows, file, title.slice(0, 60));
  }
}
