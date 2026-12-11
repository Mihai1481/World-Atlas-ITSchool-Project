import { Container } from "react-bootstrap";
import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="Footer">
      <Container className="d-flex flex-column">
        <div className="footer-bar d-flex justify-content-between mt-4">
          <div className="flex-grow-1 mt-3">
            <h3>Atlas de tari</h3>

            <p>
              Exploreaza tarile lumii: steaguri,capitale,
              <br /> populatie si tari vecine, intr-un singur loc.
            </p>
          </div>
          <div className="d-flex flex-grow-1 justify-content-between">
            <div className="page-navigation">
              <a className="footer-links">Navigare</a>
              <div>
                <Link to="/">Acasa</Link>
                <Link to="/favorites">Favorite</Link>
                <a href="#allRegions">Regiuni</a>
              </div>
            </div>

            <div className="regions">
              <a className="footer-links">Regiuni</a>
              <div>
                <p>Europa</p>
                <p>America</p>
                <p>Asia</p>
                <p>Africa</p>
                <p>Oceania</p>
              </div>
            </div>

            <div className="project-links">
              <a className="footer-links">Proiect</a>
              <div>
                <p>Cod Sursa</p>
                <p>React+vite</p>
                <p>Date:Rest Countriers Api</p>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center align-items-center border-top border-light border-opacity-25 pt-3">
          <p>@2026 Atlas de Tari. Proiect realizat in scop educational</p>
        </div>
      </Container>
    </footer>
  );
}
