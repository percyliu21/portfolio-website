const copyButton = document.querySelector("#copy-email");
const emailLink = document.querySelector("#contact-email");
const status = document.querySelector("#copy-status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;

  copyButton.addEventListener("click", async () => {
    status.textContent = "";

    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "Copy unavailable. Select the email address to copy it.";
    }
  });
}

const themeToggle = document.querySelector("#theme-toggle");
themeToggle.hidden = false;

themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const darkMode = root.dataset.theme !== "dark";

  root.dataset.theme = darkMode ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(darkMode));
});
