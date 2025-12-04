import "./App.css";
import { NavLink, Routes, Route } from "react-router-dom";
import HomePage from "./home/HomePage";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <>
      <header className="sticky">
        <span className="logo">
          <img
            src="/assets/logo-3.svg"
            alt="logo"
            width="49"
            height="99"
          />
        </span>

        <NavLink to="/" className="button rounded">
          <span className="icon-home"></span>
          Home
        </NavLink>

        <NavLink to="/projects" className="button rounded">
          Projects
        </NavLink>
      </header>

      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
