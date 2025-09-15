import type {ShortLinksDTO} from "~/server/dto/short_links";


export function toShortLinkDTO(row: {
    id: string;
    slug: string;
    originalUrl: string;
    flightTrackerID: string;
    createdAt: Date;
}): ShortLinksDTO {
    return {
        id: row.id,
        slug: row.slug,
        originalUrl: row.originalUrl,
        flightTrackerID: row.flightTrackerID,
        createdAt: row.createdAt.toISOString()
    }
}