import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import "./MobileMenu.css";
import { Link } from "react-router-dom";

export default function MobileMenu({ onClose }) {
  return (
    <div className="Mobile-menu">
      <Container className="">
        <ul className="mobile-menu-list mb-5 ">
          Regions
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              All
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/region/Europe"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              Europe
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/region/Asia"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              Asia
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/region/Africa"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              Africa
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/region/Americas"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              Americas
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            <Link
              to="/region/Oceania"
              onClick={onClose}
              className="d-flex justify-content-between align-items-center w-100 text-reset text-decoration-none"
            >
              Oceania
              <span className="material-symbols-outlined ">
                arrow_forward_ios
              </span>
            </Link>
          </li>
        </ul>

        <Link to="/favorites" onClick={onClose}>
          <Button
            variant=""
            className="text-light favorite-btn d-block w-100 border-top border-light rounded-4 border-opacity-25 mx-auto my-3 p-2"
          >
            Favorites
          </Button>
        </Link>
      </Container>
    </div>
  );
}
