document.addEventListener("DOMContentLoaded", () => {

  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = "opacity 1.2s ease";
    document.body.style.opacity = 1;
  }, 100);

  document.querySelectorAll('.animated-text').forEach(el => {
    const text = el.innerText;
    el.innerText = "";
    let i = 0;

    const typing = setInterval(() => {
      if (i < text.length) {
        el.innerText += text[i];
        i++;
      } else {
        clearInterval(typing);
      }
    }, 50);
  });

  document.querySelectorAll("button").forEach(btn => {

    btn.style.position = "relative";
    btn.style.overflow = "hidden";

    btn.addEventListener("mouseenter", () => {
      btn.style.boxShadow = "0 0 15px rgba(255,255,255,0.6)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.boxShadow = "none";
    });

    btn.addEventListener("click", (e) => {
      const ripple = document.createElement("span");

      const rect = btn.getBoundingClientRect();
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;

      ripple.style.position = "absolute";
      ripple.style.width = ripple.style.height = "20px";
      ripple.style.background = "rgba(255,255,255,0.6)";
      ripple.style.borderRadius = "50%";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.animation = "ripple 0.6s linear";

      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  document.addEventListener("mousemove", e => {
    document.querySelectorAll(".animated-image").forEach(img => {
      const x = (window.innerWidth / 2 - e.clientX) / 40;
      const y = (window.innerHeight / 2 - e.clientY) / 40;
      img.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

});

function vote() {
  const popup = document.getElementById("thanksPopup");
  if (!popup) return;

  popup.style.display = "block";
  popup.style.opacity = "1";
  popup.style.transform = "scale(1)";

  setTimeout(() => {
    popup.style.opacity = "0";
    popup.style.transform = "scale(0.6)";
  }, 1800);

  setTimeout(() => {
    popup.style.display = "none";
  }, 2300);
}
