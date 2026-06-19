const url =
  "https://openapi.gg.go.kr/GGEXPSDLV?KEY=sample&Type=json&pIndex=1&pSize=10";
const res = await fetch(url);
const text = await res.text();
console.log(text.slice(0, 1500));
