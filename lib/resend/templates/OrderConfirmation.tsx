import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

export interface OrderConfirmationEmailProps {
  customer_name: string;
  order_number: string;
  purchase_date: string;
  download_links: { font_name: string; link: string }[];
  /**
   * Absolute URL where the email header image is hosted.
   * Required because email clients cannot resolve relative paths.
   */
  header_image_url: string;
}

const main: React.CSSProperties = {
  backgroundColor: "#f6f4ed",
  color: "#000000",
  fontFamily: "arial, helvetica, sans-serif",
  fontSize: "14px",
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  backgroundColor: "#f6f4ed",
  width: "600px",
  maxWidth: "100%",
  padding: 0,
  margin: "0 auto",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: 1.25,
  margin: "0 0 12px",
};

const sectionPadding: React.CSSProperties = {
  padding: "16px",
};

const linkStyle: React.CSSProperties = {
  color: "#1188E6",
  textDecoration: "underline",
};

const listStyle: React.CSSProperties = {
  margin: "0 0 12px",
  paddingLeft: "20px",
};

export function OrderConfirmationEmail({
  customer_name,
  order_number,
  purchase_date,
  download_links,
  header_image_url,
}: OrderConfirmationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your Fonts are Ready to Download</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={{ padding: 0 }}>
            <Img
              src={header_image_url}
              alt="Library of Narrative Types"
              width="600"
              style={{
                display: "block",
                width: "100%",
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </Section>

          <Section style={sectionPadding}>
            <Text style={paragraph}>Dear {customer_name},</Text>
            <Text style={paragraph}>
              Thank you for your recent purchase from the{" "}
              <strong>Library of Narrative Types</strong>. We&rsquo;re thrilled
              to have you as a customer and are excited for you to start using
              your new fonts.
            </Text>

            <Text style={paragraph}>
              <strong>Order Summary</strong>
            </Text>
            <Text style={paragraph}>
              <strong>Order Number:</strong> {order_number}
              <br />
              <strong>Order Date:</strong> {purchase_date}
              <br />
              <strong>Purchased Products:</strong>
            </Text>
            <ul style={listStyle}>
              {download_links.map((item, idx) => (
                <li key={`summary-${idx}`}>
                  <Link href={item.link} style={linkStyle}>
                    {item.font_name}
                  </Link>
                </li>
              ))}
            </ul>

            <Text style={paragraph}>
              You&apos;ll receive the invoice in a separate email from our
              payment provider, Stripe.
            </Text>

            <Text style={paragraph}>
              <strong>Download Instructions</strong>
            </Text>
            <Text style={paragraph}>
              Your fonts are ready to be downloaded. Please click the link(s)
              below to access your files:
            </Text>
            <ul style={listStyle}>
              {download_links.map((item, idx) => (
                <li key={`download-${idx}`}>
                  <Link href={item.link} style={linkStyle}>
                    {item.font_name}
                  </Link>
                </li>
              ))}
            </ul>

            <Text style={paragraph}>
              <strong>License Agreement</strong>
            </Text>
            <Text style={paragraph}>
              You&apos;ll find your Font License Agreement in the downloaded
              package, which outlines the terms and conditions for using our
              fonts. We recommend reviewing this document to ensure proper use.
            </Text>

            <Text style={paragraph}>
              <strong>Need Help?</strong>
            </Text>
            <Text style={paragraph}>
              If you have any questions or need assistance, feel free to reach
              out to us:
              <br />
              <Link
                href="mailto:libraryofnarrativetypes@gmail.com"
                style={linkStyle}
              >
                libraryofnarrativetypes@gmail.com
              </Link>
            </Text>

            <Text style={paragraph}>
              Thank you for choosing the Library of Narrative Types. We look
              forward to seeing the amazing work you&rsquo;ll create with our
              fonts!
            </Text>

            <Text style={paragraph}>
              Warm regards,
              <br />
              Nóra Békés
            </Text>
          </Section>

          <Hr style={{ borderColor: "#e5e3dc", margin: 0 }} />
        </Container>
      </Body>
    </Html>
  );
}

OrderConfirmationEmail.PreviewProps = {
  customer_name: "Jane Doe",
  order_number: "pi_3Q3x1cAsRZjwPvPZ1xH5y8Fx",
  purchase_date: "October 5, 2023",
  header_image_url:
    "https://libraryofnarrativetypes.com/email/header.jpg",
  download_links: [
    {
      font_name: "Natalia Mono",
      link: "https://libraryofnarrativetypes.com/download/natalia-mono",
    },
    {
      font_name: "Takje",
      link: "https://libraryofnarrativetypes.com/download/takje",
    },
  ],
} satisfies OrderConfirmationEmailProps;

export default OrderConfirmationEmail;
