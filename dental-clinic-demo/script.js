// ==========================================
// 1. SLIDE-OUT SIDEBAR DRAWER
// ==========================================
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const sideDrawer = document.getElementById("side-drawer");
const drawerOverlay = document.getElementById("drawer-overlay");

function openMenu() {
  sideDrawer.classList.add("active");
  drawerOverlay.classList.add("active");
}

function closeMenu() {
  sideDrawer.classList.remove("active");
  drawerOverlay.classList.remove("active");
}

menuBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
drawerOverlay.addEventListener("click", closeMenu);

// ==========================================
// 2. AUTO-FILL TREATMENT WHEN CLICKING CARDS
// ==========================================
const selectBtns = document.querySelectorAll(".select-btn");
const treatmentSelect = document.getElementById("treatment-select");

for (let i = 0; i < selectBtns.length; i++) {
  selectBtns[i].addEventListener("click", function () {
    treatmentSelect.selectedIndex = i;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
}

// ==========================================
// 3. APPOINTMENT SLOT CONFIRMATION & RECEIPT
// ==========================================
const nameInput = document.getElementById("patient-name");
const phoneInput = document.getElementById("patient-phone");
const dateInput = document.getElementById("booking-date");
const timeSelect = document.getElementById("time-select");
const bookBtn = document.getElementById("book-btn");
const errorMsg = document.getElementById("booking-error");

const placeholderBox = document.getElementById("receipt-placeholder");
const receiptCard = document.getElementById("receipt-card");

bookBtn.addEventListener("click", function () {
  const patientName = nameInput.value.trim();
  const patientPhone = phoneInput.value.trim();
  const bookingDate = dateInput.value;

  if (patientName === "" || patientPhone === "" || bookingDate === "") {
    errorMsg.textContent = "Please enter your name, phone number, and preferred date.";
    return;
  }

  errorMsg.textContent = "";

  // Generate random 4-digit clinic token
  const randomToken = Math.floor(Math.random() * 9000) + 1000;

  document.getElementById("receipt-token").textContent = "Token #LD-" + randomToken;
  document.getElementById("out-name").textContent = patientName;
  document.getElementById("out-phone").textContent = patientPhone;
  document.getElementById("out-treatment").textContent = treatmentSelect.value;
  document.getElementById("out-datetime").textContent = bookingDate + " at " + timeSelect.value;

  placeholderBox.style.display = "none";
  receiptCard.style.display = "block";
});