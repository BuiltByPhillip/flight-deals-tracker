
import { createApi } from "unsplash-js";
import { db } from "~/server/db";
import { destination_images } from "~/server/db/schema/destination_images";
import { countries } from "~/server/db/schema/countries";
import { and, eq } from "drizzle-orm";
import { env } from "~/env.js";

const unsplash = createApi({
  accessKey: env.UNSPLASH_ACCESS_KEY,
});

export async function getCityImage(municipalityName: string, isoCountry: string) {
  // First, check if we already have an image for this city
  const existingImage = await db
    .select()
    .from(destination_images)
    .where(
      and(
        eq(destination_images.municipalityName, municipalityName),
        eq(destination_images.isoCountry, isoCountry)
      )
    )
    .limit(1);

  if (existingImage.length > 0) {
    return existingImage[0];
  }

  // If no image exists, fetch from Unsplash
  try {
    // First, try to search for the specific city
    let searchResult = await unsplash.search.getPhotos({
      query: `${municipalityName} city architecture travel`,
      page: 1,
      perPage: 1,
      orderBy: "relevant",
    });

    if (searchResult.errors) {
      throw new Error("Failed to fetch from Unsplash");
    }

    let photo = searchResult.response?.results[0];

    // If no city-specific image found, fallback to country search
    if (!photo) {
      console.log(`No images found for ${municipalityName}, trying country fallback...`);

      // Get country name from ISO code for better search results
      const countryResult = await db
        .select()
        .from(countries)
        .where(eq(countries.isoCode, isoCountry))
        .limit(1);

      const countryName = countryResult[0]?.name || isoCountry;

      searchResult = await unsplash.search.getPhotos({
        query: `${countryName} landscape architecture travel`,
        page: 1,
        perPage: 1,
        orderBy: "relevant",
      });

      if (searchResult.errors) {
        throw new Error("Failed to fetch country fallback from Unsplash");
      }

      photo = searchResult.response?.results[0];
    }

    // If still no photo found, throw error
    if (!photo) {
      throw new Error(`No photos found for ${municipalityName} or ${isoCountry}`);
    }

    // Save the image to database
    const newImage = await db
      .insert(destination_images)
      .values({
        municipalityName,
        isoCountry,
        url: photo.urls.regular,
        unsplashId: photo.id,
        photographer: photo.user.name,
        photographerUrl: photo.user.links.html,
      })
      .returning();

    return newImage[0];
  } catch (error) {
    console.error("Error fetching image:", error);
    throw new Error("Failed to fetch city image");
  }
}

export async function getImageByMunicipality(municipalityName: string, isoCountry: string) {
  const image = await db
    .select()
    .from(destination_images)
    .where(
      and(
        eq(destination_images.municipalityName, municipalityName),
        eq(destination_images.isoCountry, isoCountry)
      )
    )
    .limit(1);

  return image[0] || null;
}