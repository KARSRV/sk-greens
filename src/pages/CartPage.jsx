import { useState } from "react";
import emailjs from "@emailjs/browser";
import { render } from "@react-email/render";
import InvoiceEmail from "../emails/InvoiceEmail";

function CartPage({
  cart,
  updateQty,
  removeItem,
  cartTotal,
  nav,
  user,
  addToast,
}) {
  const [ordered, setOrdered] = useState(false);
  const [deliveryEmail, setDeliveryEmail] = useState(user?.email || "");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // Final amount after 10% discount
  const finalAmount = Math.round(cartTotal * 0.9);

  // Send invoice using React Email + EmailJS
  const sendBillByEmail = async () => {
    if (!deliveryEmail || !deliveryAddress) {
      addToast("Please enter email and delivery address");
      return;
    }

    try {
      const itemsList = cart
        .map((item) => `${item.name} x ${item.qty} = ₹${item.price * item.qty}`)
        .join("\n");

      const html = await render(
        <InvoiceEmail
          customerName={user?.name || "Customer"}
          items={itemsList}
          address={deliveryAddress}
          total={finalAmount}
        />,
      );

      await emailjs.send(
        "service_al6as3p", // Replace with your EmailJS Service ID
        "template_2hyo73h", // Replace with your EmailJS Template ID
        {
          to_email: deliveryEmail,
          customer_name: user?.name || "Customer",
          items: itemsList,
          delivery_address: deliveryAddress,
          total: finalAmount,
          html_content: html,
        },
        "qcqEBjdbI-RWZToqv", // Replace with your EmailJS Public Key
      );

      addToast("Invoice sent successfully!");
    } catch (error) {
      console.error("Status:", error.status);
      console.error("Text:", error.text);
      console.error(error);
      addToast(`Failed to send invoice: ${error.text}`);
    }
  };

  // Razorpay Payment Function
  const handlePayment = () => {
    if (!user) {
      addToast("Please login to place an order");
      return;
    }

    if (!deliveryEmail || !deliveryAddress) {
      addToast("Please enter email and delivery address");
      return;
    }

    // Check if Razorpay script is loaded
    if (!window.Razorpay) {
      addToast("Payment gateway failed to load");
      return;
    }

    const options = {
      key: "rzp_test_SorzJOV0PPMG2V",
      amount: finalAmount * 100, // Amount in paise
      currency: "INR",
      name: "SK Fresh",
      description: "Fresh Grocery Order",
      image: "/logo192.png",
      handler: async function (response) {
        console.log("Payment Success:", response);
        addToast("Payment successful!");

        // Automatically send invoice after successful payment
        await sendBillByEmail();

        setOrdered(true);
      },
      prefill: {
        name: user?.name || "",
        email: deliveryEmail,
        contact: user?.phone || "",
      },
      notes: {
        delivery_address: deliveryAddress,
      },
      theme: {
        color: "#2e7d32",
      },
      modal: {
        ondismiss: function () {
          addToast("Payment cancelled");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // Order Success Page
  if (ordered) {
    return (
      <div
        style={{
          maxWidth: 600,
          margin: "80px auto",
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        <div className="glass" style={{ borderRadius: 28, padding: 56 }}>
          <div
            style={{
              fontSize: 72,
              marginBottom: 20,
              animation: "float 2s ease-in-out infinite",
            }}
          >
            🎉
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2rem",
              color: "#2e7d32",
              marginBottom: 12,
            }}
          >
            Order Placed!
          </h2>
          <p style={{ color: "#5a7a5a", marginBottom: 28 }}>
            Your fresh groceries are on their way. Expected delivery in 30
            minutes.
          </p>
          <button
            className="btn-primary"
            style={{ padding: "13px 36px", fontSize: 16 }}
            onClick={() => nav("home")}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Empty Cart Page
  if (cart.length === 0) {
    return (
      <div
        style={{
          maxWidth: 600,
          margin: "80px auto",
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        <div className="glass" style={{ borderRadius: 28, padding: 56 }}>
          <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.8rem",
              color: "#2e7d32",
              marginBottom: 12,
            }}
          >
            Your cart is empty
          </h2>
          <p style={{ color: "#9e9e9e", marginBottom: 28 }}>
            Add some fresh produce to get started
          </p>
          <button className="btn-primary" onClick={() => nav("shop")}>
            Start Shopping →
          </button>
        </div>
      </div>
    );
  }

  // Main Cart Page
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "2.5rem",
          color: "#1b5e20",
          marginBottom: 36,
        }}
      >
        Your Cart
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr min(360px,40%)",
          gap: 32,
          alignItems: "start",
        }}
      >
        {/* Cart Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cart.map((item) => (
            <div
              key={item.id}
              className="glass"
              style={{
                borderRadius: 18,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: 72,
                  height: 72,
                  objectFit: "cover",
                  borderRadius: 14,
                }}
              />

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#1a2e1a",
                    marginBottom: 3,
                  }}
                >
                  {item.name}
                </div>

                <div
                  style={{
                    fontSize: 13,
                    color: "#66bb6a",
                    fontWeight: 600,
                  }}
                >
                  {item.category}
                </div>

                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#2e7d32",
                    marginTop: 4,
                  }}
                >
                  ₹{item.price * item.qty}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  className="qty-btn"
                  onClick={() => updateQty(item.id, -1)}
                >
                  −
                </button>

                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 16,
                    minWidth: 24,
                    textAlign: "center",
                  }}
                >
                  {item.qty}
                </span>

                <button
                  className="qty-btn"
                  onClick={() => updateQty(item.id, 1)}
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 18,
                  color: "#e53935",
                  padding: 6,
                  borderRadius: 8,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(229,57,53,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "none";
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div
          className="glass"
          style={{
            borderRadius: 22,
            padding: 28,
            position: "sticky",
            top: 90,
          }}
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.4rem",
              color: "#1b5e20",
              marginBottom: 24,
            }}
          >
            Order Summary
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                color: "#5a7a5a",
              }}
            >
              <span>
                Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)
              </span>
              <span>₹{cartTotal}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                color: "#5a7a5a",
              }}
            >
              <span>Delivery</span>
              <span style={{ color: "#2e7d32", fontWeight: 600 }}>FREE</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                color: "#5a7a5a",
              }}
            >
              <span>Discount (SKFRESH20)</span>
              <span style={{ color: "#e53935" }}>
                −₹{Math.round(cartTotal * 0.1)}
              </span>
            </div>

            <div
              style={{
                height: 1,
                background: "rgba(46,125,50,0.15)",
                margin: "8px 0",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: 16 }}>Total</span>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22,
                  color: "#2e7d32",
                }}
              >
                ₹{finalAmount}
              </span>
            </div>
          </div>

          {/* Email Input */}
          <input
            type="email"
            placeholder="Enter your email"
            value={deliveryEmail}
            onChange={(e) => setDeliveryEmail(e.target.value)}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 12,
              border: "1px solid rgba(46,125,50,0.2)",
              marginBottom: 12,
              fontSize: 14,
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          {/* Address Input */}
          <textarea
            placeholder="Enter delivery address"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            rows={4}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 12,
              border: "1px solid rgba(46,125,50,0.2)",
              marginBottom: 16,
              fontSize: 14,
              outline: "none",
              resize: "vertical",
              boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />

          {/* Payment Button */}
          <button
            className="btn-primary"
            style={{ width: "100%", padding: 16, fontSize: 16 }}
            onClick={handlePayment}
          >
            {user ? "Pay Securely" : "Login to Checkout"}
          </button>

          {/* Manual Send Bill Button */}
          <button
            className="btn-primary"
            style={{
              width: "100%",
              padding: 14,
              fontSize: 15,
              marginTop: 12,
              background: "#ffffff",
              color: "#2e7d32",
              border: "2px solid #2e7d32",
            }}
            onClick={sendBillByEmail}
          >
            Send Bill to Email
          </button>

          <p
            style={{
              textAlign: "center",
              color: "#9e9e9e",
              fontSize: 12,
              marginTop: 14,
            }}
          >
            Secure checkout · 30-min delivery
          </p>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
