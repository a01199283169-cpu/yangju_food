const html = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("경기도 의정부시"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
console.log("ids count", ids.length);

for (const id of ids) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  if (!/음식|맛|식당|모범|식품접객/.test(title)) continue;
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  const rows = Number(page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1] ?? 0);
  if (!file || rows <= 0 || rows > 2000) continue;
  const buf = await fetch(
    `https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=${file}&fileDetailSn=1`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.arrayBuffer());
  const text = new TextDecoder("euc-kr").decode(buf);
  const uij = (text.match(/의정부/g) || []).length;
  if (uij >= 3) {
    console.log("\nFOUND", id, rows, file, title.slice(0, 70), "matches", uij);
    console.log(text.split("\n")[0]);
    console.log(text.split("\n")[1]?.slice(0, 120));
  }
}
