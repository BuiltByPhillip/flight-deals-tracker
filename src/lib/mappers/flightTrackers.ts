import type {FlightTrackerDTO} from "~/server/dto/flightTrackers";
import type {MunicipalityDTO} from "~/server/dto/municipalities";
import type {DestinationImageDTO} from "~/server/dto/destination_images";
import type {ShortLinksDTO} from "~/server/dto/short_links";

type Card = {
    id: string;
    flyFrom: string;
    flyTo: string;
    startDate: string;
    endDate: string | undefined;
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
    destinationImageDTO: DestinationImageDTO,
    shortLinkDTO: ShortLinksDTO,
): Card {
    return {
        id: flightDTO.id,
        flyFrom: flightDTO.flyFrom,
        flyTo: flightDTO.flyTo,
        startDate: flightDTO.startDate,
        endDate: flightDTO.endDate,
        departureMunicipality: departureMunicipalityDTO.name,
        destinationMunicipality: destinationMunicipalityDTO.name,
        srcImage: destinationImageDTO.url,
        price: flightDTO.price,
        currency: flightDTO.currency,
        flightLink: shortLinkDTO.slug ? `https://flightmafia.com/${shortLinkDTO.slug}` : null,
    };
}