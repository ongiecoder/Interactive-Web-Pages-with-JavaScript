// 🌙 Part 1: Event Handling (Dark Mode Toggle)
const toggleModeBtn = document.getElementById("toggle-mode");
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleModeBtn.textContent = 
    document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// 🎮 Part 2: Interactive Elements
// Counter Game
let count = 0;
const countDisplay = document.getElementById("count");
document.getElementById("increment").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});
document.getElementById("decrement").addEventListener("click", () => {
  count--;
  countDisplay.textContent = count;
});
document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});

// Collapsible FAQ
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

// 📋 Part 3: Form Validation
const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const successMsg = document.getElementById("form-success");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop page reload
  let valid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    document.getElementById("name-error").textContent = "Name is required.";
    valid = false;
  } else {
    document.getElementById("name-error").textContent = "";
  }

  // Email validation (simple regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailInput.value.match(emailPattern)) {
    document.getElementById("email-error").textContent = "Enter a valid email.";
    valid = false;
  } else {
    document.getElementById("email-error").textContent = "";
  }

  // Password validation (min 6 chars)
  if (passwordInput.value.length < 6) {
    document.getElementById("password-error").textContent = "Password must be at least 6 characters.";
    valid = false;
  } else {
    document.getElementById("password-error").textContent = "";
  }

  // Success
  if (valid) {
    successMsg.textContent = "✅ Form submitted successfully!";
    form.reset();
  } else {
    successMsg.textContent = "";
  }
});
