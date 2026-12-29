const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.style.colorScheme = saved;
document.getElementById("theme").addEventListener("click", () => {
  const current = root.style.colorScheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.style.colorScheme = next;
  localStorage.setItem("theme", next);
});

// Contact popover
const contactBtn = document.getElementById("contact-btn");
const contactPopover = document.getElementById("contact-popover");
contactBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  contactPopover.classList.toggle("open");
});
document.addEventListener("click", (e) => {
  if (!contactBtn.contains(e.target) && !contactPopover.contains(e.target)) {
    contactPopover.classList.remove("open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    contactPopover.classList.remove("open");
  }
});
