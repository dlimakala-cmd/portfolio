
document.addEventListener("DOMContentLoaded", () => {
  const copyEmailBtn = document.querySelector("[data-copy-email]");

  if (copyEmailBtn && navigator.clipboard) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-copy-email");
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        const oldLabel = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = oldLabel;
        }, 1800);
      } catch () {}
    });
  }
});
