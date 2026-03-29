import { configureStore, createSlice } from '@reduxjs/toolkit';
import authReducer from '../pages/admin/authSlice';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    search: '',
    type: 'all',
    color: '',
    size: '',
    dressStyle: 'all',
    priceRange: { min: 50, max: 200 },
    sort: 'most-popular',
    page: 1,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 1;
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state[key] = value;
      state.page = 1;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    resetFilters: (state) => {
      return {
        ...state,
        search: '',
        type: 'all',
        color: '',
        size: '',
        dressStyle: 'all',
        priceRange: { min: 50, max: 200 },
        sort: 'most-popular',
        page: 1,
      };
    }
  }
});

export const { setSearch, setFilter, setPriceRange, setPage, resetFilters } = filtersSlice.actions;

export const store = configureStore({
  reducer: {
    filters: filtersSlice.reducer,
    auth: authReducer,
  },
});
