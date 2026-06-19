/** gg.go.kr CSV 다운로드 시도 */
const candidates = [
  "https://data.gg.go.kr/portal/data/service/selectFileDownload.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1&fileType=CSV",
  "https://data.gg.go.kr/openapi/3079041/v1/uddi:3ffeae3e-a5ad-4b4f-848c-d157aacb8642_202003271013",
  "https://openapi.gg.go.kr/GGEXPSDLV?KEY=sample&Type=json&pIndex=1&pSize=10",
  "https://data.gg.go.kr/portal/data/service/downloadFile.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1&fileType=csv",
];

for (const url of candidates) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      redirect: "follow",
    });
    const ct = res.headers.get("content-type");
    const buf = await res.arrayBuffer();
    console.log("\n", url.split("?")[0].split("/").slice(-1)[0]);
    console.log(" status:", res.status, "type:", ct, "size:", buf.byteLength);
    if (buf.byteLength < 500) {
      console.log(new TextDecoder("utf-8").decode(buf).slice(0, 200));
    } else {
      console.log(new TextDecoder("utf-8").decode(buf).slice(0, 150));
    }
  } catch (e) {
    console.log(url, e.message);
  }
}
