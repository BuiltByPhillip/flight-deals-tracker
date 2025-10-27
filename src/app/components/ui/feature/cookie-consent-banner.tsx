"use client";

import { useState } from 'react';
import { Button } from '~/app/components/ui/core/button';
import { useCookieConsent } from '~/app/hooks/useCookieConsent';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '~/app/components/ui/core/dialog';
import { cn } from '~/lib/utils';
import { Cookie, Settings, X } from 'lucide-react';

export function CookieConsentBanner() {
  const { preferences, hasConsented, acceptAll, acceptEssential, updatePreference, savePreferences } = useCookieConsent();
  const [showPreferences, setShowPreferences] = useState(false);
  const [tempPreferences, setTempPreferences] = useState(preferences);

  // Don't show if user has already consented
  if (hasConsented) return null;

  const handleSavePreferences = () => {
    savePreferences(tempPreferences);
    setShowPreferences(false);
  };

  return (
    <>
      {/* Cookie Consent Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Icon and Text */}
            <div className="flex items-start gap-3 flex-1">
              <Cookie className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-foreground">
                  We use cookies to enhance your experience
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We use essential cookies for authentication and optional analytics cookies to improve our service.
                  You can choose which cookies to accept.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <Button
                    size="sm"
                    onClick={acceptAll}
                    className="text-xs"
                >
                    Accept All
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={acceptEssential}
                    className="text-xs border-1 border-bg"
                >
                    Essential Only
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPreferences(true)}
                    className="text-xs border-1 border-bg"
                >
                    <Settings className="w-3 h-3 mr-1" />
                    Customize
                </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Preferences Dialog */}
      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Cookie className="w-5 h-5" />
              Cookie Preferences
            </DialogTitle>
            <DialogDescription>
              Choose which cookies you'd like to accept. Essential cookies are required for the site to function.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Essential Cookies */}
            <div className="flex items-start justify-between p-3 border border-border rounded-lg bg-muted/20">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-medium">Essential Cookies</h4>
                  <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-0.5 rounded">
                    Required
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Necessary for authentication, security, and basic site functionality.
                </p>
              </div>
              <div className="ml-3">
                <div className="w-8 h-4 bg-green-500 rounded-full flex items-center justify-end px-0.5">
                  <div className="w-3 h-3 bg-white rounded-full shadow"></div>
                </div>
              </div>
            </div>

            {/* Analytics Cookies */}
            <div className="flex items-start justify-between p-3 border border-border rounded-lg">
              <div className="space-y-1 flex-1">
                <h4 className="text-sm font-medium">Analytics Cookies</h4>
                <p className="text-xs text-muted-foreground">
                  Help us understand how visitors interact with our website to improve performance.
                </p>
              </div>
              <button
                onClick={() => setTempPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                className="ml-3"
              >
                <div className={cn(
                  "w-8 h-4 rounded-full transition-colors duration-200 flex items-center px-0.5",
                  tempPreferences.analytics
                    ? "bg-brand justify-end"
                    : "bg-muted justify-start"
                )}>
                  <div className="w-3 h-3 bg-white rounded-full shadow transition-transform duration-200"></div>
                </div>
              </button>
            </div>

            {/* Marketing Cookies (for future use) */}
            <div className="flex items-start justify-between p-3 border border-border rounded-lg opacity-50">
              <div className="space-y-1 flex-1">
                <h4 className="text-sm font-medium">Marketing Cookies</h4>
                <p className="text-xs text-muted-foreground">
                  Used to show you relevant advertisements. (Not currently used)
                </p>
              </div>
              <div className="ml-3">
                <div className="w-8 h-4 bg-muted rounded-full flex items-center justify-start px-0.5">
                  <div className="w-3 h-3 bg-white rounded-full shadow"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <Button
              variant="ghost"
              onClick={() => setShowPreferences(false)}
              className="flex-1 border-1 border-bg"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSavePreferences}
              className="flex-1 bg-brand hover:bg-brand/90"
            >
              Save Preferences
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}