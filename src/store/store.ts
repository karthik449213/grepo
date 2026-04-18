import { configureStore } from '@reduxjs/toolkit';
import reposReducer from './reposSlice';
import searchReducer from './searchSlice';
import { RootState } from '../types';

export const store = configureStore({
  reducer: {
    repos: reposReducer,
    search: searchReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type AppRootState = ReturnType<typeof store.getState>;
