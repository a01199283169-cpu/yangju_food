/**
 * 경기 북부 4개 시(포천·양주·동두천·의정부) 모범음식점 데이터 로딩
 * - 빌드된 JSON(public/data/restaurants.json) 우선
 * - 양주시 odcloud API 데이터가 있으면 병합·갱신
 */

const SERVICE_KEY =
  "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a";

const YANGJU_API = {
  baseUrl: "https://api.odcloud.kr/api",
  endpoint: "/3079041/v1/uddi:3ffeae3e-a5ad-4b4f-848c-d157aacb8642_202003271013",
};

/** odcloud API URL 생성 */
function buildApiUrl(page, perPage) {
  const params = new URLSearchParams({
    serviceKey: SERVICE_KEY,
    page: String(page),
    perPage: String(perPage),
  });
  return `${YANGJU_API.baseUrl}${YANGJU_API.endpoint}?${params}`;
}

/** API 페이지 데이터 요청 */
async function fetchApiPage(page, perPage) {
  const res = await fetch(buildApiUrl(page, perPage));
  const json = await res.json();

  if (!res.ok || (json.code && json.code < 0)) {
    throw new Error(json.msg || "API 호출에 실패했습니다.");
  }
  return json;
}

/** 양주시 API 전체 조회 (실패 가능) */
async function fetchYangjuFromApi() {
  const first = await fetchApiPage(1, 100);
  let data = first.data ?? [];
  const totalCount = first.totalCount ?? data.length;

  if (totalCount > data.length) {
    const pageCount = Math.ceil(totalCount / 100);
    const pages = await Promise.all(
      Array.from({ length: pageCount - 1 }, (_, i) =>
        fetchApiPage(i + 2, 100).then((r) => r.data ?? [])
      )
    );
    pages.forEach((chunk) => {
      data = data.concat(chunk);
    });
  }

  return data.map((item) => ({ ...item, 지역: "양주시" }));
}

/** 빌드 스크립트로 생성한 통합 JSON */
async function fetchLocalJson() {
  const res = await fetch("/data/restaurants.json");
  if (!res.ok) throw new Error("로컬 데이터 파일을 찾을 수 없습니다.");
  const json = await res.json();
  return json.restaurants ?? [];
}

/** 목록에 고유 id 부여 */
function withIds(list) {
  return list.map((item, index) => ({
    ...item,
    id:
      item.id ||
      `${item["업소명"]}-${item["소재지(도로명)"]}`.replace(/\s+/g, ""),
    연번: index + 1,
  }));
}

/** 양주 API 데이터로 동일 업소 갱신 */
function mergeYangjuApi(baseList, yangjuApiList) {
  if (!yangjuApiList.length) return baseList;

  const yangjuKeys = new Set(
    yangjuApiList.map((item) => `${item["업소명"]}|${item["소재지(도로명)"]}`)
  );
  const others = baseList.filter(
    (item) =>
      item["지역"] !== "양주시" &&
      !yangjuKeys.has(`${item["업소명"]}|${item["소재지(도로명)"]}`)
  );
  return [...others, ...yangjuApiList];
}

/** 4개 시 모범음식점 전체 로딩 */
export async function fetchAllRestaurants() {
  let data = await fetchLocalJson();

  try {
    const yangjuApi = await fetchYangjuFromApi();
    data = mergeYangjuApi(data, yangjuApi);
  } catch {
    // API 실패 시 CSV/JSON 데이터만 사용
  }

  const restaurants = withIds(data);
  const baseDate = restaurants[0]?.["데이터기준일자"] ?? "";

  if (restaurants.length === 0) {
    throw new Error("식당 데이터를 불러오지 못했습니다. npm run build:data 를 실행해 주세요.");
  }

  return { restaurants, totalCount: restaurants.length, baseDate };
}
