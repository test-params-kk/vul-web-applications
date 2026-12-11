export function renderSearchBanner(queryParam) {
  const banner = document.getElementById("search-banner");
  if (!banner) return;
  const params = new URLSearchParams(window.location.search);
  const query = queryParam ?? params.get("q") ?? "";
  banner.innerHTML = `<p>Showing results for: ${query}</p>`;
}

export function clearSearchBanner() {
  const banner = document.getElementById("search-banner");
  if (banner) banner.innerHTML = "";
}

export function getSearchQuery() {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}
