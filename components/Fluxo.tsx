import type { Textos } from "@/data/content";

export default function Fluxo({ etapas }: { etapas: Textos["projetos"]["fluxo"] }) {
  return (
    <ol className="linha fluxo">
      {etapas.map((e) => (
        <li key={e.nome}>
          <h4>{e.nome}</h4>
          <p>{e.texto}</p>
          <p className="stack">{e.tec}</p>
        </li>
      ))}
    </ol>
  );
}
