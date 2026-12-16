
import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { CityTabs } from "../components/CityTabs";
import { Filters } from "../components/Filters";
import { JobList } from "../components/JobList";
import { SearchBar } from "../components/SearchBar";
import { useFilters } from "../hooks/useFilters";

export function VacanciesPage() {
  const [searchParams] = useSearchParams();
  const { filters, setFilters } = useFilters();

  const hasSkills = searchParams.has("skills");

  useEffect(() => {
    if (!hasSkills) {
      setFilters(
        { page: filters.page },
        { replace: true }
      );
    }
  }, [hasSkills]);

  return (
    <>
      <section className="top-row">
        <div className="title-wrapper">
          <h1 className="title-main">
            Список вакансий
          </h1>

          <p className="title-sub">
            по профессии Frontend-разработчик
          </p>
        </div>

        <SearchBar key={filters.search} />
      </section>

      <section className="main-row">
        <aside className="left-column">
          <Filters />
        </aside>

        <div className="right-column">
          <CityTabs />

          <JobList />
        </div>
      </section>
    </>
  );
}
