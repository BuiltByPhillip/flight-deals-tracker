import { describe, it, expect } from 'vitest';
import { loadAirports, filterAirports } from "./airports"

describe('loadAirports', () => {
    it('should return a non-empty array of airports', () => {
        const result = loadAirports();
        expect(result.length).toBeGreaterThan(0);
    })
});

describe('should filter a list of airports', () => {
    it ('should check that array only contains medium and large airport types', () => {
        const result = filterAirports();
        const onlyContainsMediumAndLargeAirports = result.every((a) => (a.type.toLowerCase() === 'medium_airport' || a.type.toLowerCase() === 'large_airport'));
        expect(onlyContainsMediumAndLargeAirports).toBe(true);
    })

    it ('should only return airports with scheduled flights', () => {
        const result = filterAirports();
        const onlyContainsAirportsWithScheduledFlights = result.every((a) => a.scheduled_service.toLowerCase() === 'yes');
        expect(onlyContainsAirportsWithScheduledFlights).toBe(true);
    })
});