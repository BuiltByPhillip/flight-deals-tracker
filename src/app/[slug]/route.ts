// src/app/[slug]/route.ts
import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { short_links } from "~/server/db/schema/short_links";
import { eq } from "drizzle-orm";

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
    const { slug } = await ctx.params;

    const [row] = await db
        .select({ url: short_links.original_url })
        .from(short_links)
        .where(eq(short_links.slug, slug))
        .limit(1);

    if (!row) {
        return NextResponse.redirect(new URL("/", req.url), 302);
    }

    return NextResponse.redirect(row.url, 302);
}
