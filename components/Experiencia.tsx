import type { Textos } from "@/data/content";

export default function Experiencia({ itens }: { itens: Textos["experiencia"]["itens"] }) {
  return (
    <ol className="linha">
      {itens.map((e) => (
        <li key={e.periodo}>
          <p className="periodo">{e.periodo}</p>
          <h3>
            {e.cargo} <span>@ {e.empresa}</span>
          </h3>
          <p>{e.texto}</p>
        </li>
      ))}
    </ol>
  );
}
