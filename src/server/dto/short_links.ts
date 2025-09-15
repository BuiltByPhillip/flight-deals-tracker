import {z} from "zod";


export const ShortLinksDTO = z.object({
    slug: z.string(),
    originalUrl: z.string(),
    flightTrackerID: z.string(),
    clickedAt: z.string().nullable(),
    createdAt: z.string(),
});

export type ShortLinksDTO = z.infer<typeof ShortLinksDTO>;