/** 식품안전나라 샘플 API로 의정부 모범음식점 가능 여부 확인 */
const sampleUrl =
  "http://openapi.foodsafetykorea.go.kr/api/sample/I1590/json/1/100";
const res = await fetch(sampleUrl);
const json = await res.json();
const rows = json?.I1590?.row ?? json?.body?.items ?? [];
console.log("status", res.status, "rows", rows.length);
if (rows[0]) console.log("fields", Object.keys(rows[0]).join(", "));
const uij = rows.filter((r) =>
  JSON.stringify(r).includes("의정부")
);
console.log("uijeongbu in sample:", uij.length);
if (uij[0]) console.log(uij[0]);
