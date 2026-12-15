export const initialState = {
  countries: [],
};

export function favoritesReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_FAVORITES": {
      const isCountryInList = state.countries.find((country) => {
        return country.id === action.payload.id;
      });

      if (isCountryInList) {
        return state;
      } else {
        const newState = {
          countries: [action.payload, ...state.countries],
        };
        return newState;
      }
    }
    case "REMOVE_FROM_FAVORITES": {
      const filteredCountries = state.countries.filter((country) => {
        return country.id !== action.payload;
      });
      const newState = {
        countries: filteredCountries,
      };

      return newState;
    }
    default: {
      return state;
    }
  }
}
