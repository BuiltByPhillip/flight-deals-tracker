import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc/trpc";
import { getCityImage, getImageByMunicipality } from "~/server/api/images";

export const imageRouter = createTRPCRouter({
  getCityImage: publicProcedure
    .input(
      z.object({
        municipalityName: z.string(),
        isoCountry: z.string(),
      })
    )
    .query(async ({ input }) => {
      return await getCityImage(input.municipalityName, input.isoCountry);
    }),

  getImageByMunicipality: publicProcedure
    .input(
      z.object({
        municipalityName: z.string(),
        isoCountry: z.string(),
      })
    )
    .query(async ({ input }) => {
      return await getImageByMunicipality(input.municipalityName, input.isoCountry);
    }),
});