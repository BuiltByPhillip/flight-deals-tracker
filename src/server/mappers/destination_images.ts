import type {DestinationImageDTO} from "~/server/dto/destination_images";


export function toDestinationImageDTO(row: {
    id: string;
    municipalityName: string;
    isoCountry: string;
    url: string;
    createdAt: string;
}): DestinationImageDTO {
    return {
        id: row.id,
        municipalityName: row.municipalityName,
        isoCountry: row.isoCountry,
        url: row.url,
        createdAt: row.createdAt,
    }
}