"use client";

import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
    },
    mutations: {
      onError: (error) => {
        console.error("Mutation Error:", error);
        if (typeof window !== "undefined") {
          alert("An error occurred while mutating data.");
        }
      },
    },
  },
});
