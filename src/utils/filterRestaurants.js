/**
 * 업소명·주소·지역명(포천/양주/동두천/의정부)으로 식당 목록 필터링
 */
export function filterRestaurants(restaurants, query) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return restaurants;

  return restaurants.filter((item) => {
    const name = (item["업소명"] || "").toLowerCase();
    const address = (item["소재지(도로명)"] || "").toLowerCase();
    const region = (item["지역"] || "").toLowerCase();
    return (
      name.includes(keyword) ||
      address.includes(keyword) ||
      region.includes(keyword)
    );
  });
}
