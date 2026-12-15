import { useReducer } from "react";
import "./App.css";
import { FavoritesContext } from "./store/context";
import { favoritesReducer, initialState } from "./store/reducer";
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
  const [favoritesState, favoritesDispatch] = useReducer(
    favoritesReducer,
    initialState,
  );

  //cream obiectul ce va fi pasat ca valoare contextului
  const favoritesContextValue = {
    favoritesState: favoritesState,
    favoritesDispatch: favoritesDispatch,
  };

  return (
    <FavoritesContext.Provider value={favoritesContextValue}>
      <RouterProvider router={router}></RouterProvider>
    </FavoritesContext.Provider>
  );
}
export default App;
