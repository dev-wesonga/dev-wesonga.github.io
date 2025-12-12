// Set current year
const year = new Date().getFullYear();
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = year;
}

// Cursor light effect
const cursorLight = document.getElementById("cursor-light");
let timeout;
document.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  cursorLight.style.setProperty("--x", `${x}px`);
  cursorLight.style.setProperty("--y", `${y}px`);
  cursorLight.style.opacity = "1";

  clearTimeout(timeout);
  timeout = setTimeout(() => {
    cursorLight.style.opacity = "0";
  }, 3000);
});

// Active navigation link highlighting
const navLinks = document.querySelectorAll(".nav-link");
const sections = ["home", "aboutMe", "projects", "contact"].map((id) =>
  document.getElementById(id)
);

function setActiveNav() {
  const scrollPos = window.scrollY + 160; // adjust for sticky navbar
  sections.forEach((section, idx) => {
    if (!section) return;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach((link) =>
        link.classList.remove("border-b-2", "border-teal-400")
      );
      if (navLinks[idx])
        navLinks[idx].classList.add("border-b-2", "border-teal-400");
    }
  });
}

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);

// Social icon hover effect
const socialLinks = document.querySelectorAll(".social-link");

socialLinks.forEach((link) => {
  const icon = link.querySelector("i");

  link.addEventListener("mouseenter", () => {
    icon.classList.remove("text-gray-400");
    icon.classList.add("text-teal-400");
  });

  link.addEventListener("mouseleave", () => {
    icon.classList.remove("text-teal-400");
    icon.classList.add("text-gray-400");
  });
});

//  Send the email using EmailJS

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const msg = document.querySelector(".form-message");
  const submitButton = form.querySelector(".btn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitButton.disabled = true;
    document.querySelector(".loader").classList.add("show");

    // Collect form data
    const params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };
    const serviceID = "service_x0yxb6m";
    const templateID = "template_6l1pvtp";

    (function () {
      emailjs.init("0BboHPygkAwIIM3IU");
    })();

    emailjs
      .send(serviceID, templateID, params)
      .then(function (response) {
        console.log("Email sent successfully!", response);

        form.reset();
        document.querySelector(".loader").classList.remove("show");
        msg.innerHTML = "";
        msg.innerHTML +=
          "<span class='success-msg'>Your message has been sent successfully</span>";
        msg.classList.add("show");
        setTimeout(() => msg.classList.remove("show"), 2000);
        submitButton.disabled = false;
      })
      .catch(function (error) {
        console.error("Email sending failed:", error);
        document.querySelector(".loader").classList.remove("show");

        msg.innerHTML = "";
        msg.innerHTML += "<span class='success-msg'>Email Failed</span>";
        msg.classList.add("show");
        setTimeout(() => msg.classList.remove("show"), 2000);
        submitButton.disabled = false;
      });
  });
});

// typewriter effect
const roles = ["Software Engineer", "Malware Analyst"];
let i = 0,
  j = 0,
  deleting = false;
const typewriterEl = document.getElementById("typewriter");

function typeWriter() {
  const current = roles[i];
  if (!deleting) {
    typewriterEl.textContent = current.substring(0, j + 1);
    j++;
    if (j === current.length) {
      deleting = true;
      setTimeout(typeWriter, 1500);
      return;
    }
  } else {
    typewriterEl.textContent = current.substring(0, j - 1);
    j--;
    if (j === 0) {
      deleting = false;
      i = (i + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, deleting ? 100 : 150);
}

typeWriter();
