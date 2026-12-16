import { useSearchParams, type NavigateOptions } from "react-router";
import { ALL_CITIES, DEFAULT_SKILLS } from "../constants";
import type { Filters } from "../types";

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: Filters = {
    search: searchParams.get("search") ?? "",
    city: searchParams.get("city") ?? ALL_CITIES,
    skills: searchParams.has("skills")
      ? searchParams.getAll("skills").filter(Boolean)
      : DEFAULT_SKILLS,
    page: Number(searchParams.get("page")) || 1,
  };

  const setFilters = (changes: Partial<Filters>, options?: NavigateOptions) => {
    const { search, city, skills, page } = {
      ...filters,
      page: 1,
      ...changes,
    };
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (city !== ALL_CITIES) params.set("city", city);
    if (skills.length === 0) params.set("skills", "");
    skills.forEach(skill => params.append("skills", skill));
    if (page > 1) params.set("page", String(page));

    setSearchParams(params, options);
  };

  return { filters, setFilters };
}
