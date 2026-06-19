/**
 * 업태명에 따른 뱃지 색상 클래스 반환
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
 * 음식점 카드 컴포넌트
 */
export default function RestaurantCard({ restaurant }) {
  const typeClass = getTypeClass(restaurant["업태명"]);

  return (
    <article className="card">
      <div className="card__header">
        <span className="card__rank">{restaurant["연번"]}</span>
        <span className={`card__type ${typeClass}`}>{restaurant["업태명"]}</span>
      </div>

      {restaurant["지역"] && (
        <span className="card__region">{restaurant["지역"]}</span>
      )}

      <h2 className="card__name">{restaurant["업소명"]}</h2>

      <p className="card__food">
        <span className="label">주요 메뉴</span>
        {restaurant["주음식"]}
      </p>

      <ul className="card__info">
        <li>
          <span className="icon">📍</span>
          <span>{restaurant["소재지(도로명)"]}</span>
        </li>
        <li>
          <span className="icon">📞</span>
          <a href={`tel:${restaurant["전화번호"]}`} className="phone-link">
            {restaurant["전화번호"]}
          </a>
        </li>
        <li>
          <span className="icon">🏘️</span>
          <span>
            {restaurant["행정동"]} · {restaurant["관리기관명"]}
          </span>
        </li>
      </ul>
    </article>
  );
}
