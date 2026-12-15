import { useState } from "react";
import { Link } from "react-router-dom";
import { searchCountries } from "../api/endpoints";
import "./SearchBar.css";

export default function SearchBar() {
  const [searchCountry, setSearchCountry] = useState("");

  const text = searchCountry.trim();
  const query = text.length >= 3 ? text : "";
  const result = searchCountries(query);
  const countries = result?.data?.objects ?? [];

  return (
    <div className="search">
      <input
        type="text"
        className="search-input"
        placeholder="Search for a country.."
        value={searchCountry}
        onChange={(e) => setSearchCountry(e.target.value)}
      ></input>

      {query && result && (
        <div className="search-results">
          {countries.length === 0 && (
            <p className="search-item mb-0">No countries found.</p>
          )}

          {countries
            .filter((country) => country.codes?.alpha_3)
            .map((country) => (
              <Link
                key={country.codes.alpha_3}
                to={`/country/${country.codes.alpha_3}`}
                className="search-item"
                onClick={() => setSearchCountry("")}
              >
                {country.names.common}
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}
