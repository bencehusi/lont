import { resend } from "./client";
import { OrderConfirmationEmail } from "./templates/OrderConfirmation";

const FROM = "Nora from Library of Narrative Types <order@libraryofnarrativetypes.xyz>";
const REPLY_TO = "libraryofnarrativetypes@gmail.com";
const SUBJECT = "Your Fonts are Ready to Download | Library of Narrative Types";

/**
 * Base URL used to build absolute references to assets served from /public
 * (e.g. the email header image). Email clients cannot resolve relative paths,
 * so this must be a fully-qualified URL.
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://libraryofnarrativetypes.xyz";

export async function SendOrderConfirmation({
  session_id,
  email,
  customer_name,
  order_number,
  purchase_date,
  purchased_products,
  download_links,
}: {
  session_id: string;
  email: string;
  customer_name: string;
  order_number: string;
  purchase_date: string;
  /**
   * Kept for backwards compatibility with the previous SendGrid signature.
   * Currently unused by the React template (download_links is the source of truth).
   */
  purchased_products: string[];
  download_links: { font_name: string; link: string }[];
}) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }

  const { data, error } = await resend.emails.send({
    from: FROM,
    to: email,
    replyTo: REPLY_TO,
    subject: SUBJECT,
    react: OrderConfirmationEmail({
      customer_name,
      order_number,
      purchase_date,
      download_links,
      header_image_url: `${SITE_URL}/email/header.jpg`,
    }),
    headers: {
      "X-Order-Session-Id": session_id,
    },
  });

  if (error) {
    console.error("[resend] Send failed:", JSON.stringify(error));
    throw new Error(
      `Resend send failed: ${error.name ?? "unknown"} - ${error.message ?? "no message"}`,
    );
  }

  console.log(`[resend] Sent email id=${data?.id} to=${email}`);
  return { message: "Email sent", id: data?.id };
}
