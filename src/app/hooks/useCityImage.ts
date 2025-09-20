"use client";

import { api } from "~/trpc/react";

export function useCityImage(municipalityName: string, isoCountry: string) {
  const { data: image, isLoading, error } = api.images.getCityImage.useQuery(
    { municipalityName, isoCountry },
    {
      enabled: !!municipalityName && !!isoCountry,
      staleTime: 24 * 60 * 60 * 1000, // 24 hours - images don't change often
      retry: (failureCount, error) => {
        // Only retry on network errors, not API errors
        return failureCount < 2 && !error.message.includes("No photos found");
      },
    }
  );

  return {
    imageUrl: image?.url,
    photographer: image?.photographer,
    photographerUrl: image?.photographerUrl,
    isLoading,
    error,
  };
}