import { useState } from "react";
import "./App.css";
import { useFetch } from "./utils/hooks/useFetch";
import MobileMenu from "./components/MobileMenu";
import Layout from "./components/Layout";

function App() {
  const countrys = useFetch("https://api.restcountries.com/countries/v5?");

  return (
    <div>
      <Layout>
        {/* {countrys &&
        <p>
            countrys.data.objects.map((country) => {
              return (
                <div key={country.uuid}>
                  <h2>{country.names.official}</h2>
                </div>
              );
        </p>
        })} */}
      </Layout>
    </div>
  );
}
export default App;
