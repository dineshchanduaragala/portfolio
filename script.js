const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");
const topBtn = document.querySelector("#top-btn");
const resumeBtn = document.querySelector("#resume-btn");
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");
const formStatus = document.querySelector("#form-status");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (topBtn) {
  const toggleTopButton = () => {
    topBtn.classList.toggle("visible", window.scrollY > 300);
  };
  window.addEventListener("scroll", toggleTopButton, { passive: true });
  toggleTopButton();
}

if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    window.print();
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      formStatus.textContent = "Please enter your name.";
      formStatus.className = "form-status error";
      nameInput?.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      emailInput?.focus();
      return;
    }

    if (!message) {
      formStatus.textContent = "Please enter your message.";
      formStatus.className = "form-status error";
      messageInput?.focus();
      return;
    }

    formStatus.textContent = `Thank you, ${name}! Your message has been sent.`;
    formStatus.className = "form-status success";
    contactForm.reset();
  });
}
