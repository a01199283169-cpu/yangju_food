const res = await fetch(
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1",
  { headers: { "User-Agent": "Mozilla/5.0" } }
);
const html = await res.text();
const urls = [...html.matchAll(/https?:[^"'\\s]+/g)]
  .map((m) => m[0])
  .filter((u) => /json|csv|download|Down|file/i.test(u));
console.log(urls.slice(0, 40).join("\n"));
