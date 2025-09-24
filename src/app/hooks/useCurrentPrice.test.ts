import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCurrentPrice } from './useCurrentPrice';
import { api } from '~/trpc/react';

// Mock the tRPC API
vi.mock('~/trpc/react', () => ({
  api: {
    kiwi: {
      getCheapestPrice: {
        useMutation: vi.fn()
      }
    }
  }
}));

describe('useCurrentPrice Hook', () => {
  const mockMutate = vi.fn();
  const mockMutateAsync = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();

    (api.kiwi.getCheapestPrice.useMutation as any).mockReturnValue({
      mutate: mockMutate,
      mutateAsync: mockMutateAsync,
    });
  });

  it('should initialize with correct default state', () => {
    const { result } = renderHook(() => useCurrentPrice());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.price).toBe(null);
    expect(result.current.currency).toBe(null);
    expect(result.current.deepLink).toBe(null);
    expect(result.current.error).toBe(null);
    expect(result.current.canRefresh).toBe(true);
  });

  it('should handle successful price fetch with deep link', async () => {
    const mockResult = {
      success: true,
      price: 450,
      currency: 'DKK',
      deepLink: 'https://kiwi.com/test-booking',
      fallbackInfo: {
        noDirectFlights: false,
        minStopovers: 0,
        cheapestWithStopovers: 450
      }
    };

    mockMutateAsync.mockResolvedValue(mockResult);

    const { result } = renderHook(() => useCurrentPrice());

    await act(async () => {
      await result.current.fetchCurrentPrice({
        flyFrom: 'CPH',
        flyTo: 'NYC',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        adults: 1,
        children: 0,
        currency: 'DKK',
        maxStopovers: 0
      });
    });

    expect(result.current.price).toBe(450);
    expect(result.current.currency).toBe('DKK');
    expect(result.current.deepLink).toBe('https://kiwi.com/test-booking');
    expect(result.current.canRefresh).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('should handle fallback info for no direct flights', async () => {
    const mockResult = {
      success: true,
      price: 350,
      currency: 'EUR',
      deepLink: 'https://kiwi.com/layover-booking',
      fallbackInfo: {
        noDirectFlights: true,
        minStopovers: 2, // This should be the max layovers per direction
        cheapestWithStopovers: 350
      }
    };

    mockMutateAsync.mockResolvedValue(mockResult);

    const { result } = renderHook(() => useCurrentPrice());

    await act(async () => {
      await result.current.fetchCurrentPrice({
        flyFrom: 'CPH',
        flyTo: 'SYD',
        dateFrom: '2024-10-11T00:00:00.000Z',
        dateTo: '2024-10-18T00:00:00.000Z',
        adults: 2,
        children: 1,
        currency: 'EUR',
        maxStopovers: 0,
        originalUserMaxStopovers: 0
      });
    });

    expect(result.current.fallbackInfo?.noDirectFlights).toBe(true);
    expect(result.current.fallbackInfo?.minStopovers).toBe(2);
    expect(result.current.deepLink).toBe('https://kiwi.com/layover-booking');
  });

  it('should handle API errors gracefully', async () => {
    const mockError = new Error('API connection failed');
    mockMutateAsync.mockRejectedValue(mockError);

    const { result } = renderHook(() => useCurrentPrice());

    await act(async () => {
      await result.current.fetchCurrentPrice({
        flyFrom: 'INVALID',
        flyTo: 'INVALID',
        dateFrom: '2024-10-11T00:00:00.000Z',
        adults: 1,
        children: 0,
        currency: 'USD',
        maxStopovers: 0
      });
    });

    expect(result.current.error).toBe('API connection failed');
    expect(result.current.price).toBe(null);
    expect(result.current.deepLink).toBe(null);
  });

  it('should allow refresh when parameters change', () => {
    const { result } = renderHook(() => useCurrentPrice());

    // Initially can refresh
    expect(result.current.canRefresh).toBe(true);

    act(() => {
      result.current.markParametersChanged();
    });

    expect(result.current.canRefresh).toBe(true);
  });

  it('should clear price and reset state correctly', () => {
    const { result } = renderHook(() => useCurrentPrice());

    // Set some state first
    act(() => {
      result.current.clearPrice();
    });

    expect(result.current.price).toBe(null);
    expect(result.current.currency).toBe(null);
    expect(result.current.deepLink).toBe(null);
    expect(result.current.error).toBe(null);
    expect(result.current.canRefresh).toBe(true);
  });

  it('should prevent duplicate API calls when parameters unchanged', async () => {
    const mockResult = {
      success: true,
      price: 300,
      currency: 'SEK',
      deepLink: 'https://kiwi.com/duplicate-test'
    };

    mockMutateAsync.mockResolvedValue(mockResult);

    const { result } = renderHook(() => useCurrentPrice());

    const params = {
      flyFrom: 'ARN',
      flyTo: 'CPH',
      dateFrom: '2024-11-01T00:00:00.000Z',
      dateTo: '2024-11-08T00:00:00.000Z',
      adults: 1,
      children: 0,
      currency: 'SEK',
      maxStopovers: 1
    };

    // First call should work
    await act(async () => {
      await result.current.fetchCurrentPrice(params);
    });

    expect(mockMutateAsync).toHaveBeenCalledTimes(1);

    // Second call with same parameters should be skipped (unless forced)
    await act(async () => {
      await result.current.fetchCurrentPrice(params);
    });

    expect(mockMutateAsync).toHaveBeenCalledTimes(1); // Still only called once

    // Force refresh should work
    await act(async () => {
      await result.current.fetchCurrentPrice(params, undefined, true);
    });

    expect(mockMutateAsync).toHaveBeenCalledTimes(2); // Now called twice
  });
});