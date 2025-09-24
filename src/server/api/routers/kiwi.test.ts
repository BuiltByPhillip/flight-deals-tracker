import { describe, it, expect, vi, beforeEach } from 'vitest';
import { kiwiRouter } from './kiwi';
import { createCallerFactory } from '~/server/api/trpc/trpc';

// Mock the fetch function
global.fetch = vi.fn();

// Mock environment variable
process.env.KIWI_TEQUILA_API_KEY = 'test-api-key';

describe('Kiwi API Router', () => {
  const createCaller = createCallerFactory(kiwiRouter);
  const caller = createCaller({
    db: {} as any, // Mock database
    userID: 'test-user',
    headers: new Headers(),
    session: {
      userId: 'test-user',
      sessionId: 'test-session-id',
      sessionClaims: {},
      sessionStatus: 'authenticated',
      actor: null,
      isAuthenticated: true,
      getToken: vi.fn(),
      has: vi.fn(),
      debug: vi.fn(),
      tokenType: 'session_token',
    } as any, // Cast to any to avoid complex type matching
  });

  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('Layover Calculation Logic', () => {
    it('should calculate correct layovers for round-trip flights with complex routes', () => {
      // Mock API response with a complex round-trip route
      const mockApiResponse = {
        data: [
          {
            id: 'test-flight-1',
            price: 500,
            currency: 'DKK',
            route: [
              // Outbound: 2 segments (1 layover) - CPH -> AMS -> JFK
              { utc_departure: '2024-10-11T10:00:00Z', utc_arrival: '2024-10-11T12:00:00Z', flyFrom: 'CPH', flyTo: 'AMS' },
              { utc_departure: '2024-10-11T14:00:00Z', utc_arrival: '2024-10-11T18:00:00Z', flyFrom: 'AMS', flyTo: 'JFK' },
              // Return: 3 segments (2 layovers) - JFK -> LHR -> FRA -> CPH
              { utc_departure: '2024-10-18T20:00:00Z', utc_arrival: '2024-10-19T08:00:00Z', flyFrom: 'JFK', flyTo: 'LHR' },
              { utc_departure: '2024-10-19T10:00:00Z', utc_arrival: '2024-10-19T13:00:00Z', flyFrom: 'LHR', flyTo: 'FRA' },
              { utc_departure: '2024-10-19T15:00:00Z', utc_arrival: '2024-10-19T16:30:00Z', flyFrom: 'FRA', flyTo: 'CPH' }
            ],
            duration: { total: 1500 },
            deep_link: 'https://kiwi.com/test-link'
          }
        ],
        currency: 'DKK'
      };

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      return caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'JFK',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        flightType: 'round',
        maxStopovers: 3
      }).then(result => {
        expect(result.success).toBe(true);
        expect(result.data).toHaveLength(1);

        // Should show max layovers per direction (max of 1 outbound, 2 return = 2)
        // NOT total segments - 1 (which would be 5 - 1 = 4)
        expect(result.data![0]!.stopovers).toBe(2);
      });
    });

    it('should calculate correct layovers for direct round-trip flights', () => {
      const mockApiResponse = {
        data: [
          {
            id: 'direct-flight',
            price: 300,
            currency: 'DKK',
            route: [
              // Outbound: direct flight (0 layovers)
              { utc_departure: '2024-10-11T10:00:00Z', utc_arrival: '2024-10-11T12:00:00Z', flyFrom: 'CPH', flyTo: 'OSL' },
              // Return: direct flight (0 layovers)
              { utc_departure: '2024-10-18T14:00:00Z', utc_arrival: '2024-10-18T16:00:00Z', flyFrom: 'OSL', flyTo: 'CPH' }
            ],
            duration: { total: 240 },
            deep_link: 'https://kiwi.com/direct-link'
          }
        ],
        currency: 'DKK'
      };

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      return caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'OSL',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        flightType: 'round',
        maxStopovers: 0
      }).then(result => {
        expect(result.success).toBe(true);
        expect(result.data![0]!.stopovers).toBe(0); // Direct flights = 0 layovers
      });
    });

    it('should calculate correct layovers for one-way flights', () => {
      const mockApiResponse = {
        data: [
          {
            id: 'oneway-flight',
            price: 200,
            currency: 'EUR',
            route: [
              // One-way with 1 layover: CPH -> AMS -> NYC
              { utc_departure: '2024-10-11T10:00:00Z', utc_arrival: '2024-10-11T12:00:00Z', flyFrom: 'CPH', flyTo: 'AMS' },
              { utc_departure: '2024-10-11T14:00:00Z', utc_arrival: '2024-10-11T18:00:00Z', flyFrom: 'AMS', flyTo: 'NYC' }
            ],
            duration: { total: 480 },
            deep_link: 'https://kiwi.com/oneway-link'
          }
        ],
        currency: 'EUR'
      };

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      return caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'NYC',
        dateFrom: '2024-10-11T00:00:00.000Z',
        flightType: 'oneway',
        maxStopovers: 1
      }).then(result => {
        expect(result.success).toBe(true);
        expect(result.data![0]!.stopovers).toBe(1); // 2 segments - 1 = 1 layover
      });
    });
  });

  describe('API Parameter Validation', () => {
    it('should use correct API parameters for round-trip flights', async () => {
      const mockApiResponse = { data: [], currency: 'DKK' };
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      await caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'NYC',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        flightType: 'round',
        maxStopovers: 2
      });

      // Verify the fetch was called with correct parameters
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('https://tequila-api.kiwi.com/search'),
        expect.objectContaining({
          headers: {
            'Accept': 'application/json',
            'apikey': 'test-api-key'
          }
        })
      );

      // Check that the URL contains correct round-trip parameters (URL-encoded)
      const calledUrl = (fetch as any).mock.calls[0][0];
      expect(calledUrl).toContain('date_from=11%2F10%2F2024'); // Outbound date
      expect(calledUrl).toContain('date_to=11%2F10%2F2024');   // Same day for outbound range
      expect(calledUrl).toContain('return_from=18%2F10%2F2024'); // Return date
      expect(calledUrl).toContain('return_to=18%2F10%2F2024');   // Same day for return range
    });

    it('should use correct API parameters for one-way flights', async () => {
      const mockApiResponse = { data: [], currency: 'EUR' };
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      await caller.searchFlights({
        flyFrom: 'LHR',
        flyTo: 'JFK',
        dateFrom: '2024-12-25T00:00:00.000Z',
        flightType: 'oneway',
        maxStopovers: 0
      });

      const calledUrl = (fetch as any).mock.calls[0][0];
      expect(calledUrl).toContain('date_from=25%2F12%2F2024');
      expect(calledUrl).toContain('date_to=25%2F12%2F2024');
      // Should NOT contain return_from or return_to for one-way
      expect(calledUrl).not.toContain('return_from');
      expect(calledUrl).not.toContain('return_to');
    });
  });

  describe('getCheapestPrice Functionality', () => {
    it('should return correct deep link for price checker', async () => {
      const mockApiResponse = {
        data: [
          {
            price: 450,
            deep_link: 'https://kiwi.com/cheapest-deal',
            route: [
              { utc_departure: '2024-10-11T10:00:00Z', utc_arrival: '2024-10-11T12:00:00Z', flyFrom: 'CPH', flyTo: 'LHR' },
              { utc_departure: '2024-10-18T14:00:00Z', utc_arrival: '2024-10-18T16:00:00Z', flyFrom: 'LHR', flyTo: 'CPH' }
            ]
          }
        ],
        currency: 'DKK'
      };

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      const result = await caller.getCheapestPrice({
        flyFrom: 'CPH',
        flyTo: 'LHR',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        flightType: 'round',
        maxStopovers: 0
      });

      expect(result.success).toBe(true);
      expect(result.price).toBe(450);
      expect(result.deepLink).toBe('https://kiwi.com/cheapest-deal');
    });

    it('should handle fallback search correctly when no direct flights found', async () => {
      // First call returns no results
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ data: [], currency: 'EUR' })
      });

      // Second fallback call returns results with layovers
      const fallbackResponse = {
        data: [
          {
            price: 350,
            deep_link: 'https://kiwi.com/fallback-deal',
            route: [
              // 1 layover each way = max 1 layover
              { utc_departure: '2024-10-11T10:00:00Z', utc_arrival: '2024-10-11T12:00:00Z', flyFrom: 'CPH', flyTo: 'AMS' },
              { utc_departure: '2024-10-11T14:00:00Z', utc_arrival: '2024-10-11T18:00:00Z', flyFrom: 'AMS', flyTo: 'NYC' },
              { utc_departure: '2024-10-18T10:00:00Z', utc_arrival: '2024-10-18T12:00:00Z', flyFrom: 'NYC', flyTo: 'LHR' },
              { utc_departure: '2024-10-18T14:00:00Z', utc_arrival: '2024-10-18T18:00:00Z', flyFrom: 'LHR', flyTo: 'CPH' }
            ]
          }
        ],
        currency: 'EUR'
      };

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(fallbackResponse)
      });

      const result = await caller.getCheapestPrice({
        flyFrom: 'CPH',
        flyTo: 'NYC',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        flightType: 'round',
        maxStopovers: 0 // Request direct flights
      });

      expect(result.success).toBe(true);
      expect(result.fallbackInfo?.noDirectFlights).toBe(true);
      expect(result.fallbackInfo?.minStopovers).toBe(1); // Max layovers per direction
      expect(result.deepLink).toBe('https://kiwi.com/fallback-deal');
    });
  });

  describe('Error Handling', () => {
    it('should handle missing API key', async () => {
      // Temporarily remove API key
      const originalApiKey = process.env.KIWI_TEQUILA_API_KEY;
      delete process.env.KIWI_TEQUILA_API_KEY;

      const result = await caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'NYC',
        dateFrom: '2024-10-11T00:00:00.000Z',
        flightType: 'oneway',
        maxStopovers: 0
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Kiwi API key not configured');

      // Restore API key
      process.env.KIWI_TEQUILA_API_KEY = originalApiKey;
    });

    it('should handle API request failures', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        text: () => Promise.resolve('Server Error')
      });

      const result = await caller.searchFlights({
        flyFrom: 'INVALID',
        flyTo: 'ALSO_INVALID',
        dateFrom: '2024-10-11T00:00:00.000Z',
        flightType: 'oneway',
        maxStopovers: 0
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain('API request failed: 500');
    });
  });

  describe('Date Format Validation', () => {
    it('should correctly format dates for Kiwi API', async () => {
      const mockApiResponse = { data: [], currency: 'DKK' };
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockApiResponse)
      });

      await caller.searchFlights({
        flyFrom: 'CPH',
        flyTo: 'OSL',
        dateFrom: '2024-12-25T15:30:00.000Z', // Christmas Day with time
        dateTo: '2024-12-31T23:59:59.000Z',   // New Year's Eve with time
        flightType: 'round',
        maxStopovers: 1
      });

      const calledUrl = (fetch as any).mock.calls[0][0];
      // Should format as DD/MM/YYYY regardless of input time (URL-encoded)
      expect(calledUrl).toContain('date_from=25%2F12%2F2024');
      expect(calledUrl).toContain('return_from=01%2F01%2F2025');
    });
  });
});