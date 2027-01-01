import { NavLink } from "react-router";
import { useState, useEffect} from "react"

import "./Nav.css";

function Navbar({pages}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  }
  
  return (
    <>
    {pages &&
    <nav className={`navbar`}>
      <h1 className="logo">
        <NavLink to="/"> {/* link logo to homepage */}
          <div className="logo-text">W.H.</div>
        </NavLink>
      </h1>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {pages.map((page, index) => {
          return (
            <li key={index}>
              <NavLink to={page.path} onClick={() => {setMenuOpen(!menuOpen); scrollToTop();}}>{page.title}</NavLink>
            </li>
          )
        })}

      </ul>
    </nav>
    }
    </>
  );
}

export default Navbar;