import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

type Airport = {
    id: string;
    ident: string;
    type: string;
    name: string;
    latitude_deg: string;
    longitude_deg: string;
    elevation_ft: string;
    continent: string;
    iso_country: string;
    iso_region: string;
    municipality: string;
    scheduled_service: string;
    icao_code: string;
    iata_code: string;
    gps_code: string;
    local_code: string;
    home_link: string;
    wikipedia_link: string;
    keywords: string;
};

// Either type Airport[] or null and then we initialize the variable to null
let cachedAirports: Airport[] | null = null;

function loadAirports(): Airport[] {
    return [];
}