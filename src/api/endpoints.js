import { useFetch } from "../utils/hooks/useFetch";

export function getCountries() {
  return useFetch("https://api.restcountries.com/countries/v5?");
}

export function getCountriesByRegion(region, numberOfCountries = 25) {
  const base = `https://api.restcountries.com/countries/v5?limit=${numberOfCountries}`;
  const url = region ? `${base}&region=${region}` : base;

  return useFetch(url);
}
