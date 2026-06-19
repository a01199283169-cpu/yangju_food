const urls = [
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=3",
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1",
];

for (const url of urls) {
  const html = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } }).then(
    (r) => r.text()
  );
  console.log("\n===", url.split("infSeq=")[1], "===");
  const fns = [...html.matchAll(/function\s+(fn[A-Za-z0-9_]+)/g)].map((m) => m[1]);
  console.log([...new Set(fns)].filter((f) => /down|file|csv|json|xml/i.test(f)).join(", "));
  const ajax = [...html.matchAll(/url\s*:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  console.log(
    [...new Set(ajax)]
      .filter((u) => /down|file|csv|json|data|open/i.test(u))
      .slice(0, 15)
      .join("\n")
  );
}
