import Link from "next/link";

export default function UnderConstructionPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="max-w-md mx-auto text-center space-y-6 px-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold text-foreground">
            Under Construction
          </h1>
          <p className="text-muted-foreground">
            We are currently working on building this page. Please check back soon!
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}