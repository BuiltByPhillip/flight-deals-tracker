import {z} from "zod";


export const ShortLinksDTO = z.object({
    id: z.string(),
    slug: z.string(),
    originalUrl: z.string(),
    flightTrackerID: z.string(),
    createdAt: z.string(),
});

export type ShortLinksDTO = z.infer<typeof ShortLinksDTO>;