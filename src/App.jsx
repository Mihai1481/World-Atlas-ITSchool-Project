import { useState } from "react";
import "./App.css";
import { useFetch } from "./utils/hooks/useFetch";
import Layout from "./components/Layout";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <Layout>
        <Home />
      </Layout>
    </div>
  );
}
export default App;
