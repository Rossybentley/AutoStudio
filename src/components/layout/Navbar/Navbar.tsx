import "./Navbar.css";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { navbarAnimation } from "../../../animations/navbar";
import { getGarage } from "../../../utils/garage";
import { getFavorites } from "../../../utils/favorites";
import SearchOverlay from "../../search/SearchOverlay/SearchOverlay";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [garageCount, setGarageCount] = useState(getGarage().length);
  const [favoritesCount, setFavoritesCount] = useState(getFavorites().length);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    const handleGarageUpdate = () => {
      setGarageCount(getGarage().length);
    };

    const handleFavoritesUpdate = () => {
      setFavoritesCount(getFavorites().length);
    };

    window.addEventListener("garageUpdated", handleGarageUpdate);
    window.addEventListener("favoritesUpdated", handleFavoritesUpdate);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("garageUpdated", handleGarageUpdate);
      window.removeEventListener("favoritesUpdated", handleFavoritesUpdate);
    };
  }, []);

  return (
    <>
      <motion.header
        variants={navbarAnimation}
        initial={false}
        animate="visible"
        className={`navbar ${scrolled ? "scrolled" : ""} ${navOpen ? "nav-open" : ""}`}
      >
        <div className="logo">
          <Link to="/">AutoStudio</Link>
        </div>

        <nav id="main-navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={() => setNavOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/collection"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={() => setNavOpen(false)}
          >
            Collection
          </NavLink>
          <NavLink
            to="/compare"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={() => setNavOpen(false)}
          >
            Compare
          </NavLink>
          <NavLink
            to="/garage"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={() => setNavOpen(false)}
          >
            Garage
            {garageCount > 0 && (
              <span className="garage-count">{garageCount}</span>
            )}
          </NavLink>

          {/* Mobile-only actions inside collapsed nav */}
          <div className="nav-mobile-actions">
            <button
              aria-label="Search"
              onClick={() => {
                setSearchOpen(true);
                setNavOpen(false);
              }}
            >
              <FaSearch />
              <span className="mobile-label">Search</span>
            </button>

            <Link
              to="/favorites"
              className="nav-favorite-btn"
              aria-label="Saved Cars"
              onClick={() => setNavOpen(false)}
            >
              <FaHeart />
              {favoritesCount > 0 && (
                <span className="garage-count">{favoritesCount}</span>
              )}
              <span className="mobile-label">Saved</span>
            </Link>

            <button aria-label="Profile" onClick={() => setNavOpen(false)}>
              <FaUserCircle />
              <span className="mobile-label">Profile</span>
            </button>
          </div>
        </nav>

        <div className="navbar-actions">
          <button aria-label="Search" onClick={() => setSearchOpen(true)}>
            <FaSearch />
          </button>
          <Link
            to="/favorites"
            className="nav-favorite-btn"
            aria-label="Saved Cars"
          >
            <FaHeart />
            {favoritesCount > 0 && (
              <span className="garage-count">{favoritesCount}</span>
            )}
          </Link>

          <button aria-label="Profile">
            <FaUserCircle />
          </button>
        </div>

        <button
          className="nav-toggle"
          aria-expanded={navOpen}
          aria-controls="main-navigation"
          onClick={() => setNavOpen((s) => !s)}
        >
          <span className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </motion.header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
export default Navbar;
