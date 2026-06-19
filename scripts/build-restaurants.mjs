/**
 * 공공데이터포털 파일데이터(CSV)를 내려받아 통합 JSON 생성
 * 대상: 포천·양주·동두천·의정부 (의정부는 공개 CSV 없음 → 전국 표준데이터에서 추출)
 * 실행: npm run build:data
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.join(__dirname, "../public/data/restaurants.json");

/** 앱에서 사용할 4개 시 (검색·필터용) */
const TARGET_CITIES = ["포천시", "양주시", "동두천시", "의정부시"];

// 시별 공공데이터 CSV (로그인 없이 다운로드)
const CSV_SOURCES = [
  {
    region: "양주시",
    url: "https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=FILE_000000003602769&fileDetailSn=1",
  },
  {
    region: "동두천시",
    url: "https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=FILE_000000003656520&fileDetailSn=1",
  },
  {
    region: "포천시",
    url: "https://www.data.go.kr/cmm/cmm/fileDownload.do?atchFileId=FILE_000000002925474&fileDetailSn=1",
  },
];

/** 전국 모범음식점 표준데이터 (의정부 등 CSV 미공개 지역 보완) */
const NATIONAL_CSV_URL =
  "https://file.localdata.go.kr/file/excellent_restaurant_info/excellent_restaurant_info.csv";

/** CSV 한 줄 파싱 (따옴표·쉼표 처리) */
function parseCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/** CSV 텍스트 → 객체 배열 */
function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).filter(Boolean).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""]));
  });
}

/** 포천 CSV: '호국로964번길 12' → 경기도 포천시 주소로 보완 */
function normalizePocheonAddress(rawAddress) {
  const address = (rawAddress || "").trim();
  if (!address) return "";
  if (/^경기/.test(address)) return address;
  return `경기도 포천시 ${address}`;
}

/** 다양한 CSV/API 형식을 앱 공통 형식으로 변환 */
function normalizeRow(row, region, index) {
  const name =
    row["업소명"] ||
    row["모범업소명"] ||
    row["모범업소명 "] ||
    row["BSSH_NM"] ||
    "";

  let address =
    row["소재지(도로명)"] ||
    row["소재지도로명주소"] ||
    row["소재지"] ||
    row["REFINE_ROADNM_ADDR"] ||
    row["RDNMADR"] ||
    "";

  if (region === "포천시") {
    address = normalizePocheonAddress(address);
  }

  const type =
    row["업태명"] ||
    row["업태"] ||
    row["음식의유형"] ||
    row["INDUTY_NM"] ||
    "기타";

  const food =
    row["주음식"] ||
    row["대표메뉴"] ||
    row["주메뉴"] ||
    row["주된음식"] ||
    row["PNCPL_FOOD_NM"] ||
    "";

  const phone = (
    row["전화번호"] ||
    row["전화번호 "] ||
    row["업체연락처"] ||
    row["TELNO"] ||
    ""
  ).replace(/\s+/g, "");

  const district =
    row["행정동"] || row["행정읍면동"] || row["SIGNGU_NM"] || region;
  const org = row["관리기관명"] || row["분야명"] || "지자체";
  const baseDate = row["데이터기준일자"] || row["APPN_DT"] || "";

  // 주소·region에서 시군명 추출
  const cityMatch =
    address.match(/경기도\s+([^\s]+)/) ||
    `${region}`.match(/(포천|양주|동두천|의정부)/);
  let city = cityMatch ? cityMatch[1] : region.replace(/시$/, "");
  if (!city.endsWith("시")) city = `${city}시`;

  return {
    id: `${city}-${name}-${address}`.replace(/\s+/g, ""),
    연번: index,
    업소명: name,
    업태명: type,
    주음식: food,
    "소재지(도로명)": address,
    전화번호: phone,
    행정동: district,
    관리기관명: org,
    데이터기준일자: baseDate,
    지역: city,
  };
}

/** 유효한 식당 데이터만 남김 */
function isValidRestaurant(item) {
  return item["업소명"] && item["소재지(도로명)"];
}

/** 4개 시만 포함 */
function isTargetCity(item) {
  const region = item["지역"] || "";
  const address = item["소재지(도로명)"] || "";
  return TARGET_CITIES.some(
    (city) => region.includes(city.replace("시", "")) || address.includes(city)
  );
}

/** 중복 제거 (업소명 + 주소 기준) */
function dedupeRestaurants(list) {
  const seen = new Set();
  return list.filter((item) => {
    const key = `${item["업소명"]}|${item["소재지(도로명)"]}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function downloadCsv(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) throw new Error(`다운로드 실패: ${url}`);
  const buffer = await res.arrayBuffer();
  // 공공데이터 CSV는 EUC-KR, 전국 표준데이터는 UTF-8
  const utf8 = new TextDecoder("utf-8").decode(buffer);
  if (!utf8.includes("�") && /업소명|BSSH_NM/.test(utf8.split("\n")[0] ?? "")) {
    return utf8;
  }
  return new TextDecoder("euc-kr").decode(buffer);
}

/** 의정부: 공개 CSV 없음 → 전국 표준데이터에서 필터 (실패 시 빈 배열) */
async function fetchUijeongbuFromNational(startIndex) {
  try {
    const csv = await downloadCsv(NATIONAL_CSV_URL);
    const rows = parseCsv(csv);
    return rows
      .filter((row) => {
        const addr =
          row["REFINE_ROADNM_ADDR"] ||
          row["RDNMADR"] ||
          row["SITEWHLS_ADDR"] ||
          "";
        return addr.includes("의정부");
      })
      .map((row, i) => normalizeRow(row, "의정부시", startIndex + i + 1))
      .filter(isValidRestaurant);
  } catch (err) {
    console.warn(`의정부(전국 표준데이터) 스킵: ${err.message}`);
    return [];
  }
}

async function main() {
  let allRows = [];

  for (const source of CSV_SOURCES) {
    const csv = await downloadCsv(source.url);
    const rows = parseCsv(csv);
    const normalized = rows
      .map((row, i) => normalizeRow(row, source.region, allRows.length + i + 1))
      .filter(isValidRestaurant)
      .filter(isTargetCity);
    allRows = allRows.concat(normalized);
    console.log(`${source.region}: ${normalized.length}건 추가`);
  }

  const uijeongbuRows = await fetchUijeongbuFromNational(allRows.length);
  if (uijeongbuRows.length > 0) {
    allRows = allRows.concat(uijeongbuRows);
    console.log(`의정부시: ${uijeongbuRows.length}건 추가 (전국 표준데이터)`);
  } else {
    console.warn("의정부시: 공개 CSV·전국 데이터 다운로드 실패 → 0건");
  }

  const restaurants = dedupeRestaurants(allRows)
    .filter(isTargetCity)
    .map((item, i) => ({
      ...item,
      연번: i + 1,
    }));

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(
    OUTPUT_PATH,
    JSON.stringify(
      {
        totalCount: restaurants.length,
        baseDate: restaurants[0]?.["데이터기준일자"] ?? "",
        regions: TARGET_CITIES,
        restaurants,
      },
      null,
      2
    ),
    "utf-8"
  );

  const byCity = Object.fromEntries(
    TARGET_CITIES.map((city) => [
      city,
      restaurants.filter((r) => r["지역"] === city || r["소재지(도로명)"].includes(city))
        .length,
    ])
  );
  console.log("\n시별 건수:", byCity);
  console.log(`✅ 총 ${restaurants.length}건 → ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
