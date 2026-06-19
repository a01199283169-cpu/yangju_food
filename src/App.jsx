import { useEffect, useMemo, useState } from "react";
import { fetchAllRestaurants } from "./api/restaurants";
import RestaurantCard from "./components/RestaurantCard";
import SearchBar from "./components/SearchBar";
import { filterRestaurants } from "./utils/filterRestaurants";

// 한 번에 보여줄 개수 (3열 × 4행 = 12개)
const PAGE_SIZE = 12;

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchInput, setSearchInput] = useState(""); // 입력 중인 검색어
  const [searchQuery, setSearchQuery] = useState(""); // [검색하기] 클릭 후 적용된 검색어
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [baseDate, setBaseDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 마운트 시 전체 식당 데이터 로딩
  useEffect(() => {
    fetchAllRestaurants()
      .then(({ restaurants: data, baseDate: date }) => {
        setRestaurants(data);
        setBaseDate(date);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // 검색어에 따른 필터링된 목록
  const filteredRestaurants = useMemo(
    () => filterRestaurants(restaurants, searchQuery),
    [restaurants, searchQuery]
  );

  // 화면에 표시할 목록 (필터 결과 중 visibleCount만큼)
  const visibleRestaurants = filteredRestaurants.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRestaurants.length;
  const isSearching = searchQuery.trim().length > 0;

  /** [검색하기] 클릭 시 검색 실행 및 표시 개수 초기화 */
  function handleSearch() {
    setSearchQuery(searchInput.trim());
    setVisibleCount(PAGE_SIZE);
  }

  /** [더 보기] 클릭 시 12개씩 추가 표시 */
  function handleLoadMore() {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <span className="badge">공공데이터포털 · React</span>
          <h1>경기 북부 모범음식점</h1>
          <p className="subtitle">포천 · 양주 · 동두천 · 위생·안전 우수 음식점</p>
          <p className="author">만든이. snowwon5</p>
        </div>
      </header>

      <main className="container">
        {loading && (
          <div className="status status--loading">
            <div className="spinner" />
            <p>모범음식점 전체 목록을 불러오는 중입니다...</p>
          </div>
        )}

        {error && (
          <div className="status status--error">
            <p>데이터를 불러오지 못했습니다.</p>
            <small>{error}</small>
          </div>
        )}

        {!loading && !error && restaurants.length > 0 && (
          <>
            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              onSearch={handleSearch}
            />

            {isSearching && filteredRestaurants.length === 0 ? (
              <div className="status status--empty">
                <p>
                  &quot;{searchQuery}&quot;에 해당하는 식당을 찾지 못했습니다.
                </p>
                <small>식당 이름, 주소, 지역명으로 다시 검색해 주세요.</small>
              </div>
            ) : (
              <>
                {isSearching && (
                  <p className="search-result-info">
                    &quot;{searchQuery}&quot; 검색 결과{" "}
                    <strong>{filteredRestaurants.length}</strong>곳
                  </p>
                )}

                <section className="card-list">
                  {visibleRestaurants.map((item) => (
                    <RestaurantCard
                      key={item.id ?? item["연번"]}
                      restaurant={item}
                    />
                  ))}
                </section>

                {hasMore && (
                  <div className="load-more-wrap">
                    <button
                      type="button"
                      className="load-more-btn"
                      onClick={handleLoadMore}
                    >
                      더 보기
                      <span className="load-more-count">
                        ({visibleCount} / {filteredRestaurants.length})
                      </span>
                    </button>
                  </div>
                )}

                <footer className="summary">
                  {isSearching ? (
                    <>
                      검색 결과 <strong>{filteredRestaurants.length}</strong>곳 중{" "}
                      <strong>{visibleRestaurants.length}</strong>곳 표시
                    </>
                  ) : (
                    <>
                      총 <strong>{restaurants.length}</strong>곳 중{" "}
                      <strong>{visibleRestaurants.length}</strong>곳 표시
                    </>
                  )}
                  {baseDate && (
                    <>
                      {" "}
                      · 데이터 기준일: <strong>{baseDate}</strong>
                    </>
                  )}
                  · 출처: 공공데이터포털(포천·양주·동두천)
                </footer>
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
