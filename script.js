document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.querySelector("[data-copy-email]");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-copy-email");
    if (!email) return;

    const oldText = copyBtn.textContent;

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
    } catch (err) {
      const tempInput = document.createElement("textarea");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      copyBtn.textContent = "Copied!";
    }

    setTimeout(() => {
      copyBtn.textContent = oldText;
    }, 1800);
  });
});
