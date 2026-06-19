/** 경기데이터드림·전국 모범음식점 다운로드 URL 탐색 */
const page = await fetch(
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1",
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

console.log("page length:", page.length);
const hrefs = [...page.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const interesting = hrefs.filter((h) =>
  /csv|down|file|open|ajax|data/i.test(h)
);
console.log("interesting hrefs:\n", [...new Set(interesting)].slice(0, 25).join("\n"));

// national dataset via data.go.kr
const natPage = await fetch("https://www.data.go.kr/data/15096282/fileData.do", {
  headers: { "User-Agent": "Mozilla/5.0" },
}).then((r) => r.text());
console.log("\nnational title:", natPage.match(/<title>([^<]+)/)?.[1]);
console.log("national file:", natPage.match(/atchFileId=(FILE_[^&]+)/)?.[1]);

const fileId = natPage.match(/atchFileId=(FILE_[^&]+)/)?.[1];
if (fileId) {
  const buf = await fetch(
    `https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=${fileId}&fileDetailSn=1`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.arrayBuffer());
  const text = new TextDecoder("utf-8").decode(buf);
  const lines = text.trim().split(/\r?\n/);
  console.log("national rows:", lines.length - 1);
  console.log("header:", lines[0]?.slice(0, 200));
  for (const c of ["포천", "양주", "동두천", "의정부"]) {
    const n = lines.filter((l) => l.includes(`경기도 ${c}`)).length;
    console.log(c, n);
  }
}
