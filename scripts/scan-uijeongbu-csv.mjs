const SEARCH = "의정부";
const res = await fetch(
  `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(SEARCH)}`,
  { headers: { "User-Agent": "Mozilla/5.0" } }
);
const html = await res.text();
const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];

for (const id of ids.slice(0, 15)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  const rows = Number(page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1] ?? 0);
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  if (!file || rows <= 0 || rows > 500) continue;

  const csvRes = await fetch(
    `https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=${file}&fileDetailSn=1`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  );
  const buf = await csvRes.arrayBuffer();
  const text = new TextDecoder("euc-kr").decode(buf);
  const count = (text.match(/의정부/g) || []).length;
  if (count >= 5) {
    console.log("FOUND", id, rows, file, count, title.slice(0, 50));
    console.log(text.split("\n").slice(0, 3).join("\n"));
  }
}
