import { useState } from "react";
import "./App.css";
import { useFetch } from "./utils/hooks/useFetch";

function App() {
  const countrys = useFetch("https://api.restcountries.com/countries/v5?");

  return (
    <div>
      <h1>My App</h1>
      {countrys &&
        countrys.data.objects.map((country) => {
          return (
            <div key={country.uuid}>
              <h2>{country.names.official}</h2>
            </div>
          );
        })}
    </div>
  );
}
export default App;
