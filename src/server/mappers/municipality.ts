import type {MunicipalityDTO} from "~/server/dto/municipality";


export function toMunicipalityDTO(row: {
    name: string,
    isoCountry: string;
}): MunicipalityDTO {
    return {
        name: row.name,
        isoCountry: row.isoCountry,
    }
}