import { configureStore } from '@reduxjs/toolkit';
import gameReducer from '../feature/gameSlice';

export const store = configureStore({
  reducer: {
    game: gameReducer,
  },
});