const html = await fetch(
  "https://file.localdata.go.kr/file/excellent_restaurant_info/info",
  {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Referer: "https://www.data.go.kr/",
    },
  }
).then((r) => r.text());

for (const kw of ["download", "Download", "다운", "csv", "CSV", "fileDown", "getFile", "ajax"]) {
  let pos = 0;
  let count = 0;
  while (count < 3) {
    const idx = html.indexOf(kw, pos);
    if (idx < 0) break;
    console.log(`\n[${kw}@${idx}]`, html.slice(idx, idx + 120).replace(/\s+/g, " "));
    pos = idx + kw.length;
    count += 1;
  }
}
