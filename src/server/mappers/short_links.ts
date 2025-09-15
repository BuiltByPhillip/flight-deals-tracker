import type {ShortLinksDTO} from "~/server/dto/short_links";


export function toShortLinkDTO(row: {
    slug: string;
    originalUrl: string;
    flightTrackerID: string;
    clickedAt: Date | null;
    createdAt: Date;
}): ShortLinksDTO {
    return {
        slug: row.slug,
        originalUrl: row.originalUrl,
        flightTrackerID: row.flightTrackerID,
        clickedAt: row.clickedAt ? row.clickedAt.toISOString() : null,
        createdAt: row.createdAt.toISOString()
    }
}