import { configureStore } from "@reduxjs/toolkit";
// import dashboardReducer from "./slices/dashboadSlice"
import calendarReducer from "./slices/calendar";
export const store = configureStore({
  reducer: {
    //    dashboard: dashboardReducer,
    calendar: calendarReducer,
    //
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
