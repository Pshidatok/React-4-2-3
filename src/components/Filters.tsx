import { Select } from "@mantine/core";
import { CITIES } from "../constants";
import { SkillsFilter } from "./SkillsFilter";
import { useFilters } from "../hooks/useFilters";

export function Filters() {
  const { filters, setFilters } = useFilters();

  return (
    <div className="filters">
      <div className="filter-section">
        <SkillsFilter />
      </div>

      <div className="filter-section city-select">
        <Select
          label="Город"
          data={CITIES}
          value={filters.city}
          allowDeselect={false}
          onChange={value => {
            if (value) setFilters({ city: value });
          }}
        />
      </div>
    </div>
  );
}
