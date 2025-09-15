import type {AirportDTO} from "~/server/dto/airports";


export function toAirportDTO(row: {
    iataCode: string,
    name: string,
    municipalityName: string,
    isoCountry: string,
}): AirportDTO {
    return {
        iataCode: row.iataCode,
        name: row.iataCode,
        municipalityName: row.municipalityName,
        isoCountry: row.isoCountry,
    }
}