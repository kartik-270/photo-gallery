export const initialState = JSON.parse(localStorage.getItem('favourites')) || [];

export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const exists = state.some(photo => photo.id === action.payload.id);
      let newState;
      if (exists) {
        newState = state.filter(photo => photo.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      localStorage.setItem('favourites', JSON.stringify(newState));
      return newState;
    }
    case 'SET_INITIAL': {
        return action.payload;
    }
    default:
      return state;
  }
};
