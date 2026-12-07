
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".primary-nav a");
  const contactForm = document.querySelector("#contact-form");
  const feedback = document.querySelector("#form-feedback");
  const yearElement = document.querySelector("#year");

  // Automatically update the copyright year.
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation.
  function closeMenu() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  function openMenu() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
    primaryNav.classList.add("is-open");
    document.body.classList.add("menu-open");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close the menu when a navigation link is selected.
    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu with the Escape key.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Restore the desktop navigation state when resizing.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // Contact form validation and WhatsApp enquiry.
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      feedback.textContent = "";

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const formData = new FormData(contactForm);

      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const service = String(formData.get("service") || "").trim();
      const message = String(formData.get("message") || "").trim();

      // Basic phone number validation.
      const phonePattern = /^[+\d][\d\s()-]{6,19}$/;

      if (!phonePattern.test(phone)) {
        feedback.textContent =
          "Please enter a valid phone number.";
        document.querySelector("#phone").focus();
        return;
      }

      if (!name || !service || !message) {
        feedback.textContent =
          "Please complete all required fields.";
        return;
      }

      const whatsappMessage = [
        "Hello Za_Fixers Construction,",
        "",
        "I would like to enquire about your services.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service needed: ${service}`,
        "",
        "Job details:",
        message
      ].join("\n");

      const whatsappURL =
        "https://wa.me/27726533741?text=" +
        encodeURIComponent(whatsappMessage);

      // Open WhatsApp. The customer reviews and sends the message.
      const whatsappWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      if (whatsappWindow) {
        feedback.textContent =
          "WhatsApp has been opened. Review your enquiry and press Send.";
      } else {
        feedback.textContent =
          "Your browser blocked the new window. Please call 072 653 3741 instead.";
      }
    });
  }
});
