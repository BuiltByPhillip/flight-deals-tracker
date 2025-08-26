// app/[slug]/route.ts
import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { short_links } from "~/server/db/schema/short_links";
import { eq } from "drizzle-orm";

export async function GET(
    _req: Request,
    ctx: { params: Promise<{ slug: string }> }   // <- params is a Promise
) {
    const { slug } = await ctx.params;            // <- await it

    const rows = await db
        .select({ url: short_links.original_url })
        .from(short_links)
        .where(eq(short_links.slug, slug))
        .limit(1);

    const row = rows[0];
    if (!row) {
        // fallback if slug not found
        return NextResponse.redirect(new URL("/", _req.url), 302);
    }

    return NextResponse.redirect(row.url, 302);
}