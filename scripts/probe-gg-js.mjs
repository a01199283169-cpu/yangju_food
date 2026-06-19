const jsUrls = [
  "https://data.gg.go.kr/js/portal/data/service/selectServicePage.js",
  "https://data.gg.go.kr/js/portal/data/dataset/dataset.js",
  "https://data.gg.go.kr/js/common/sheet/ibleaders.js",
];

for (const url of jsUrls) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  console.log(url.split("/").pop(), res.status);
  if (!res.ok) continue;
  const text = await res.text();
  const hits = [...text.matchAll(/(?:csv|CSV|download|infId|infSeq|openData)[^'"\n]{0,60}/g)]
    .map((m) => m[0])
    .slice(0, 8);
  console.log(hits.join("\n"));
}

// gg portal search API
const searchUrls = [
  "https://data.gg.go.kr/portal/data/service/selectServiceData.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1&page=1&rows=100",
  "https://data.gg.go.kr/portal/data/service/openDataDownLoad.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1&fileType=CSV",
  "https://data.gg.go.kr/portal/data/service/fileDownload.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1&type=csv",
];

for (const url of searchUrls) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const ct = res.headers.get("content-type");
  const buf = await res.arrayBuffer();
  console.log("\n", url.split("/").pop(), res.status, ct, buf.byteLength);
  if (buf.byteLength < 400) console.log(new TextDecoder("utf-8").decode(buf));
  else console.log(new TextDecoder("utf-8").decode(buf).slice(0, 200));
}
