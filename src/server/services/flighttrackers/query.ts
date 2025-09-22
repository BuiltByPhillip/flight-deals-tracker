import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import {and, eq, inArray, or, desc, isNull} from "drizzle-orm";
import type {CreateFlightTrackerDto, FlightTrackerDTO} from "~/server/dto/flightTrackers";
import { toFlightTrackerDTO } from "~/server/mappers/flightTrackers";
import type {MunicipalityDTO} from "~/server/dto/municipalities";
import {toMunicipalityDTO} from "~/server/mappers/municipalities";
import {municipalities} from "~/server/db/schema/municipalities";
import {airports} from "~/server/db/schema/airports";
import type {AirportDTO} from "~/server/dto/airports";
import {toAirportDTO} from "~/server/mappers/airports";
import type {DestinationImageDTO} from "~/server/dto/destination_images";
import {destination_images} from "~/server/db/schema/destination_images";
import {toDestinationImageDTO} from "~/server/mappers/destination_images";
import {short_links} from "~/server/db/schema/short_links";
import type {ShortLinksDTO} from "~/server/dto/short_links";
import {toShortLinkDTO} from "~/server/mappers/short_links";


export async function getFlightTrackersForUser(userID: string) : Promise<FlightTrackerDTO[]> {
    const rows = await db
        .select()
        .from(flight_trackers)
        .where(
            and(
                eq(flight_trackers.user_id, userID),
                isNull(flight_trackers.deleted_at) // Only non-deleted trackers
            )
        );

    return rows.map(toFlightTrackerDTO);
}

export async function getMunicipalities(): Promise<MunicipalityDTO[]> {
    const rows = await db
        .select()
        .from(municipalities);

    return rows.map(toMunicipalityDTO);
}

export async function getAirports(): Promise<AirportDTO[]> {
    const rows = await db
        .select()
        .from(airports);

    return rows.map(toAirportDTO);
}

export async function getDestinationImages(): Promise<DestinationImageDTO[]> {
    const rows = await db
        .select()
        .from(destination_images)

    return rows.map(toDestinationImageDTO);
}

type MuniKey = { name: string; isoCountry: string };

export async function getMunicipalitiesByKeys(keys: MuniKey[]) {
    if (keys.length === 0) return [];
    const predicate = or(
        ...keys.map(k => and(
            eq(municipalities.name, k.name),
            eq(municipalities.isoCountry, k.isoCountry),
        ))
    );
    const rows = await db.select().from(municipalities).where(predicate);
    return rows.map(toMunicipalityDTO);
}

export async function getDestinationImagesByMunicipalityIds(ids: string[]) {
    if (ids.length === 0) return [];
    const rows = await db
        .select()
        .from(destination_images)
        .where(inArray(destination_images.municipalityName, ids));
    return rows.map(toDestinationImageDTO);
}

export async function getShortLinksByFlightTrackerIds(
    trackerIds: string[],
): Promise<ShortLinksDTO[]> {
    if (trackerIds.length === 0) return [];

    const rows = await db
        .select({
            slug: short_links.slug,
            originalUrl: short_links.original_url,
            flightTrackerID: short_links.flight_tracker_results_id,
            clickedAt: short_links.clicked_at,
            createdAt: short_links.created_at,
        })
        .from(short_links)
        .where(inArray(short_links.flight_tracker_results_id, trackerIds));

    return rows.map(toShortLinkDTO);
}

export async function getFlightTrackerCardsForUser(userID: string) {
    // Get all non-deleted flight trackers for the user (newest first)
    const flightTrackers = await db
        .select()
        .from(flight_trackers)
        .where(
            and(
                eq(flight_trackers.user_id, userID),
                isNull(flight_trackers.deleted_at) // Only non-deleted trackers
            )
        )
        .orderBy(desc(flight_trackers.created_at));

    if (flightTrackers.length === 0) return [];

    // Get unique airport codes
    const airportCodes = [
        ...new Set([
            ...flightTrackers.map(ft => ft.fly_from),
            ...flightTrackers.map(ft => ft.fly_to)
        ])
    ];

    // Get airports data
    const airportsData = await db
        .select()
        .from(airports)
        .where(inArray(airports.iataCode, airportCodes));

    // Get unique municipality keys for both departure and destination airports
    const municipalityKeys = airportsData.map(airport => ({
        name: airport.municipalityName,
        isoCountry: airport.isoCountry
    }));

    // Remove duplicates
    const uniqueMunicipalityKeys = municipalityKeys.filter(
        (key, index, self) =>
            index === self.findIndex(k => k.name === key.name && k.isoCountry === key.isoCountry)
    );

    // Get municipalities data
    const municipalitiesData = await getMunicipalitiesByKeys(uniqueMunicipalityKeys);

    // Get destination images for municipalities
    const destinationImages = await db
        .select()
        .from(destination_images)
        .where(
            or(...uniqueMunicipalityKeys.map(key =>
                and(
                    eq(destination_images.municipalityName, key.name),
                    eq(destination_images.isoCountry, key.isoCountry)
                )
            ))
        );

    // Get short links for flight trackers (assuming we use tracker IDs)
    const shortLinks = await getShortLinksByFlightTrackerIds(flightTrackers.map(ft => ft.id));

    // Build the complete data structure
    return flightTrackers.map(tracker => {
        const departureAirport = airportsData.find(a => a.iataCode === tracker.fly_from);
        const destinationAirport = airportsData.find(a => a.iataCode === tracker.fly_to);

        const departureMunicipality = municipalitiesData.find(m =>
            m.name === departureAirport?.municipalityName &&
            m.isoCountry === departureAirport?.isoCountry
        );

        const destinationMunicipality = municipalitiesData.find(m =>
            m.name === destinationAirport?.municipalityName &&
            m.isoCountry === destinationAirport?.isoCountry
        );

        const destinationImage = destinationImages.find(img =>
            img.municipalityName === destinationAirport?.municipalityName &&
            img.isoCountry === destinationAirport?.isoCountry
        );

        const shortLink = shortLinks.find(link => link.flightTrackerID === tracker.id);

        return {
            flightTracker: toFlightTrackerDTO(tracker),
            departureMunicipality: departureMunicipality || { name: '', isoCountry: '' },
            destinationMunicipality: destinationMunicipality || { name: '', isoCountry: '' },
            destinationImage: destinationImage ? toDestinationImageDTO(destinationImage) : {
                id: 0,
                municipalityName: '',
                isoCountry: '',
                url: '',
                createdAt: new Date().toISOString()
            },
            shortLink: shortLink || {
                slug: '',
                originalUrl: '',
                flightTrackerID: tracker.id,
                clickedAt: null,
                createdAt: new Date().toISOString()
            }
        };
    });
}