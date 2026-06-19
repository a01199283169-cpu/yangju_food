/**
 * 경기도_양주시_모범음식점현황 API 연동
 * 공공데이터포털 odcloud REST API
 */

// API 설정 (활용신청 승인된 인증키)
const API_CONFIG = {
  baseUrl: "https://api.odcloud.kr/api",
  endpoint: "/3079041/v1/uddi:3ffeae3e-a5ad-4b4f-848c-d157aacb8642_202003271013",
  serviceKey:
    "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a",
  perPage: 10,
};

// DOM 요소
const statusEl = document.getElementById("status");
const cardListEl = document.getElementById("card-list");
const summaryEl = document.getElementById("summary");

/**
 * API 요청 URL 생성
 */
function buildApiUrl() {
  const params = new URLSearchParams({
    serviceKey: API_CONFIG.serviceKey,
    page: "1",
    perPage: String(API_CONFIG.perPage),
  });
  return `${API_CONFIG.baseUrl}${API_CONFIG.endpoint}?${params}`;
}

/**
 * HTML 특수문자 이스케이프 (XSS 방지)
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "-";
  return div.innerHTML;
}

/**
 * 업태명에 따른 뱃지 색상 클래스
 */
function getTypeClass(typeName) {
  const map = {
    한식: "type--korean",
    중국식: "type--chinese",
    냉면집: "type--noodle",
    "식육(숯불구이)": "type--meat",
  };
  return map[typeName] || "type--default";
}

/**
 * 로딩 / 오류 상태 표시
 */
function showStatus(type, message) {
  statusEl.hidden = false;
  statusEl.className = `status status--${type}`;
  statusEl.innerHTML =
    type === "loading"
      ? `<div class="spinner"></div><p>${message}</p>`
      : `<p>${message}</p>`;
}

/**
 * 음식점 카드 HTML 생성
 */
function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const typeClass = getTypeClass(item["업태명"]);

  card.innerHTML = `
    <div class="card__header">
      <span class="card__rank">${item["연번"] ?? ""}</span>
      <span class="card__type ${typeClass}">${escapeHtml(item["업태명"])}</span>
    </div>
    <h2 class="card__name">${escapeHtml(item["업소명"])}</h2>
    <p class="card__food">
      <span class="label">주요 메뉴</span>
      ${escapeHtml(item["주음식"])}
    </p>
    <ul class="card__info">
      <li>
        <span class="icon">📍</span>
        <span>${escapeHtml(item["소재지(도로명)"])}</span>
      </li>
      <li>
        <span class="icon">📞</span>
        <a href="tel:${escapeHtml(item["전화번호"])}" class="phone-link">
          ${escapeHtml(item["전화번호"])}
        </a>
      </li>
      <li>
        <span class="icon">🏘️</span>
        <span>${escapeHtml(item["행정동"])} · ${escapeHtml(item["관리기관명"])}</span>
      </li>
    </ul>
  `;
  return card;
}

/**
 * API 응답 데이터를 화면에 렌더링
 */
function renderData(response) {
  const items = response.data || [];

  if (items.length === 0) {
    showStatus("error", "조회된 모범음식점 데이터가 없습니다.");
    return;
  }

  statusEl.hidden = true;
  cardListEl.hidden = false;
  cardListEl.innerHTML = "";

  items.forEach((item) => {
    cardListEl.appendChild(createCard(item));
  });

  // 하단 요약 (기준일자 포함)
  const baseDate = items[0]?.["데이터기준일자"] ?? "";
  summaryEl.hidden = false;
  summaryEl.innerHTML = `
    총 <strong>${response.totalCount ?? items.length}</strong>곳 중
    <strong>${items.length}</strong>곳 표시
    · 데이터 기준일: <strong>${baseDate}</strong>
    · 출처: 경기도 양주시 모범음식점현황
  `;
}

/**
 * API 호출 및 화면 갱신
 */
async function loadRestaurantData() {
  showStatus("loading", "양주시 모범음식점 10곳을 불러오는 중입니다...");

  try {
    const res = await fetch(buildApiUrl());

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: API 호출 실패`);
    }

    const json = await res.json();

    // API 오류 응답 처리 (code 필드가 있으면 실패)
    if (json.code && json.code < 0) {
      throw new Error(json.msg || "인증키 또는 API 호출 오류");
    }

    renderData(json);
  } catch (err) {
    console.error(err);
    showStatus(
      "error",
      `데이터를 불러오지 못했습니다.<br><small>${escapeHtml(err.message)}</small>`
    );
  }
}

// 페이지 로드 시 실행
document.addEventListener("DOMContentLoaded", loadRestaurantData);
