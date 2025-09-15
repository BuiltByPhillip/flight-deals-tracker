import {z} from "zod";

export const AirportDTO = z.object({
    iataCode: z.string().length(3),
    name: z.string(),
    municipalityName: z.string(),
    isoCountry: z.string().length(2),
});

export type AirportDTO = z.infer<typeof AirportDTO>;