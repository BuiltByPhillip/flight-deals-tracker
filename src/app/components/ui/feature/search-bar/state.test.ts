import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { useSearchBarState } from './state';

// Mock the useUserCurrency hook
vi.mock('~/app/hooks/useUserCurrency', () => ({
  useUserCurrency: vi.fn(),
}));

// Mock other dependencies
vi.mock('@clerk/nextjs', () => ({
  useUser: vi.fn(() => ({ isSignedIn: true })),
}));

vi.mock('~/trpc/react', () => ({
  api: {
    useUtils: vi.fn(() => ({
      flightTrackers: {
        getCards: {
          invalidate: vi.fn(),
        },
      },
    })),
    flightTrackers: {
      create: {
        useMutation: vi.fn(() => ({
          mutate: vi.fn(),
          mutateAsync: vi.fn(),
        })),
      },
    },
  },
}));

vi.mock('~/app/hooks/useActiveSection', () => ({
  useActiveSection: vi.fn(() => ({
    activeSection: null,
    toggleSection: vi.fn(),
    clearSection: vi.fn(),
  })),
}));

// Import the mocked useUserCurrency
import { useUserCurrency } from '~/app/hooks/useUserCurrency';

const mockUseUserCurrency = useUserCurrency as any;

describe('useSearchBarState Currency Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with USD as default currency', () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result } = renderHook(() => useSearchBarState());

    expect(result.current.currency).toBe('USD');
  });

  it('should update to detected currency when loading completes', async () => {
    // Start with loading state
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result, rerender } = renderHook(() => useSearchBarState());

    expect(result.current.currency).toBe('USD');

    // Simulate currency detection completing
    mockUseUserCurrency.mockReturnValue({
      currency: 'DKK',
      isLoading: false,
      error: null,
    });

    rerender();

    await waitFor(() => {
      expect(result.current.currency).toBe('DKK');
    });
  });

  it('should not update currency if user has manually changed it', async () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result, rerender } = renderHook(() => useSearchBarState());

    // User manually changes currency
    act(() => {
      result.current.setCurrency('EUR');
    });

    expect(result.current.currency).toBe('EUR');

    // Currency detection completes with different currency
    mockUseUserCurrency.mockReturnValue({
      currency: 'DKK',
      isLoading: false,
      error: null,
    });

    rerender();

    // Should not change because user modified it
    await waitFor(() => {
      expect(result.current.currency).toBe('EUR');
    });
  });

  it('should update to EUR when detected for Germany', async () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result, rerender } = renderHook(() => useSearchBarState());

    expect(result.current.currency).toBe('USD');

    mockUseUserCurrency.mockReturnValue({
      currency: 'EUR',
      isLoading: false,
      error: null,
    });

    rerender();

    await waitFor(() => {
      expect(result.current.currency).toBe('EUR');
    });
  });

  it('should update to GBP when detected for UK', async () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result, rerender } = renderHook(() => useSearchBarState());

    expect(result.current.currency).toBe('USD');

    mockUseUserCurrency.mockReturnValue({
      currency: 'GBP',
      isLoading: false,
      error: null,
    });

    rerender();

    await waitFor(() => {
      expect(result.current.currency).toBe('GBP');
    });
  });

  it('should reset currency to detected currency on state reset', () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'DKK',
      isLoading: false,
      error: null,
    });

    const { result } = renderHook(() => useSearchBarState());

    // User changes currency
    act(() => {
      result.current.setCurrency('EUR');
    });

    expect(result.current.currency).toBe('EUR');

    // Reset state
    act(() => {
      result.current.resetSearchState();
    });

    expect(result.current.currency).toBe('DKK'); // Should use detected currency
  });

  it('should reset currency to USD if no detected currency available', () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: false,
      error: 'Failed to detect location',
    });

    const { result } = renderHook(() => useSearchBarState());

    // User changes currency
    act(() => {
      result.current.setCurrency('EUR');
    });

    expect(result.current.currency).toBe('EUR');

    // Reset state
    act(() => {
      result.current.resetSearchState();
    });

    expect(result.current.currency).toBe('USD'); // Should fallback to USD
  });

  it('should handle currency changes after detection completes', async () => {
    // Start with loading
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: true,
      error: null,
    });

    const { result, rerender } = renderHook(() => useSearchBarState());

    // Detection completes
    mockUseUserCurrency.mockReturnValue({
      currency: 'DKK',
      isLoading: false,
      error: null,
    });

    rerender();

    await waitFor(() => {
      expect(result.current.currency).toBe('DKK');
    });

    // User manually changes it
    act(() => {
      result.current.setCurrency('GBP');
    });

    expect(result.current.currency).toBe('GBP');

    // Further detections should not override user choice
    mockUseUserCurrency.mockReturnValue({
      currency: 'EUR',
      isLoading: false,
      error: null,
    });

    rerender();

    // Should remain as user's choice
    expect(result.current.currency).toBe('GBP');
  });

  it('should handle detection error gracefully', async () => {
    mockUseUserCurrency.mockReturnValue({
      currency: 'USD',
      isLoading: false,
      error: 'Network error',
    });

    const { result } = renderHook(() => useSearchBarState());

    expect(result.current.currency).toBe('USD');

    // Should still allow manual currency changes
    act(() => {
      result.current.setCurrency('EUR');
    });

    expect(result.current.currency).toBe('EUR');
  });
});