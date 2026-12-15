import { useContext } from "react";
import Container from "react-bootstrap/Container";
import Layout from "../components/Layout";
import CountryCardList from "../components/CountryCardList";
import { FavoritesContext } from "../store/context";
import "./Home.css";

export default function Favorites() {
  const { favoritesState } = useContext(FavoritesContext);
  const countries = favoritesState.countries;

  return (
    <Layout>
      <main className="Main">
        <Container>
          <section className="hero d-flex justify-content-between align-items-end">
            <div className="d-flex flex-column align-items-start mt-5">
              <p className="text-warning mb-0">YOUR COLLECTION</p>
              <h1 className="text-primary">Your favorite countries.</h1>
            </div>

            <div>
              <div className="text-primary fs-3">{countries.length}</div>
              <p className="mb-0 text-body-secondary">Saved countries</p>
            </div>
          </section>

          <div className="my-5">
            {countries.length > 0 ? (
              <CountryCardList countries={countries} />
            ) : (
              <p className="text-body-secondary">
                You haven't added any countries to favorites yet.
              </p>
            )}
          </div>
        </Container>
      </main>
    </Layout>
  );
}
