
import { useSearchParams, useLocation, type NavigateOptions } from "react-router";
import { DEFAULT_SKILLS } from "../constants";
import type { Filters } from "../types";

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();

  const city = pathname.endsWith("/petersburg")
    ? "Санкт-Петербург"
    : "Москва";

  const filters: Filters = {
    search: searchParams.get("search") ?? "",
    city,
    skills: searchParams.has("skills")
      ? searchParams.getAll("skills").filter(Boolean)
      : DEFAULT_SKILLS,
    page: Number(searchParams.get("page")) || 1,
  };

  const setFilters = (
    changes: Partial<Omit<Filters, "city">>,
    options?: NavigateOptions
  ) => {
    const { search, skills, page } = {
      ...filters,
      page: 1,
      ...changes,
    };

    const params = new URLSearchParams();

    if (search) params.set("search", search);

    if (skills.length === 0) {
      params.set("skills", "");
    }

    skills.forEach(skill => params.append("skills", skill));

    if (page > 1) {
      params.set("page", String(page));
    }

    setSearchParams(params, options);
  };

  return { filters, setFilters };
}
