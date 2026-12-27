
document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTOS PRINCIPAIS
  const pageLoader = document.getElementById("pageLoader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const year = document.getElementById("year");

  // ANO AUTOMÁTICO
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // CARREGAMENTO ANIMADO
  const hideLoader = () => {
    if (pageLoader) {
      pageLoader.classList.add("loaded");
    }
  };

  window.addEventListener("load", hideLoader);

  // SEGURANÇA: NÃO DEIXAR O LOADER PRESO
  setTimeout(hideLoader, 2500);

  // MENU MOBILE
  if (menuToggle && nav) {
    const closeMenu = () => {
      nav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !nav.classList.contains("active");

      nav.classList.toggle("active", isOpen);
      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // CABEÇALHO DINÂMICO AO ROLAR
  const updateHeader = () => {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // ANIMAÇÕES DE ENTRADA
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ACESSIBILIDADE: MOVIMENTO REDUZIDO
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (reducedMotion.matches) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ANIMAÇÃO SUAVE NOS LINKS INTERNOS
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });
});
