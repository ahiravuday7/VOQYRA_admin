import { useSearchParams } from "react-router-dom";

function parsePositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function useAdminTableState({
  defaultLimit = 20,
  defaultSortBy = "createdAt",
  defaultSortDirection = "desc",
  filterKeys = [],
} = {}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parsePositiveInteger(searchParams.get("page"), 1);

  const limit = parsePositiveInteger(searchParams.get("limit"), defaultLimit);

  const search = searchParams.get("search") ?? "";

  const sortBy = searchParams.get("sortBy") ?? defaultSortBy;

  const sortDirection =
    searchParams.get("sortDirection") === "asc"
      ? "asc"
      : searchParams.get("sortDirection") === "desc"
        ? "desc"
        : defaultSortDirection;

  const filters = Object.fromEntries(filterKeys.map((key) => [key, searchParams.get(key) ?? ""]));

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });

    setSearchParams(next);
  };

  const setPage = (nextPage) => {
    updateParams({
      page: nextPage <= 1 ? null : nextPage,
    });
  };

  const setLimit = (nextLimit) => {
    updateParams({
      limit: nextLimit === defaultLimit ? null : nextLimit,
      page: null,
    });
  };

  const setSearch = (value) => {
    updateParams({
      search: value.trim() || null,
      page: null,
    });
  };

  const setFilter = (key, value) => {
    if (!filterKeys.includes(key)) {
      throw new Error(`Unknown admin table filter: ${key}`);
    }

    updateParams({
      [key]: value || null,
      page: null,
    });
  };

  const setSort = (key) => {
    const nextDirection = sortBy === key ? (sortDirection === "asc" ? "desc" : "asc") : "asc";

    updateParams({
      sortBy: key === defaultSortBy && nextDirection === defaultSortDirection ? null : key,

      sortDirection:
        key === defaultSortBy && nextDirection === defaultSortDirection ? null : nextDirection,

      page: null,
    });
  };

  const reset = () => {
    const next = new URLSearchParams(searchParams);

    ["page", "limit", "search", "sortBy", "sortDirection", ...filterKeys].forEach((key) =>
      next.delete(key),
    );

    setSearchParams(next);
  };

  const hasActiveFilters = Boolean(search) || filterKeys.some((key) => Boolean(filters[key]));

  const queryParams = {
    page,
    limit,
    sortBy,
    sortDirection,

    ...(search
      ? {
          search,
        }
      : {}),

    ...Object.fromEntries(Object.entries(filters).filter(([, value]) => Boolean(value))),
  };

  return {
    page,
    limit,
    search,
    sortBy,
    sortDirection,
    filters,
    queryParams,
    hasActiveFilters,
    setPage,
    setLimit,
    setSearch,
    setFilter,
    setSort,
    reset,
  };
}

export { useAdminTableState };
