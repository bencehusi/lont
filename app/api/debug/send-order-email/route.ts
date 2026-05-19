import { NextRequest, NextResponse } from "next/server";

import { SendOrderConfirmation } from "@/lib/resend";

/**
 * Dev-only endpoint to verify the Resend integration in isolation
 * (no Stripe webhook required).
 *
 * Usage:
 *   curl -X POST 'http://localhost:3000/api/debug/send-order-email?to=you@example.com'
 *
 * Returns 404 in production so it can't be hit on the live site.
 */
export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const to = req.nextUrl.searchParams.get("to");
  if (!to) {
    return NextResponse.json(
      { error: "Missing ?to= query parameter (recipient email)" },
      { status: 400 },
    );
  }

  try {
    const result = await SendOrderConfirmation({
      session_id: "cs_debug_local_test",
      email: to,
      customer_name: "Debug Tester",
      order_number: "pi_debug_local_test",
      purchase_date: new Date().toLocaleDateString(),
      purchased_products: ["Natalia Mono", "Takje"],
      download_links: [
        {
          font_name: "Natalia Mono",
          link: "https://libraryofnarrativetypes.xyz/download/natalia-mono",
        },
        {
          font_name: "Takje",
          link: "https://libraryofnarrativetypes.xyz/download/takje",
        },
      ],
    });
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[debug/send-order-email] failed:", error);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
