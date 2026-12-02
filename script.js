
// ===== NAVIGATION MENU =====

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuOverlay = document.getElementById("menuOverlay");
const navigationLinks = document.querySelectorAll(".nav-links a");

// Open and close mobile menu
function toggleMenu() {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
  menuOverlay.classList.toggle("show");

  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
}

menuToggle.addEventListener("click", toggleMenu);

// Close menu when overlay is clicked
menuOverlay.addEventListener("click", toggleMenu);

// Close menu after clicking a navigation link
navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");

    // Active navigation link
    navigationLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// Close menu with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Close menu when screen becomes desktop size
window.addEventListener("resize", () => {
  if (window.innerWidth > 850) {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});


// ===== CONTACT FORM =====

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const viewMessagesBtn = document.getElementById("viewMessagesBtn");
const savedMessages = document.getElementById("savedMessages");
const messagesContainer = document.getElementById("messagesContainer");

// Get previously saved messages
let messages = JSON.parse(localStorage.getItem("jiyaMessages")) || [];

// Save contact form data
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newMessage = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim(),
    date: new Date().toLocaleString()
  };

  messages.push(newMessage);

  localStorage.setItem("jiyaMessages", JSON.stringify(messages));

  formStatus.textContent = "Yay! Your message has been saved successfully! 💗";

  contactForm.reset();

  displayMessages();
});

// Display saved messages
function displayMessages() {
  messagesContainer.innerHTML = "";

  if (messages.length === 0) {
    messagesContainer.textContent = "No messages saved yet.";
    return;
  }

  messages.forEach((item) => {
    const messageCard = document.createElement("div");
    messageCard.classList.add("message-card");

    const name = document.createElement("h3");
    name.textContent = item.name;

    const email = document.createElement("p");
    email.textContent = `Email: ${item.email}`;

    const subject = document.createElement("p");
    subject.textContent = `Subject: ${item.subject}`;

    const message = document.createElement("p");
    message.textContent = `Message: ${item.message}`;

    const date = document.createElement("small");
    date.textContent = item.date;

    messageCard.append(name, email, subject, message, date);
    messagesContainer.appendChild(messageCard);
  });
}

// Show or hide saved messages
viewMessagesBtn.addEventListener("click", () => {
  const isHidden = savedMessages.style.display === "none" ||
    savedMessages.style.display === "";

  savedMessages.style.display = isHidden ? "block" : "none";

  viewMessagesBtn.textContent = isHidden
    ? "Hide Saved Messages"
    : "View Saved Messages";

  if (isHidden) {
    displayMessages();
  }
});

// Load saved messages when the page opens
displayMessages();
