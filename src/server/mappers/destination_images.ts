import type {DestinationImageDTO} from "~/server/dto/destination_images";


export function toDestinationImageDTO(row: {
    id: number;
    municipalityName: string;
    isoCountry: string;
    url: string;
    createdAt: Date;
}): DestinationImageDTO {
    return {
        id: row.id,
        municipalityName: row.municipalityName,
        isoCountry: row.isoCountry,
        url: row.url,
        createdAt: row.createdAt.toISOString(),
    }
}