// ── PAYSTACK CONFIGURATION ──
const PAYSTACK_PUBLIC_KEY = "pk_test_3ff9479c04ca14cc6edc4777f29ab593ae71a9d0"; // paystack public key

// ── MAIN PAYMENT FUNCTION ──
// Called when guest clicks "Make Payment"
window.initiatePaystackPayment = function (paymentDetails) {
  // paymentDetails comes from your checkout page
  // it contains: email, amount, firstName, lastName, bookingRef

  const handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,

    // Guest email — Paystack sends receipt here
    email: paymentDetails.email,

    // Amount MUST be in kobo (multiply naira by 100)
    // e.g. ₦180,000 = 18,000,000 kobo
    amount: paymentDetails.amount * 100,

    currency: "NGN",

    // Your booking reference — shows on Paystack dashboard
    ref: paymentDetails.bookingRef,

    metadata: {
      custom_fields: [
        {
          display_name: "Guest Name",
          variable_name: "guest_name",
          value: paymentDetails.firstName + " " + paymentDetails.lastName,
        },
        {
          display_name: "Room",
          variable_name: "room",
          value: paymentDetails.roomName,
        },
        {
          display_name: "Check-in",
          variable_name: "checkin",
          value: paymentDetails.checkin,
        },
        {
          display_name: "Check-out",
          variable_name: "checkout",
          value: paymentDetails.checkout,
        },
      ],
    },

    // ── PAYMENT SUCCESSFUL ──
    callback: function (response) {
      console.log("✅ Payment successful:", response);
      // response.reference is the payment reference from Paystack
      // Call the function on your checkout page to finish the booking
      window.onPaymentSuccess(response.reference);
    },

    // ── GUEST CLOSED POPUP WITHOUT PAYING ──
    onClose: function () {
      console.log("Payment popup closed");
      window.onPaymentClosed();
    },
  });

  // Open the Paystack popup
  handler.openIframe();
};
