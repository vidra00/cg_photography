(() => {
  const revealTargets = document.querySelectorAll(
    ".studio__about-text, .studio__portrait, .service, .footer__intro, .footer__meta"
  );

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

(() => {
  const carousel = document.querySelector(".portfolio__carousel");

  if (!carousel) {
    return;
  }
  
  const track = carousel.querySelector(".portfolio__track");
  const prev = carousel.querySelector(".portfolio__arrow--prev");
  const next = carousel.querySelector(".portfolio__arrow--next");

  const originalSlides = Array.from(track.children);

  // Duplicate images for seamless infinite looping
  originalSlides.forEach(slide => {
    track.appendChild(slide.cloneNode(true));
  });

  const gap = () => parseFloat(getComputedStyle(track).gap) || 0;

  const sequenceWidth = () => {
    return originalSlides.reduce(
      (total, slide) => total + slide.getBoundingClientRect().width,
      0
    ) + gap() * originalSlides.length;
  };

  let position = 0;
  let speed = 0.45;
  let animationId;
  let lastTime = 0;
  let paused = false;

  function animate(time) {
    if (!lastTime) {
      lastTime = time;
    }

    const delta = Math.min(time - lastTime, 50);
    lastTime = time;

    if (!paused) {
      position += speed * delta / 16.67;

      const width = sequenceWidth();

      if (position >= width) {
        position -= width;
      }

      track.style.transform = `translateX(${-position}px)`;
    }

    animationId = requestAnimationFrame(animate);
  }

  function move(direction) {
    position += direction * 290;

    const width = sequenceWidth();

    position = ((position % width) + width) % width;

    track.style.transform = `translateX(${-position}px)`;
  }

  next.addEventListener("click", () => move(1));
  prev.addEventListener("click", () => move(-1));

  carousel.addEventListener("mouseenter", () => {
    paused = true;
  });

  carousel.addEventListener("mouseleave", () => {
    paused = false;
  });

  document.addEventListener("visibilitychange", () => {
    lastTime = 0;
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animationId = requestAnimationFrame(animate);
  }

})();

(() => {
  const footerLinks = document.querySelectorAll(".footer-link[data-modal]");

  footerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const modalId = link.getAttribute("data-modal") + "-modal";
      const modal = document.getElementById(modalId);

      if (!modal) {
        return;
      }
      
      modal.classList.add("active");

      modal.querySelector(".modal__backdrop").addEventListener("click", () => {
        modal.classList.remove("active");
      });

      modal.querySelector(".modal__close").addEventListener("click", () => {
        modal.classList.remove("active");
      });
    });
  });
})();
