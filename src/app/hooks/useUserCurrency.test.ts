import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useUserCurrency } from './useUserCurrency';

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('useUserCurrency Hook', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should default to USD initially', () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ country_code: 'DK' }),
    });

    const { result } = renderHook(() => useUserCurrency());

    expect(result.current.currency).toBe('USD');
    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should detect DKK for Denmark', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'DK',
        country: 'Denmark',
        city: 'Copenhagen'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('DKK');
    expect(result.current.error).toBe(null);
    expect(mockFetch).toHaveBeenCalledWith('https://ipapi.co/json/', {
      headers: { 'Accept': 'application/json' },
    });
  });

  it('should detect EUR for Germany', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'DE',
        country: 'Germany',
        city: 'Berlin'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('EUR');
    expect(result.current.error).toBe(null);
  });

  it('should detect GBP for United Kingdom', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'GB',
        country: 'United Kingdom',
        city: 'London'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('GBP');
    expect(result.current.error).toBe(null);
  });

  it('should detect USD for United States', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'US',
        country: 'United States',
        city: 'New York'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('USD');
    expect(result.current.error).toBe(null);
  });

  it('should fall back to USD for unsupported countries', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'JP', // Japan - not in our supported currencies
        country: 'Japan',
        city: 'Tokyo'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('USD');
    expect(result.current.error).toBe(null);
  });

  it('should handle camelCase country code format', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        countryCode: 'DK', // camelCase format
        country: 'Denmark'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('DKK');
    expect(result.current.error).toBe(null);
  });

  it('should handle lowercase country codes', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        country_code: 'dk', // lowercase
        country: 'Denmark'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('DKK');
    expect(result.current.error).toBe(null);
  });

  it('should handle API errors gracefully', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('USD'); // Falls back to USD
    expect(result.current.error).toBe('Network error');
  });

  it('should handle HTTP errors gracefully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('USD'); // Falls back to USD
    expect(result.current.error).toBe('Failed to fetch location data');
  });

  it('should handle missing country code gracefully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        // No country_code or countryCode field
        country: 'Unknown',
        city: 'Unknown'
      }),
    });

    const { result } = renderHook(() => useUserCurrency());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.currency).toBe('USD'); // Falls back to USD
    expect(result.current.error).toBe(null);
  });

  it('should handle component unmounting during API call', async () => {
    let resolvePromise: (value: any) => void;
    const pendingPromise = new Promise(resolve => {
      resolvePromise = resolve;
    });

    mockFetch.mockReturnValueOnce({
      ok: true,
      json: () => pendingPromise,
    });

    const { result, unmount } = renderHook(() => useUserCurrency());

    expect(result.current.isLoading).toBe(true);

    // Unmount before API resolves
    unmount();

    // Resolve the API call after unmounting
    resolvePromise!({ country_code: 'DK' });

    // Wait a bit to ensure no state updates happen after unmount
    await new Promise(resolve => setTimeout(resolve, 10));

    // Since component is unmounted, we can't check the result
    // but the test passes if no errors are thrown
  });

  it('should test all supported EUR countries', async () => {
    const eurCountries = ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'IE', 'GR', 'FI'];

    for (const countryCode of eurCountries) {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ country_code: countryCode }),
      });

      const { result, unmount } = renderHook(() => useUserCurrency());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.currency).toBe('EUR');
      expect(result.current.error).toBe(null);

      unmount();
      mockFetch.mockClear();
    }
  });
});