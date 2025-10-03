"use client";

import { useCookieConsent } from "~/app/hooks/useCookieConsent";
import { Button } from "~/app/components/ui/core/button";
import { Cookie, Shield, BarChart, Target } from "lucide-react";

export default function CookiePolicyPage() {
  const { preferences, resetConsent } = useCookieConsent();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Cookie className="w-12 h-12 text-brand" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Cookie Policy</h1>
            <p className="text-muted-foreground text-lg">
              Learn about how we use cookies on Flight Deals Tracker
            </p>
          </div>

          {/* Current Preferences */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Your Current Cookie Preferences</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                <Shield className="w-6 h-6 text-green-500" />
                <div>
                  <h3 className="font-medium">Essential</h3>
                  <p className="text-sm text-muted-foreground">
                    {preferences.essential ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                <BarChart className="w-6 h-6 text-blue-500" />
                <div>
                  <h3 className="font-medium">Analytics</h3>
                  <p className="text-sm text-muted-foreground">
                    {preferences.analytics ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                <Target className="w-6 h-6 text-purple-500" />
                <div>
                  <h3 className="font-medium">Marketing</h3>
                  <p className="text-sm text-muted-foreground">
                    {preferences.marketing ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <Button onClick={resetConsent} variant="outline">
                Change Cookie Preferences
              </Button>
            </div>
          </div>

          {/* Cookie Information */}
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-4">What are cookies?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cookies are small text files that are placed on your computer or mobile device when you visit a website.
                They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Types of cookies we use</h2>

              <div className="space-y-6">
                {/* Essential Cookies */}
                <div className="border border-border rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-semibold">Essential Cookies</h3>
                    <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-1 rounded text-sm">
                      Always Active
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    These cookies are necessary for the website to function and cannot be switched off.
                    They are usually only set in response to actions made by you which amount to a request for services.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-medium">Used for:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>User authentication and login sessions (Clerk)</li>
                      <li>Security and fraud prevention</li>
                      <li>Basic site functionality</li>
                      <li>Remembering your cookie preferences</li>
                    </ul>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="border border-border rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <BarChart className="w-6 h-6 text-blue-500" />
                    <h3 className="text-xl font-semibold">Analytics Cookies</h3>
                    <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded text-sm">
                      Optional
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-medium">Used for:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Understanding how you use our website</li>
                      <li>Measuring website performance and page load times</li>
                      <li>Identifying popular content and features</li>
                      <li>Improving user experience based on usage patterns</li>
                    </ul>
                    <div className="mt-3 p-3 bg-muted rounded text-sm">
                      <strong>Provider:</strong> Vercel Analytics (privacy-focused, GDPR compliant)
                    </div>
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="border border-border rounded-lg p-6 opacity-75">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="w-6 h-6 text-purple-500" />
                    <h3 className="text-xl font-semibold">Marketing Cookies</h3>
                    <span className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm">
                      Not Currently Used
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    We don't currently use marketing cookies, but may in the future to show you relevant advertisements and measure their effectiveness.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Managing your cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You can control and manage cookies in several ways:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Use the cookie preferences button above to change your settings</li>
                <li>Configure your browser settings to block or delete cookies</li>
                <li>Use browser plugins to manage cookies automatically</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
                Please note that blocking essential cookies may prevent you from using certain features of our website,
                including the ability to log in and track flight deals.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about our use of cookies, please contact us through our website.
              </p>
            </section>

            <section className="text-sm text-muted-foreground border-t border-border pt-6">
              <p>Last updated: {new Date().toLocaleDateString()}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}