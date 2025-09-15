import type {FlightTrackerDTO} from "~/server/dto/flightTrackers";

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

export function dtoToCard(flightDTO: FlightTrackerDTO): Card {
    return {
        flyFrom: flightDTO.flyFrom,
        flyTo: flightDTO.flyTo,
        startDate: flightDTO.startDate,
        endDate: flightDTO.endDate,
        departureMunicipality: "x", // TODO: Pull the municipality
        destinationMunicipality: "x", // TODO: Pull the municipality
        srcImage: "x", // TODO: pull from destination_images if available
        price: flightDTO.price,
        currency: flightDTO.currency,
        flightLink: `/flight-tracker/${flightDTO.id}`,
    };
}