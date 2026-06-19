const urls = [
  "https://file.localdata.go.kr/file/excellent_restaurant_info/info",
  "https://www.localdata.go.kr/file/excellent_restaurant_info/info",
  "https://www.data.go.kr/cmm/cmm/fileDownload.do?fileSn=192",
];

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
  Referer: "https://www.data.go.kr/data/15096282/standard.do",
};

for (const url of urls) {
  const res = await fetch(url, { headers, redirect: "follow" });
  console.log("\n", url);
  console.log(" status:", res.status, "type:", res.headers.get("content-type"));
  const buf = await res.arrayBuffer();
  if (buf.byteLength > 1000) {
    const text = new TextDecoder("utf-8").decode(buf);
    console.log(" header:", text.split("\n")[0]?.slice(0, 120));
    console.log(
      " uijeongbu:",
      text.split("\n").filter((l) => l.includes("의정부")).length
    );
  } else {
    console.log(new TextDecoder("utf-8").decode(buf).slice(0, 200));
  }
}
