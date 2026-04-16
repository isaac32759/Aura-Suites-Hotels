
// ── UPDATE BOOKING STATUS ──
window.confirmBookingInFirebase = async function (bookingId, extraData) {
  try {
    console.log("Updating Firebase doc:", bookingId);
    console.log("Data to save:", extraData);

    const bookingRef = doc(db, "bookings", bookingId);

    await updateDoc(bookingRef, {
      ...extraData,
      confirmedAt: serverTimestamp(),
    });

    console.log("✅ Firebase doc updated successfully");
  } catch (err) {
    console.error("❌ Firebase update error:", err);
    throw err;
  }
};

// firebase correction

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCHZjlgck_8le7eJFAta_Niq9NuetELRjQ",
  authDomain: "aura-suites-hotels.firebaseapp.com",
  projectId: "aura-suites-hotels",
  storageBucket: "aura-suites-hotels.firebasestorage.app",
  messagingSenderId: "324198212615",
  appId: "1:324198212615:web:40800c9a563c235c93b6a2",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Save new booking
window.saveBookingToFirebase = async function (guestData) {
  try {
    const docRef = await addDoc(collection(db, "bookings"), {
      ...guestData,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    console.log("Booking saved, ID:", docRef.id);
    return docRef.id;
  } catch (err) {
    console.error("Firebase save error:", err);
    throw err;
  }
};

// Confirm booking after payment
window.confirmBookingInFirebase = async function (bookingId, extraData) {
  try {
    const bookingRef = doc(db, "bookings", bookingId);
    await updateDoc(bookingRef, {
      ...extraData,
      confirmedAt: serverTimestamp(),
    });
    console.log("✅ Booking updated in Firebase:", bookingId);
  } catch (err) {
    console.error("Firebase confirm error:", err);
  }
};