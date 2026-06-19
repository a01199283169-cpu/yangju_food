/**
 * 식당 이름·주소 검색 입력창
 * [검색하기] 버튼 또는 Enter 키로 검색 실행
 */
export default function SearchBar({ value, onChange, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="search-bar__label">
        식당 이름·주소·지역(포천/양주/동두천) 검색
      </label>
      <div className="search-bar__row">
        <input
          id="search-input"
          type="search"
          className="search-bar__input"
          placeholder="예: 순대국, 양주, 포천, 부흥로..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="submit" className="search-bar__btn">
          검색하기
        </button>
      </div>
    </form>
  );
}
