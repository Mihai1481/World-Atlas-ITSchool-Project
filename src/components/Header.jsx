import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "./Header.css";
import { Dropdown } from "react-bootstrap";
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
            {/* rapuit in link ca totul va duce catre pagina de home */}
            <span class="material-symbols-outlined logo-img">language</span>
            <div className="logo-text">
              <h3 className="mb-0">Atlas de tari</h3>
              <p className="mb-0">Lumea, pe intelesul tutoror</p>
            </div>
          </div>

          <SearchBar></SearchBar>

          <div className="header-links d-flex justify-content-center align-items-center gap-4">
            <Dropdown>
              <Dropdown.Toggle
                variant="outline-light"
                className="rounded-4 px-3 py-2 border-opacity-50"
              >
                Regiuni
              </Dropdown.Toggle>

              <Dropdown.Menu
                variant="dark"
                className="rounded-4 shadow p-2 mt-2"
              >
                <Dropdown.Item className="rounded-3" href="#/action-1">
                  Europa
                </Dropdown.Item>
                <Dropdown.Item className="rounded-3" href="#/action-2">
                  America
                </Dropdown.Item>
                <Dropdown.Item className="rounded-3" href="#/action-3">
                  Asia
                </Dropdown.Item>
                <Dropdown.Item className="rounded-3" href="#/action-4">
                  Africa
                </Dropdown.Item>
                <Dropdown.Item className="rounded-3" href="#/action-5">
                  Oceania
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <div className=".btn favorite-link d-flex align-items-center gap-2  border border-light border-opacity-25 p-2 rounded-4">
              <span class="material-symbols-outlined">favorite</span>
              <p className="mb-1">Favorite</p>
            </div>
          </div>
        </Container>
      </nav>
      <nav className="nav mb-view">
        <Container className="d-flex flex-column mb-3">
          <div className="logo d-flex justify-content-between align-items-center p-3 mt-3 mb-1">
            {/* rapuit in link ca totul va duce catre pagina de home */}

            <div className="logo-mb d-flex align-items-center gap-2">
              <span class="material-symbols-outlined logo-img">language</span>

              <h3 className="mb-0">Atlas de tari</h3>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span class="material-symbols-outlined">favorite</span>
              <Button
                onClick={() => {
                  setMenuOpen(!menuOpen);
                }}
              >
                <span class="material-symbols-outlined">menu</span>
              </Button>
            </div>
          </div>
          <input></input>
          <SearchBar></SearchBar>
        </Container>
      </nav>

      {menuOpen && (
        <MobileMenu
          onClose={() => {
            setMenuOpen(false);
          }}
        ></MobileMenu>
      )}
    </header>
  );
}
