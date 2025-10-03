"use client";

import { Analytics } from "@vercel/analytics/next";
import { useCookieConsent } from "~/app/hooks/useCookieConsent";

export function ConditionalAnalytics() {
  const { preferences, hasConsented, isLoading } = useCookieConsent();

  // Don't render analytics if:
  // - Still loading preferences
  // - User hasn't consented yet
  // - User has explicitly declined analytics
  if (isLoading || !hasConsented || !preferences.analytics) {
    return null;
  }

  return <Analytics />;
}