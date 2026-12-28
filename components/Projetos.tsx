"use client";

import { useState } from "react";
import { filtros, projetos } from "@/data/content";

export default function Projetos() {
  const [filtro, setFiltro] = useState<string | null>(null);
  const visiveis = filtro ? projetos.filter((p) => p.stack.includes(filtro)) : projetos;

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar projetos por tecnologia">
        {[null, ...filtros].map((f) => (
          <button key={f ?? "todos"} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
            {f ?? "Todos"}
          </button>
        ))}
      </div>
      <p className="contagem" aria-live="polite">
        {visiveis.length} {visiveis.length === 1 ? "projeto" : "projetos"}
      </p>
      <ul className="lista">
        {visiveis.map((p) => (
          <li key={p.nome} className="linha">
            <span className="meta">{p.area}</span>
            <div>
              <h3>{p.nome}</h3>
              <p>{p.texto}</p>
              <p className="stack">{p.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
