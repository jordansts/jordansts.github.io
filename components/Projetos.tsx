"use client";

import { useState } from "react";
import { filtros, type Textos } from "@/data/content";
import Icone from "./Icone";

export default function Projetos({ t }: { t: Textos["projetos"] }) {
  const [filtro, setFiltro] = useState<string | null>(null);
  const visiveis = filtro ? t.lista.filter((p) => p.stack.includes(filtro)) : t.lista;

  return (
    <div className="outros">
      <h3>{t.outros}</h3>
      <div className="filtros" role="group" aria-label={t.filtrar}>
        {[null, ...filtros].map((f) => (
          <button key={f ?? "todos"} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
            {f ?? t.todos}
          </button>
        ))}
      </div>
      <ul className="grade">
        {visiveis.map((p) => (
          <li key={p.nome}>
            <div className="icones">
              <Icone nome="pasta" />
            </div>
            <p className="area">{p.area}</p>
            <h4>{p.nome}</h4>
            <p>{p.texto}</p>
            <ul className="tec">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
