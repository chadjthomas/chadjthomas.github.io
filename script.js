document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".copy-email").forEach((btn) => {
  const original = btn.textContent;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied ✓";
    } catch {
      window.location.href = "mailto:" + email;
    }
    setTimeout(() => (btn.textContent = original), 2000);
  });
});

const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);
