import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

export default function CountryCard(props) {
  const { imgSrc, name, capital, population, region, code } = props;

  return (
    <Card className="h-100">
      <Link to={`/country/${code}`}>
        <Card.Img
          variant="top"
          src={imgSrc}
          alt={`Steagul ${name}`}
          style={{ height: "180px", objectFit: "cover" }}
        />

        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Text>Capitala este: {capital}</Card.Text>
          <Card.Text>Populatie: {population}</Card.Text>
          <Card.Text>Continentul este: {region}</Card.Text>
        </Card.Body>
      </Link>
    </Card>
  );
}
