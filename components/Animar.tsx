"use client";

import { useEffect } from "react";

const ALVOS = "main section:not(.capa) .titulo, .sobre > *, .linha > li, .jetgo, .outros > h3, .grade > li, #contato > :not(.titulo)";

/** Faz os blocos deslizarem sempre que entram na tela, descendo ou subindo. Sem JavaScript, ou com animações desligadas, tudo já aparece. */
export default function Animar() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const alvos = [...document.querySelectorAll<HTMLElement>(ALVOS)];
    const observador = new IntersectionObserver(
      (entradas) => {
        let ordem = 0;
        for (const { isIntersecting, intersectionRatio, boundingClientRect, target } of entradas) {
          const el = target as HTMLElement;
          // Saiu por completo da tela: esconde para animar de novo na volta.
          if (!isIntersecting) el.style.opacity = "0";
          else if (intersectionRatio >= 0.15 && el.style.opacity === "0") {
            el.style.opacity = "";
            const de = boundingClientRect.top > 0 ? "0 60px" : "0 -60px";
            el.animate([{ opacity: 0, translate: de }, { opacity: 1, translate: "0 0" }], {
              duration: 800,
              delay: ordem++ * 120,
              easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
              fill: "backwards",
            });
          }
        }
      },
      { threshold: [0, 0.15] },
    );
    for (const el of alvos) observador.observe(el);
    return () => {
      observador.disconnect();
      for (const el of alvos) el.style.opacity = "";
    };
  }, []);
  return null;
}
