import Header from "./Header";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import "./MobileMenu.css";

export default function MobileMenu() {
  return (
    <div className="Mobile-menu min-vh-100 w-100">
      <Container className="">
        <ul className="mobile-menu-list mb-5 ">
          Regiuni
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            Europa
            <span class="material-symbols-outlined ">arrow_forward_ios</span>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            Asia
            <span class="material-symbols-outlined ">arrow_forward_ios</span>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            Africa
            <span class="material-symbols-outlined ">arrow_forward_ios</span>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            America
            <span class="material-symbols-outlined ">arrow_forward_ios</span>
          </li>
          <li className="list-item text-light border-bottom border-light border-opacity-25 py-3">
            Oceania
            <span class="material-symbols-outlined ">arrow_forward_ios</span>
          </li>
        </ul>

        <Button
          variant=""
          className="text-light favorite-btn d-block w-100 border-top border-light rounded-4 border-opacity-25 mx-auto my-3 p-2"
        >
          Favorite
        </Button>
      </Container>
    </div>
  );
}
