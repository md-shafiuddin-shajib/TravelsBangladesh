import { configureStore } from '@reduxjs/toolkit';
import toursReducer from '../features/tours/toursSlice';
import reviewsReducer from '../features/reviews/reviewsSlice';

export const store = configureStore({
  reducer: {
    tours: toursReducer,
    reviews: reviewsReducer
  }
});
