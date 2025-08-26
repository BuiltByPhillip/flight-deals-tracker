// app/[slug]/route.ts
import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { short_links } from "~/server/db/schema/short_links";
import { eq } from "drizzle-orm";

export async function GET(req: Request, { params }: { params: { slug: string } }) {
    const { slug } = params;

    // look up the slug in your DB
    const rows = await db
        .select({ url: short_links.original_url })
        .from(short_links)
        .where(eq(short_links.slug, slug))
        .limit(1);

    if (rows.length === 0) {
        // slug not found → fallback (404 or redirect home)
        return NextResponse.redirect(new URL("/", req.url), 302);
    }

    // redirect to the original URL
    return NextResponse.redirect(rows[0]!.url, 302);
}
