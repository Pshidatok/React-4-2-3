import "./App.css";

import { Navigate, Route, Routes } from "react-router";
import { Header } from "./components/Header";
import { VacanciesPage } from "./pages/VacanciesPage";
import { VacancyPage } from "./pages/VacancyPage";

export default function App() {
  return (
    <>
      <Header />

      <main className="page-container">
        <Routes>
          <Route path="/vacancies" element={<VacanciesPage />} />
          <Route path="/vacancies/:id" element={<VacancyPage />} />
          <Route path="*" element={<Navigate to="/vacancies" replace />} />
        </Routes>
      </main>
    </>
  );
}
