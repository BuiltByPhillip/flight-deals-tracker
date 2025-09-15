import type {MunicipalityDTO} from "~/server/dto/municipalities";


export function toMunicipalityDTO(row: {
    name: string,
    isoCountry: string,
}): MunicipalityDTO {
    return {
        name: row.name,
        isoCountry: row.isoCountry,
    }
}