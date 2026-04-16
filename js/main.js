// ─── NAVBAR SCROLL ───
const nav = document.querySelector("nav");
if (nav) {
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 80);
  });
}

// ─── HAMBURGER MENU ───
const hamburger = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".mobile-nav");
if (hamburger && mobileNav) {
  hamburger.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
    const spans = hamburger.querySelectorAll("span");
    if (mobileNav.classList.contains("open")) {
      spans[0].style.transform = "rotate(45deg) translate(4px, 4px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(4px, -4px)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    }
  });
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      const spans = hamburger.querySelectorAll("span");
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    });
  });
}

// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

revealEls.forEach((el) => revealObserver.observe(el));

// ─── TESTIMONIAL TABS ───
const testiCards = document.querySelectorAll(".testi-card");
const testiFeatured = document.querySelector(".testi-featured-text");
const testiAuthorEl = document.querySelector(".testi-featured-author-name");
const testiAvatarEl = document.querySelector(".testi-avatar");

const testimonials = [
  {
    text: "Aura Suites redefined my idea of luxury. The attention to detail, the warm Nigerian hospitality wrapped in world-class refinement — I've stayed in hotels across four continents, but this was different.",
    author: "Amaka Obi",
    initials: "AO",
  },
  {
    text: "From the moment we arrived, we felt like royalty. The suite was immaculate, the restaurant had dishes that reminded me of home but elevated to another level entirely.",
    author: "Emeka Adeyemi",
    initials: "EA",
  },
  {
    text: "The gym and spa facilities are outstanding. I didn't expect to maintain my workout routine while traveling but Aura Suites made it not just possible, but enjoyable.",
    author: "Fatima Bello",
    initials: "FB",
  },
];

if (testiCards.length) {
  testiCards.forEach((card, i) => {
    card.addEventListener("click", () => {
      testiCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      if (testiFeatured && testimonials[i]) {
        testiFeatured.textContent = `"${testimonials[i].text}"`;
      }
      if (testiAuthorEl && testimonials[i]) {
        testiAuthorEl.textContent = testimonials[i].author;
      }
      if (testiAvatarEl && testimonials[i]) {
        testiAvatarEl.textContent = testimonials[i].initials;
      }
    });
  });
}

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ─── SCROLL LINE HERO ───
const scrollIndicator = document.querySelector(".hero-scroll");
if (scrollIndicator) {
  scrollIndicator.addEventListener("click", () => {
    const next =
      document.querySelector(".stats-strip") ||
      document.querySelector("section");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  });
}

// ─── ACTIVE NAV LINK ───
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a, .mobile-nav a").forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (
    linkPage === currentPage ||
    (currentPage === "" && linkPage === "index.html")
  ) {
    link.style.color = "var(--gold)";
  }
});

console.log(
  "%c✦ AURA SUITES HOTELS ✦",
  "color: #C9A84C; font-size: 20px; font-weight: bold; letter-spacing: 4px;",
);

// handle booking
document.addEventListener("DOMContentLoaded", function () {
  const submitBtn = document.getElementById("submit-booking-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", handleBooking);
  }
});

async function handleBooking() {
  const firstName = document
    .querySelector('input[placeholder="John"]')
    .value.trim();
  const lastName = document
    .querySelector('input[placeholder="Doe"]')
    .value.trim();
  const email = document.querySelector('input[type="email"]').value.trim();
  const phone = document.querySelector('input[type="tel"]').value.trim();
  const checkin = document.querySelectorAll('input[type="date"]')[0].value;
  const checkout = document.querySelectorAll('input[type="date"]')[1].value;
  const roomType = document.querySelector("select").value;
  const guests = document.querySelectorAll("select")[1].value;
  const requests = document.querySelector("textarea").value.trim();

  if (!firstName || !email || !phone || !checkin || !checkout) {
    alert("Please fill in your name, email, phone and dates.");
    return;
  }

  const guestData = {
    firstName,
    lastName,
    email,
    phone,
    checkin,
    checkout,
    roomType,
    guests,
    requests,
  };

  const submitBtn = document.getElementById("submit-booking-btn");
  submitBtn.textContent = "Saving...";
  submitBtn.disabled = true;

  try {
    // Firebase is on window — no import needed
    if (typeof window.saveBookingToFirebase === "function") {
      const bookingId = await window.saveBookingToFirebase(guestData);
      guestData.bookingId = bookingId;
    }

    localStorage.setItem("aura_guest_data", JSON.stringify(guestData));

    const roomMap = {
      "Presidential Suite": "presidential",
      "Executive Suite": "executive",
      "Deluxe King Room": "deluxe",
      "Deluxe Twin Room": "deluxe",
      "Classic King Room": "classic",
      "Classic Twin Room": "classic",
    };

    const roomParam = roomMap[roomType] || "presidential";
    window.location.href = "checkout.html?room=" + roomParam;
  } catch (err) {
    alert("Something went wrong. Please try again.");
    submitBtn.textContent = "Submit Reservation Request";
    submitBtn.disabled = false;
  }
}