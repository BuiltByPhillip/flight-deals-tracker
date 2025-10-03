import { useState, useEffect, useCallback } from 'react';

export type CookiePreferences = {
  essential: boolean; // Always true, can't be disabled
  analytics: boolean;
  marketing: boolean; // For future use
};

const COOKIE_CONSENT_KEY = 'cookie-consent-preferences';
const COOKIE_CONSENT_VERSION = '1.0';

export function useCookieConsent() {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always enabled
    analytics: false, // Default to false for GDPR compliance
    marketing: false,
  });

  const [hasConsented, setHasConsented] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Check if version matches to handle future updates
        if (parsed.version === COOKIE_CONSENT_VERSION) {
          setPreferences(parsed.preferences);
          setHasConsented(true);
        }
      }
    } catch (error) {
      console.warn('Failed to load cookie preferences:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save preferences to localStorage
  const savePreferences = useCallback((newPreferences: CookiePreferences) => {
    const dataToStore = {
      version: COOKIE_CONSENT_VERSION,
      preferences: newPreferences,
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(dataToStore));
      setPreferences(newPreferences);
      setHasConsented(true);
    } catch (error) {
      console.error('Failed to save cookie preferences:', error);
    }
  }, []);

  // Accept all cookies
  const acceptAll = useCallback(() => {
    const allAccepted: CookiePreferences = {
      essential: true,
      analytics: true,
      marketing: true,
    };
    savePreferences(allAccepted);
  }, [savePreferences]);

  // Accept only essential cookies
  const acceptEssential = useCallback(() => {
    const essentialOnly: CookiePreferences = {
      essential: true,
      analytics: false,
      marketing: false,
    };
    savePreferences(essentialOnly);
  }, [savePreferences]);

  // Update specific preference
  const updatePreference = useCallback((key: keyof CookiePreferences, value: boolean) => {
    if (key === 'essential') return; // Essential cookies cannot be disabled

    const newPreferences = {
      ...preferences,
      [key]: value,
    };
    savePreferences(newPreferences);
  }, [preferences, savePreferences]);

  // Reset consent (for testing or user request)
  const resetConsent = useCallback(() => {
    try {
      localStorage.removeItem(COOKIE_CONSENT_KEY);
      setPreferences({
        essential: true,
        analytics: false,
        marketing: false,
      });
      setHasConsented(false);
    } catch (error) {
      console.error('Failed to reset cookie preferences:', error);
    }
  }, []);

  return {
    preferences,
    hasConsented,
    isLoading,
    acceptAll,
    acceptEssential,
    updatePreference,
    resetConsent,
    savePreferences,
  };
}