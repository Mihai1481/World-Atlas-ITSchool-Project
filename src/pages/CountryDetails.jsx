import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Layout from "../components/Layout";
import { getCountry } from "../api/endpoints";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import "./CountryDetails.css";
import { useContext } from "react";
import { addToFavorites, removeFromFavorites } from "../store/actions";
import { FavoritesContext } from "../store/context";

export default function CountryDetails() {
  const { countryId } = useParams();

  const { favoritesState, favoritesDispatch } = useContext(FavoritesContext);

  const isFavorite = favoritesState.countries.find((favorite) => {
    return favorite.id === countryId;
  });

  const result = getCountry(countryId);

  const country = result?.data?.objects?.[0];

  function handleAddToFavorites(country) {
    const actionResult = addToFavorites(country);
    favoritesDispatch(actionResult);
  }

  return (
    <Layout>
      <Container>
        <main className="d-flex flex-column align-items-start mt-4">
          <Link
            to="/"
            className="btn btn-light bg-white border rounded-3 fw-semibold text-primary px-3 py-2 mb-4 homeBtn"
          >
            Back to list
          </Link>
          {!country ? (
            <p>Loading...</p>
          ) : (
            <div className="country d-flex align-items-center gap-5 mb-5 py-4 text-start">
              <div className="country-img w-100">
                <img
                  alt={`Flag of ${country.names.common}`}
                  src={country.flag.url_png}
                  className="w-100 rounded-4 shadow-sm"
                />
              </div>

              <div className="countryDetails w-100">
                <p className="text-warning text-uppercase fw-semibold small mb-2">
                  {country.region} · {country.subregion}
                </p>
                <h1 className="display-4 fw-bold text-primary mb-3">
                  {country.names.common}
                </h1>
                <p className="text-body-secondary mb-4">
                  {country.names.official}
                </p>

                <div className="aboutCountry d-flex flex-wrap gap-3 mb-4">
                  <div className="population bg-white border rounded-3 px-3 py-2 flex-fill">
                    <p className="text-body-secondary text-uppercase small mb-1">
                      Population
                    </p>
                    <p className="fs-5 fw-bold text-primary mb-0">
                      {country.population?.toLocaleString("en-US")}
                    </p>
                  </div>
                  <div className="capital bg-white border rounded-3 px-3 py-2 flex-fill">
                    <p className="text-body-secondary text-uppercase small mb-1">
                      Capital
                    </p>
                    <p className="fs-5 fw-bold text-primary mb-0">
                      {country.capitals?.[0]?.name}
                    </p>
                  </div>
                  <div className="surface bg-white border rounded-3 px-3 py-2 flex-fill">
                    <p className="text-body-secondary text-uppercase small mb-1">
                      Area
                    </p>
                    <p className="fs-5 fw-bold text-primary mb-0">
                      {country.area?.kilometers?.toLocaleString("en-US")} km²
                    </p>
                  </div>
                </div>

                {isFavorite ? (
                  <Button
                    variant="danger"
                    className="rounded-3 fw-semibold text-white px-4 py-2"
                    onClick={() =>
                      favoritesDispatch(removeFromFavorites(countryId))
                    }
                  >
                    Remove from favorites
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    className="rounded-3 fw-semibold text-white px-4 py-2"
                    onClick={() => {
                      handleAddToFavorites({
                        ...country,
                        id: countryId,
                      });
                    }}
                  >
                    Add to favorites
                  </Button>
                )}
              </div>
            </div>
          )}
        </main>
      </Container>
    </Layout>
  );
}
