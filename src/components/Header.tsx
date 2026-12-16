
import { Link, useMatch } from "react-router";

export function Header() {
  const vacanciesMatch =
    useMatch("/vacancies") || useMatch("/vacancies/*");

  const aboutMatch = useMatch("/about");

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/vacancies" className="logo">
          <span className="logo-icon">hh</span>
          <span>.FrontEnd</span>
        </Link>

        <nav className="header-nav">
          <Link
            to="/vacancies"
            className={`nav-link ${vacanciesMatch ? "active" : ""}`}
          >
            Вакансии FE
          </Link>

          <Link
            to="/about"
            className={`nav-link ${aboutMatch ? "active" : ""}`}
          >
            Обо мне
          </Link>
        </nav>
      </div>
    </header>
  );
}
