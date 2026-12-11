import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import CountryCard from "./CountryCard";

export default function NewsCardList(props) {
  const { countries } = props;
  //newsList va fi pasat ca props catre paginile care vor folosi newscard precum Home!
  return (
    <Container>
      <Row>
        {countries.map((country, index) => {
          return (
            <Col xs={12} md={6} lg={4} className="mb-4" key={index + 1}>
              <CountryCard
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
