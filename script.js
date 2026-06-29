// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Theme Changer
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});

// Button Interaction
const introBtn = document.getElementById("introBtn");

introBtn.addEventListener("click", () => {
  alert("Welcome to my interactive personal portfolio!");
});

// Show / Hide About Content
const showMoreBtn = document.getElementById("showMoreBtn");
const moreAbout = document.getElementById("moreAbout");

showMoreBtn.addEventListener("click", () => {
  if (moreAbout.style.display === "block") {
    moreAbout.style.display = "none";
    showMoreBtn.textContent = "Show More";
  } else {
    moreAbout.style.display = "block";
    showMoreBtn.textContent = "Show Less";
  }
});

// Dynamic Text
const dynamicText = document.getElementById("dynamicText");

const titles = [
  "Future Web Developer",
  "Creative IT Student",
  "Aspiring Full-Stack Developer",
  "Problem Solver"
];

let titleIndex = 0;

setInterval(() => {
  titleIndex++;

  if (titleIndex >= titles.length) {
    titleIndex = 0;
  }

  dynamicText.textContent = titles[titleIndex];
}, 2500);

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill out all fields.";
    formMessage.style.color = "crimson";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "crimson";
    return;
  }

  formMessage.textContent = "Message sent successfully!";
  formMessage.style.color = "green";

  alert("Thank you, " + name + "! Your message has been submitted.");

  contactForm.reset();
});

// Close mobile menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});