
import "./App.css";
import { Navigate, Route, Routes } from "react-router";

import { Layout } from "./components/Layout";
import { VacanciesPage } from "./pages/VacanciesPage";
import { VacancyPage } from "./pages/VacancyPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<Navigate to="/vacancies" replace />}
        />

        <Route path="/vacancies" element={<VacanciesPage />} />
        <Route path="/vacancies/moscow" element={<VacanciesPage />} />
        <Route path="/vacancies/petersburg" element={<VacanciesPage />} />
        <Route path="/vacancies/:id" element={<VacancyPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
