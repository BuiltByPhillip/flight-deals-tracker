import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCookieConsent } from './useCookieConsent';

// Mock localStorage
const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

describe('useCookieConsent Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with default preferences when no stored data', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: false,
      marketing: false,
    });
    expect(result.current.hasConsented).toBe(false);
  });

  it('should load stored preferences', () => {
    const storedData = {
      version: '1.0',
      preferences: {
        essential: true,
        analytics: true,
        marketing: false,
      },
      timestamp: new Date().toISOString(),
    };

    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(storedData));

    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.preferences).toEqual(storedData.preferences);
    expect(result.current.hasConsented).toBe(true);
  });

  it('should accept all cookies', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptAll();
    });

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: true,
      marketing: true,
    });
    expect(result.current.hasConsented).toBe(true);
    expect(mockLocalStorage.setItem).toHaveBeenCalled();
  });

  it('should accept only essential cookies', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptEssential();
    });

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: false,
      marketing: false,
    });
    expect(result.current.hasConsented).toBe(true);
    expect(mockLocalStorage.setItem).toHaveBeenCalled();
  });

  it('should update individual preferences', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.updatePreference('analytics', true);
    });

    expect(result.current.preferences.analytics).toBe(true);
    expect(result.current.hasConsented).toBe(true);
  });

  it('should not allow disabling essential cookies', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.updatePreference('essential', false);
    });

    // Essential should remain true
    expect(result.current.preferences.essential).toBe(true);
  });

  it('should reset consent', () => {
    const storedData = {
      version: '1.0',
      preferences: {
        essential: true,
        analytics: true,
        marketing: true,
      },
    };

    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(storedData));

    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.resetConsent();
    });

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: false,
      marketing: false,
    });
    expect(result.current.hasConsented).toBe(false);
    expect(mockLocalStorage.removeItem).toHaveBeenCalled();
  });

  it('should handle invalid stored data gracefully', () => {
    mockLocalStorage.getItem.mockReturnValue('invalid-json');

    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: false,
      marketing: false,
    });
    expect(result.current.hasConsented).toBe(false);
  });

  it('should handle localStorage errors gracefully', () => {
    mockLocalStorage.getItem.mockImplementation(() => {
      throw new Error('localStorage error');
    });

    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.preferences).toEqual({
      essential: true,
      analytics: false,
      marketing: false,
    });
    expect(result.current.hasConsented).toBe(false);
  });
});