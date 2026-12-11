import "./App.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Favorites from "./pages/Favorites";
import Page404 from "./pages/Page404";
import CountryDetails from "./pages/CountryDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Page404 />,
  },
  {
    path: "/favorites",
    element: <Favorites />,
  },
  {
    path: "/country/:countryId",
    element: <CountryDetails />,
  },
  { path: "/region/:name", element: <Home /> },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}
export default App;
