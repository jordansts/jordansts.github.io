"use client";

import { useEffect, useState } from "react";
import { fluxo } from "@/data/content";

/** O caminho de uma mensagem no JetGo. Avança sozinho até alguém escolher uma etapa. */
export default function Fluxo() {
  const [etapa, setEtapa] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setEtapa((e) => (e + 1) % fluxo.length), 2600);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <div className="fluxo">
      <ol>
        {fluxo.map((f, i) => (
          <li key={f.nome} data-feito={i <= etapa}>
            <button
              type="button"
              aria-pressed={i === etapa}
              onClick={() => {
                setAuto(false);
                setEtapa(i);
              }}
            >
              <span className="ponto" />
              {f.nome}
            </button>
          </li>
        ))}
      </ol>
      <div className="detalhe">
        <p>{fluxo[etapa].texto}</p>
        <p className="stack">{fluxo[etapa].tec}</p>
      </div>
    </div>
  );
}
