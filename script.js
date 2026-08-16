
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#mainNav");

if (menuBtn) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
}

const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(link => {
  if (link.getAttribute("href") === current) link.classList.add("active");
});

document.querySelectorAll(".js-register").forEach(button => {
  button.addEventListener("click", () => {
    alert("Registration form can be connected here. Replace this message with your Google Form or backend link.");
  });
});

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you! Your message form is ready to be connected to an email service or backend.");
    contactForm.reset();
  });
}
