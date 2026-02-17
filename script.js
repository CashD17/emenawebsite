const contactBtn = document.querySelector(".contact");

const contactSection = document.querySelector(".bottom2"); 

contactBtn.addEventListener("click", () => {
  contactSection.scrollIntoView({ behavior: "smooth" });
});