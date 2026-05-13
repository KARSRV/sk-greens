import React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
} from "@react-email/components";

export default function InvoiceEmail({ customerName, items, address, total }) {
  return (
    <Html>
      <Head />
      <Body
        style={{
          fontFamily: "Arial, sans-serif",
          background: "#f6f9fc",
          padding: "20px",
        }}
      >
        <Container
          style={{
            background: "#ffffff",
            borderRadius: "12px",
            padding: "30px",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <Heading style={{ color: "#2e7d32" }}>SK Fresh Order Invoice</Heading>

          <Text>Hello {customerName},</Text>

          <Text>Thank you for shopping with SK Fresh.</Text>

          <Text style={{ whiteSpace: "pre-line" }}>{items}</Text>

          <Text>
            Delivery Address:
            <br />
            {address}
          </Text>

          <Text>Total Amount: ₹{total}</Text>

          <Text>
            Your fresh groceries are on their way and will arrive in about 30
            minutes.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
