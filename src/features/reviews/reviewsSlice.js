import { createSlice } from '@reduxjs/toolkit';
import { reviews } from '../../data/reviews';

const initialState = {
  reviewsByTour: {}
};

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    loadReviewsForTour: (state, action) => {
      const tourId = action.payload;
      state.reviewsByTour[tourId] = reviews.filter(review => review.tourId === tourId);
    }
  }
});

export const { loadReviewsForTour } = reviewsSlice.actions;
export default reviewsSlice.reducer;
