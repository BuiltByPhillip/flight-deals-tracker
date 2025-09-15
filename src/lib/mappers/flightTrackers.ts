import type {FlightTrackerDTO} from "~/server/dto/flightTrackers";
import type {MunicipalityDTO} from "~/server/dto/municipalities";
import type {DestinationImageDTO} from "~/server/dto/destination_images";

type Card = {
    flyFrom: string;
    flyTo: string;
    startDate: string;
    endDate: string;
    departureMunicipality: string;
    destinationMunicipality: string;
    srcImage: string;
    price: number;
    currency: string;
    flightLink: string | null;
};

export function dtoToCard(
    flightDTO: FlightTrackerDTO,
    departureMunicipalityDTO: MunicipalityDTO,
    destinationMunicipalityDTO: MunicipalityDTO,
    destinationImageDTO: DestinationImageDTO
): Card {
    return {
        flyFrom: flightDTO.flyFrom,
        flyTo: flightDTO.flyTo,
        startDate: flightDTO.startDate,
        endDate: flightDTO.endDate,
        departureMunicipality: departureMunicipalityDTO.name,
        destinationMunicipality: destinationMunicipalityDTO.name,
        srcImage: destinationImageDTO.url,
        price: flightDTO.price,
        currency: flightDTO.currency,
        flightLink: `/flight-tracker/${flightDTO.id}`,
    };
}