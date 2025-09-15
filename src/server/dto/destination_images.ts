import {z} from "zod";

export const DestinationImageDTO = z.object({
    id: z.number(),
    municipalityName: z.string(),
    isoCountry: z.string().length(2),
    url: z.string(),
    createdAt: z.string(),
});

export type DestinationImageDTO = z.infer<typeof DestinationImageDTO>;