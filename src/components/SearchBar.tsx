import { Button, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useState, type SubmitEvent } from "react";
import { useFilters } from "../hooks/useFilters";

export function SearchBar() {
  const { filters, setFilters } = useFilters();

  const [value, setValue] = useState(filters.search);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFilters({ search: value.trim() });
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-group">
        <TextInput
          className="search-input"
          placeholder="Поиск по названию или компании..."
          leftSection={<IconSearch size={18} />}
          value={value}
          onChange={event => setValue(event.currentTarget.value)}
        />

        <Button className="search-button" type="submit">
          Найти
        </Button>
      </div>
    </form>
  );
}
