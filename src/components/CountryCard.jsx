import Card from "react-bootstrap/Card";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function CountryCard(props) {
  const { imgSrc, name, capital, population, region } = props;
  const [color] = useState(`hsl(${Math.floor(Math.random() * 360)}, 60%, 55%)`);

  return (
    <Card className="h-100">
      <Link to={`/country/${name}`}>
        {imgSrc ? (
          <Card.Img
            variant="top"
            src={imgSrc}
            alt={`Steagul ${name}`}
            style={{ height: "180px", objectFit: "cover" }}
          />
        ) : (
          <div style={{ height: "180px", backgroundColor: color }} />
        )}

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
