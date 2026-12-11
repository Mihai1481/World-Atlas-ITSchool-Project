import { useFetch } from "../utils/hooks/useFetch";

export function getCountriesByRegion(region, numberOfCountries = 25) {
  const base = `https://api.restcountries.com/countries/v5?limit=${numberOfCountries}`;
  const url = region ? `${base}&region=${region}` : base;

  return useFetch(url);
}

export function getCountry(countryId) {
  const url = `https://api.restcountries.com/countries/v5/codes.alpha_3/${countryId}`;

  return useFetch(url);
}
