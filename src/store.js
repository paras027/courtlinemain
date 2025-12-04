
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import bookingReducer from './features/booking/bookingSlice';
import eventsReducer from './features/events/eventsSlice';
import userReducer from './features/user/userSlice';
import { api } from './services/api';

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    events: eventsReducer,
    user: userReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

setupListeners(store.dispatch);
