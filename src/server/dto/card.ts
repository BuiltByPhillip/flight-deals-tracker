import {z} from "zod";


const CardSchema = z.object({
    id: z.string(),
    flyFrom: z.string().length(3),
    flyTo: z.string().length(3),
    startDate: z.string(),
    endDate: z.string().optional(),
    departureMunicipality: z.string(),
    destinationMunicipality: z.string(),
    srcImage: z.string(),
    price: z.number(),
    currency: z.string(),
    flightLink: z.string().nullable(),
});

export type Card = z.infer<typeof CardSchema>;