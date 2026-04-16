// ── EMAILJS CONFIGURATION ──
const EMAIL_CONFIG = {
  publicKey: "HJTBFQ2MSthr01E25", // ← your EmailJS public key
  serviceId: "service_knws89s", // ← your EmailJS service ID
  templateId: "template_ogb037y", // ← your EmailJS template ID
};

// ── INITIALIZE EMAILJS ──
emailjs.init(EMAIL_CONFIG.publicKey);

// ── SEND BOOKING CONFIRMATION EMAIL ──
window.sendBookingConfirmation = async function (bookingData) {
  try {
    console.log("📧 Sending confirmation email to:", bookingData.guestEmail);

    const templateParams = {
      guest_name: bookingData.guestName,
      guest_email: bookingData.guestEmail,
      guest_phone: bookingData.guestPhone,
      booking_ref: bookingData.bookingRef,
      room_name: bookingData.roomName,
      checkin: bookingData.checkin,
      checkout: bookingData.checkout,
      total_nights: bookingData.totalNights,
      total_amount: "₦" + bookingData.totalAmount.toLocaleString(),
      guests: bookingData.guests,
      nationality: bookingData.nationality,
      paystack_ref: bookingData.paystackRef,
      to_email: bookingData.guestEmail, // EmailJS sends to this address
    };

    const response = await emailjs.send(
      EMAIL_CONFIG.serviceId,
      EMAIL_CONFIG.templateId,
      templateParams,
    );

    console.log("✅ Email sent successfully:", response.status);
    return true;
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    return false;
  }
};
