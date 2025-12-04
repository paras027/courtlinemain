import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // Example: Get bookings
    getBookings: builder.query({
      query: () => 'bookings',
    }),
    // Example: Create booking
    createBooking: builder.mutation({
      query: (booking) => ({
        url: 'bookings',
        method: 'POST',
        body: booking,
      }),
    }),
    // Example: Checkout
    checkout: builder.mutation({
      query: (checkoutData) => ({
        url: 'checkout',
        method: 'POST',
        body: checkoutData,
      }),
    }),
    // Newsletter signup
    newsletterSignup: builder.mutation({
      query: (email) => ({
        url: 'users/newsletter-signup',
        method: 'POST',
        body: { email },
      }),
    }),
    // Add more endpoints as needed
  }),
});

export const { useGetBookingsQuery, useCreateBookingMutation, useCheckoutMutation, useNewsletterSignupMutation } = api;
