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
const backToTopBtn = document.querySelector("[data-back-to-top]");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      backToTopBtn.classList.add("is-visible");
    } else {
      backToTopBtn.classList.remove("is-visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
window.addEventListener("scroll", () => {
  const img = document.querySelector(".hero-image img");
  if (!img) return;
  const offset = Math.min(window.scrollY * 0.15, 60);
  img.style.transform = translateY(${offset}px);
});
document.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.querySelector(".hero-content");
  const heroVideo = document.getElementById("heroVideo");

  if (heroContent) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        heroContent.classList.add("visible");
      }, 150);
    });
  }

  if (heroVideo) {
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // يبقى poster ظاهراً إذا منع المتصفح التشغيل التلقائي
      });
    }
  }
});
