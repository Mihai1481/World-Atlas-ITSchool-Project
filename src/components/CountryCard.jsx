import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import "./CountryCard.css";
import { useContext } from "react";
import { FavoritesContext } from "../store/context";
import { addToFavorites, removeFromFavorites } from "../store/actions";

export default function CountryCard(props) {
  const { imgSrc, name, capital, population, region, code, country } = props;

  const { favoritesState, favoritesDispatch } = useContext(FavoritesContext);

  const isFavorite = favoritesState.countries.find((favorite) => {
    return favorite.id === code;
  });

  function handleToggleFavorite() {
    if (isFavorite) {
      favoritesDispatch(removeFromFavorites(code));
    } else {
      favoritesDispatch(addToFavorites({ ...country, id: code }));
    }
  }

  return (
    <Card className="country-card h-100 border-0 rounded-4 shadow-sm overflow-hidden">
      <Link
        to={`/country/${code}`}
        className="d-flex flex-column flex-grow-1 text-reset text-decoration-none"
      >
        {imgSrc ? (
          <Card.Img
            variant="top"
            src={imgSrc}
            alt={`Flag of ${name}`}
            className="card-flag rounded-0"
          />
        ) : (
          <div className="card-flag" />
        )}

        <Card.Body className="pb-0 d-flex flex-column align-items-start ms-3">
          <Card.Title className="fs-4 fw-bold text-primary mb-2">
            {name}
          </Card.Title>
          <p className="text-body-secondary small mb-1">Capital: {capital}</p>
          <p className="text-body-secondary small mb-3">
            Population: {population?.toLocaleString("en-US")}
          </p>
        </Card.Body>
      </Link>

      <div className="d-flex justify-content-between align-items-center px-3 pb-3 ms-2">
        <span className="badge rounded-pill bg-secondary text-primary fw-semibold px-3 py-2">
          {region}
        </span>

        <button
          type="button"
          className="btn btn-link p-0 border-0 text-body-secondary text-decoration-none"
          aria-label={
            isFavorite ? "Remove from favorites" : "Add to favorites"
          }
          onClick={handleToggleFavorite}
        >
          {isFavorite ? (
            <span
              className="material-icons fs-5"
              style={{ color: "var(--favorite)" }}
            >
              favorite
            </span>
          ) : (
            <span className="material-symbols-outlined fs-5">favorite</span>
          )}
        </button>
      </div>
    </Card>
  );
}
