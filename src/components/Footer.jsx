import { Container } from "react-bootstrap";
import "./Footer.css";
import { Link } from "react-router-dom";
import getFormattedData from "../utils/date";

export default function Footer() {
  return (
    <footer className="Footer">
      <Container className="d-flex flex-column">
        <div className="footer-bar d-flex justify-content-between mt-4">
          <div className="flex-grow-1 mt-3">
            <h3>Country Atlas</h3>

            <p>
              Explore the countries of the world: flags, capitals,
              <br /> population, all in one place.
            </p>
          </div>
          <div className="d-flex flex-grow-1 justify-content-between">
            <div className="page-navigation">
              <a className="footer-links">Navigation</a>
              <div className="d-flex flex-column gap-3">
                <Link to="/">Home</Link>
                <Link to="/favorites">Favorites</Link>
              </div>
            </div>

            <div className="regions">
              <a className="footer-links">Regions</a>
              <div className="d-flex flex-column gap-3">
                <Link to="/region/Europe">Europe</Link>
                <Link to="/region/Americas">Americas</Link>
                <Link to="/region/Asia">Asia</Link>
                <Link to="/region/Africa">Africa</Link>
                <Link to="/region/Oceania">Oceania</Link>
              </div>
            </div>

            <div className="project-links">
              <a className="footer-links">Project</a>
              <div className="d-flex flex-column gap-3">
                <a
                  target="_blank"
                  href="https://github.com/Mihai1481/World-Atlas-ITSchool-Project"
                >
                  Source Code
                </a>
                <a
                  target="_blank"
                  href="https://react.dev/learn/build-a-react-app-from-scratch"
                >
                  React+vite
                </a>
                <a target="_blank" href="https://restcountries.com/">
                  Data: REST Countries API
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center align-items-center border-top border-light border-opacity-25 pt-3 mt-3">
          <p>
            @{getFormattedData()} Country Atlas. Project created for educational
            purposes
          </p>
        </div>
      </Container>
    </footer>
  );
}
