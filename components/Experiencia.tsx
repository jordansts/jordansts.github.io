"use client";

import { useRef, useState } from "react";
import { experiencia } from "@/data/content";

export default function Experiencia() {
  const [ativa, setAtiva] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  const teclar = (e: React.KeyboardEvent) => {
    const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!passo) return;
    e.preventDefault();
    const nova = (ativa + passo + experiencia.length) % experiencia.length;
    setAtiva(nova);
    abas.current[nova]?.focus();
  };

  return (
    <div className="abas">
      <div role="tablist" aria-label="Empresas" onKeyDown={teclar}>
        {experiencia.map((e, i) => (
          <button
            key={e.periodo}
            ref={(el) => {
              abas.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`aba-${i}`}
            aria-selected={i === ativa}
            aria-controls={`painel-${i}`}
            tabIndex={i === ativa ? 0 : -1}
            onClick={() => setAtiva(i)}
          >
            {e.empresa}
            {e.cargo.endsWith("Júnior") ? " (Jr.)" : ""}
          </button>
        ))}
      </div>
      {experiencia.map((e, i) => (
        <div key={e.periodo} role="tabpanel" id={`painel-${i}`} aria-labelledby={`aba-${i}`} hidden={i !== ativa}>
          <h3>
            {e.cargo} <span>@ {e.empresa}</span>
          </h3>
          <p className="periodo">{e.periodo}</p>
          <p className="item">{e.texto}</p>
        </div>
      ))}
    </div>
  );
}
