import { useState, useEffect } from 'react';

// Mapping of country codes to currencies
const COUNTRY_TO_CURRENCY: Record<string, string> = {
    // USD countries
    'US': 'USD', // United States
    'PR': 'USD', // Puerto Rico
    'VG': 'USD', // British Virgin Islands
    'VI': 'USD', // US Virgin Islands
    'MP': 'USD', // Northern Mariana Islands
    'GU': 'USD', // Guam
    'AS': 'USD', // American Samoa
    'MH': 'USD', // Marshall Islands
    'FM': 'USD', // Micronesia
    'PW': 'USD', // Palau
    'EC': 'USD', // Ecuador
    'SV': 'USD', // El Salvador
    'ZW': 'USD', // Zimbabwe

    // EUR countries
    'DE': 'EUR', // Germany
    'FR': 'EUR', // France
    'IT': 'EUR', // Italy
    'ES': 'EUR', // Spain
    'NL': 'EUR', // Netherlands
    'BE': 'EUR', // Belgium
    'AT': 'EUR', // Austria
    'PT': 'EUR', // Portugal
    'IE': 'EUR', // Ireland
    'GR': 'EUR', // Greece
    'FI': 'EUR', // Finland
    'LU': 'EUR', // Luxembourg
    'SI': 'EUR', // Slovenia
    'SK': 'EUR', // Slovakia
    'EE': 'EUR', // Estonia
    'LV': 'EUR', // Latvia
    'LT': 'EUR', // Lithuania
    'CY': 'EUR', // Cyprus
    'MT': 'EUR', // Malta

    // GBP countries
    'GB': 'GBP', // United Kingdom
    'IM': 'GBP', // Isle of Man
    'JE': 'GBP', // Jersey
    'GG': 'GBP', // Guernsey

    // DKK countries
    'DK': 'DKK', // Denmark
    'FO': 'DKK', // Faroe Islands
    'GL': 'DKK', // Greenland
};

const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'DKK'];

interface LocationData {
    country?: string;
    country_code?: string; // API returns snake_case
    countryCode?: string; // Keep this for compatibility
}

export function useUserCurrency() {
    const [currency, setCurrency] = useState<string>('USD'); // Default to USD
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;

        async function detectUserCurrency() {
            try {
                // Try to get user's location via IP geolocation
                const response = await fetch('https://ipapi.co/json/', {
                    headers: {
                        'Accept': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch location data');
                }

                const data: LocationData = await response.json();

                const countryCode = data.country_code || data.countryCode; // Try both formats
                if (mounted && countryCode) {
                    const countryCodeUpper = countryCode.toUpperCase();
                    const detectedCurrency = COUNTRY_TO_CURRENCY[countryCodeUpper];

                    // Only use detected currency if it's in our supported list
                    if (detectedCurrency && SUPPORTED_CURRENCIES.includes(detectedCurrency)) {
                        setCurrency(detectedCurrency);
                    } else {
                        // Fall back to USD for unsupported currencies
                        setCurrency('USD');
                    }
                }
            } catch (err) {
                if (mounted) {
                    setError(err instanceof Error ? err.message : 'Failed to detect location');
                    // Keep USD as default on error
                    setCurrency('USD');
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        detectUserCurrency();

        return () => {
            mounted = false;
        };
    }, []);

    return {
        currency,
        isLoading,
        error,
    };
}