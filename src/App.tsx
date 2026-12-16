
import "./App.css";

import { Navigate, Route, Routes } from "react-router";
import { Header } from "./components/Header";
import { VacanciesPage } from "./pages/VacanciesPage";
import { VacancyPage } from "./pages/VacancyPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Header />

      <main className="page-container">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/vacancies/moscow" replace />}
          />

          <Route
            path="/vacancies"
            element={<Navigate to="/vacancies/moscow" replace />}
          />

          <Route
            path="/vacancies/moscow"
            element={<VacanciesPage />}
          />

          <Route
            path="/vacancies/petersburg"
            element={<VacanciesPage />}
          />

          <Route
            path="/vacancies/:id"
            element={<VacancyPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Routes>
      </main>
    </>
  );
}
