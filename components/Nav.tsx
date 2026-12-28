"use client";

import { useEffect, useState } from "react";

const links = [
  ["sobre", "Sobre"],
  ["experiencia", "Experiência"],
  ["projetos", "Projetos"],
  ["contato", "Contato"],
];

/** Cabeçalho que some ao descer e volta ao subir; no celular vira menu lateral. */
export default function Nav() {
  const [oculto, setOculto] = useState(false);
  const [rolado, setRolado] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolado(y > 50);
      setOculto(y > 100 && y > anterior);
      anterior = y;
    };
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  return (
    <header className="topo" data-oculto={oculto && !aberto} data-rolado={rolado}>
      <a className="logo" href="#inicio" aria-label="Início">
        <svg viewBox="0 0 84 96" aria-hidden="true">
          <polygon points="42,3 81,25.5 81,70.5 42,93 3,70.5 3,25.5" />
          <text x="42" y="62">J</text>
        </svg>
      </a>
      <button type="button" className="hamburguer" aria-expanded={aberto} aria-controls="menu" aria-label="Menu" onClick={() => setAberto(!aberto)}>
        <span />
      </button>
      <nav id="menu" data-aberto={aberto} aria-label="Seções">
        <ol>
          {links.map(([id, nome]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setAberto(false)}>
                {nome}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}
