import Container from "react-bootstrap/Container";
import CountryCardList from "../components/CountryCardList";
import { getCountries, getCountriesByRegion } from "../api/endpoints";
import { Button } from "react-bootstrap";
import "./Home.css";
import { useState } from "react";

export default function Home() {
  const [region, setRegion] = useState("");
  const [numberOfCountries, setNumberOfCountries] = useState(25);

  let countries = getCountriesByRegion(region, numberOfCountries);

  return (
    <main className="Main">
      <Container>
        <section className="hero d-flex justify-content-between align-items-end">
          <div className="d-flex flex-column align-items-start mt-5">
            <p className="text-warning mb-0">ATLAS EDITIE INTERACTIVA</p>
            <h1 className="text-primary">Fiecare tare are o poveste.</h1>
          </div>

          <div className="">
            <div className="text-primary fs-3">
              {countries?.data?.meta?.total ?? 0}
            </div>
            <p className="mb-0 text-muted">Tari si teritorii</p>
          </div>
        </section>
        <section className="regions d-flex flex-wrap justify-content-start gap-2 my-5">
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("");
              setNumberOfCountries(25);
            }}
          >
            Toate
          </Button>
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("Europe");
              setNumberOfCountries(25);
            }}
          >
            Europa
          </Button>
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("Asia");
              setNumberOfCountries(25);
            }}
          >
            Asia
          </Button>
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("Africa");
              setNumberOfCountries(25);
            }}
          >
            Africa
          </Button>
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("America");
              setNumberOfCountries(25);
            }}
          >
            America
          </Button>
          <Button
            className="btn-region"
            onClick={() => {
              setRegion("Oceania");
              setNumberOfCountries(25);
            }}
          >
            Oceania
          </Button>
        </section>
        {countries && <CountryCardList countries={countries.data.objects} />}
        {numberOfCountries < 100 && (
          <Button
            className="d-flex justify-content-start btn-secondary rounded-3  px-4 py-2 mb-5 mt-1 fw-semibold shadow-sm"
            onClick={() => setNumberOfCountries(numberOfCountries + 25)}
          >
            Afiseaza mai multe
          </Button>
        )}
      </Container>
    </main>
  );
}
