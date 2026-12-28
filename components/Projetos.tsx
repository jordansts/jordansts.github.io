"use client";

import { useState } from "react";
import { filtros, projetos } from "@/data/content";
import Icone from "./Icone";

const LIMITE = 6;

export default function Projetos() {
  const [filtro, setFiltro] = useState<string | null>(null);
  const [todos, setTodos] = useState(false);
  const filtrados = filtro ? projetos.filter((p) => p.stack.includes(filtro)) : projetos;
  const visiveis = todos || filtro ? filtrados : filtrados.slice(0, LIMITE);

  return (
    <div className="outros">
      <h3>Outros projetos</h3>
      <div className="filtros" role="group" aria-label="Filtrar projetos por tecnologia">
        {[null, ...filtros].map((f) => (
          <button key={f ?? "todos"} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
            {f ?? "Todos"}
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
      {!filtro && (
        <button type="button" className="botao" aria-expanded={todos} onClick={() => setTodos(!todos)}>
          {todos ? "Ver menos" : "Ver mais"}
        </button>
      )}
    </div>
  );
}
