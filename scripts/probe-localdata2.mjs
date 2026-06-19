const url = "https://file.localdata.go.kr/file/excellent_restaurant_info/info";

const headerSets = [
  {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    Accept: "text/csv,application/csv,*/*",
    Referer: "https://www.data.go.kr/data/15076765/fileData.do",
  },
  {
    "User-Agent": "Mozilla/5.0",
    Accept: "*/*",
    Referer: "https://www.localdata.go.kr/",
  },
];

for (const headers of headerSets) {
  const res = await fetch(url, { headers, redirect: "follow" });
  const ct = res.headers.get("content-type");
  const buf = await res.arrayBuffer();
  const head = new TextDecoder("utf-8").decode(buf.slice(0, 500));
  console.log("\nheaders set ->", res.status, ct, buf.byteLength);
  console.log(head.slice(0, 200));
}

// data.go.kr download redirect
const alt = "https://www.data.go.kr/cmm/cmm/fileDownload.do?fileSn=234";
const res2 = await fetch(alt, {
  headers: { "User-Agent": "Mozilla/5.0" },
  redirect: "follow",
});
console.log("\nfileSn 234:", res2.status, res2.headers.get("content-type"));
const buf2 = await res2.arrayBuffer();
console.log("size", buf2.byteLength, new TextDecoder("utf-8").decode(buf2).slice(0, 150));
