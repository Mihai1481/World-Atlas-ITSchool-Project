import Container from "react-bootstrap/Container";
import CountryCardList from "../components/CountryCardList";
import { getCountriesByRegion } from "../api/endpoints";
import { Button } from "react-bootstrap";
import "./Home.css";
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { Link, useParams } from "react-router-dom";

export default function Home() {
  const { name } = useParams();
  const region = name ?? "";

  useEffect(() => {
    setNumberOfCountries(25);
  }, [name]);

  const [numberOfCountries, setNumberOfCountries] = useState(25);

  let countries = getCountriesByRegion(region, numberOfCountries);

  return (
    <Layout>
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
              <p className="mb-0 text-body-secondary">Tari si teritorii</p>
            </div>
          </section>
          <section
            id="allRegions"
            className="regions d-flex flex-wrap justify-content-start gap-2 my-5"
          >
            <Link to="/" className="btn btn-primary btn-region">
              Toate
            </Link>
            <Link to="/region/Europe" className="btn btn-primary btn-region">
              Europa
            </Link>
            <Link to="/region/Asia" className="btn btn-primary btn-region">
              Asia
            </Link>
            <Link to="/region/Africa" className="btn btn-primary btn-region">
              Africa
            </Link>
            <Link to="/region/Americas" className="btn btn-primary btn-region">
              America
            </Link>
            <Link to="/region/Oceania" className="btn btn-primary btn-region">
              Oceania
            </Link>
          </section>
          {countries && <CountryCardList countries={countries.data.objects} />}
          {numberOfCountries < 100 && (
            <Button
              className="d-flex justify-content-start btn-secondary rounded-3  px-4 py-2 my-4 ms-3 fw-semibold shadow-sm"
              onClick={() => setNumberOfCountries(numberOfCountries + 25)}
            >
              Afiseaza mai multe
            </Button>
          )}
        </Container>
      </main>
    </Layout>
  );
}
