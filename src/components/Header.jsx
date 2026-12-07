import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="Header">
      <Container className="d-flex">
        <Link>
          <img />
          <p>My app</p>
        </Link>
      </Container>
    </header>
  );
}
