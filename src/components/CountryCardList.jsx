import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import CountryCard from "./CountryCard";

export default function CountryCardList(props) {
  const { countries } = props;

  return (
    <Container>
      <Row>
        {countries
          .filter((country) => country.codes?.alpha_3)
          .map((country, index) => {
            return (
              <Col xs={12} md={6} lg={4} className="mb-4" key={index + 1}>
                <CountryCard
                  country={country}
                  code={country.codes.alpha_3}
                  imgSrc={country.flag.url_png}
                  name={country.names.common}
                  capital={country.capitals[0]?.name}
                  population={country.population}
                  region={country.region}
                />
              </Col>
            );
          })}
      </Row>
    </Container>
  );
}
