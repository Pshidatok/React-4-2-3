
import { Tabs } from "@mantine/core";
import { useLocation, useNavigate } from "react-router";

export function CityTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = location.pathname.endsWith("/petersburg")
    ? "petersburg"
    : "moscow";

  const handleChange = (value: string | null) => {
    if (!value) return;

    navigate({
      pathname: `/vacancies/${value}`,
      search: location.search,
    });
  };

  return (
    <Tabs
      value={activeTab}
      onChange={handleChange}
      color="blue"
      variant="default"
      className="city-tabs"
    >
      <Tabs.List>
        <Tabs.Tab value="moscow">
          Москва
        </Tabs.Tab>

        <Tabs.Tab value="petersburg">
          Санкт-Петербург
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
}
