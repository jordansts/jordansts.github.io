"use client";

import { useEffect } from "react";

/** Faz as seções surgirem ao entrar na tela. Sem JavaScript, tudo continua visível. */
export default function Revelar() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.remove("escondido");
          obs.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -80px" },
    );
    document.querySelectorAll(".revelar").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("escondido");
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return null;
}
