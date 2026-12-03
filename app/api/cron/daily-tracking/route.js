import { NextResponse } from "next/server";
import { processDailyTracking } from "@/utils/daily-tracking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
    const secret = process.env.CRON_SECRET;

    // Pastikan CRON_SECRET tersedia
    if (!secret) {
        return NextResponse.json(
            { error: "CRON_SECRET is not configured" },
            { status: 500 }
        );
    }

    // Verifikasi permintaan Cron
    const authorization = request.headers.get("authorization");

    if (authorization !== `Bearer ${secret}`) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const result = await processDailyTracking();

        return NextResponse.json({
            success: true,
            message: "Daily tracking processed successfully",
            ...result,
        });
    } catch (error) {
        console.error("Daily tracking cron error:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Daily tracking processing failed",
            },
            { status: 500 }
        );
    }
}