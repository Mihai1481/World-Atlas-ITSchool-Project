import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "./Header.css";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="Header">
      <nav className="nav lg-view w-100">
        <Container className="d-flex justify-content-between align-items-center pt-2 mt-3 mb-3">
          <div className="logo d-flex align-items-center gap-3">
            <Link to="/" className="logo d-flex align-items-center gap-3">
              <span className="material-symbols-outlined logo-img">
                language
              </span>
              <div className="logo-text me-4">
                <h3 className="mb-0">Country Atlas</h3>
                <p className="mb-0">The world, made simple for everyone</p>
              </div>
            </Link>
            <SearchBar></SearchBar>
          </div>

          <div className="header-links d-flex justify-content-center align-items-center gap-4">
            <Link to="/favorites">
              <div className="btn favorite-link d-inline-flex align-items-center gap-2 text-light border border-light border-opacity-25 rounded-3 px-3 py-3">
                <span className="material-symbols-outlined">favorite</span>
                <p className="mb-0">Favorites</p>
              </div>
            </Link>
          </div>
        </Container>
      </nav>
      <nav className="nav mb-view">
        <Container className="d-flex flex-column mb-3">
          <div className="logo d-flex justify-content-between align-items-center p-3 mt-3 mb-1">
            <Link to="/">
              <div className="logo-mb d-flex align-items-center gap-2">
                <span className="material-symbols-outlined logo-img">
                  language
                </span>

                <h3 className="mb-0">Country Atlas</h3>
              </div>
            </Link>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant=""
                className="menu-btn"
                aria-label="Menu"
                onClick={() => {
                  setMenuOpen(!menuOpen);
                }}
              >
                <span className="material-symbols-outlined">menu</span>
              </Button>
            </div>
          </div>
          <SearchBar></SearchBar>
        </Container>
      </nav>

      {menuOpen && (
        <MobileMenu
          onClose={() => {
            setMenuOpen(false);
            window.scrollTo(0, 0);
          }}
        ></MobileMenu>
      )}
    </header>
  );
}
