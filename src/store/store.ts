import { configureStore } from "@reduxjs/toolkit";
import filtersReducer from "./filtersSlice";
import { jobsApi } from "./jobsApi";

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    [jobsApi.reducerPath]: jobsApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(jobsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;