import { createSlice } from '@reduxjs/toolkit';
import { tours } from '../../data/tours';

const initialState = {
  tours: tours,
  featuredTours: tours.filter(tour => tour.featured),
  selectedTour: null
};

const toursSlice = createSlice({
  name: 'tours',
  initialState,
  reducers: {
    selectTour: (state, action) => {
      state.selectedTour = state.tours.find(tour => tour._id === action.payload);
    },
    clearSelectedTour: (state) => {
      state.selectedTour = null;
    }
  }
});

export const { selectTour, clearSelectedTour } = toursSlice.actions;
export default toursSlice.reducer;
