import {
  siAngular, siDocker, siDotnet, siKubernetes, siMongodb, siNestjs, siNextdotjs, siNodedotjs,
  siPostgresql, siRabbitmq, siReact, siRedis, siTypescript,
} from "simple-icons";

const itens = [
  ["React", siReact],
  ["Next.js", siNextdotjs],
  ["React Native", siReact],
  ["Angular", siAngular],
  ["TypeScript", siTypescript],
  ["Node.js", siNodedotjs],
  ["NestJS", siNestjs],
  [".NET", siDotnet],
  ["PostgreSQL", siPostgresql],
  ["MongoDB", siMongodb],
  ["Redis", siRedis],
  ["RabbitMQ", siRabbitmq],
  ["Docker", siDocker],
  ["Kubernetes", siKubernetes],
] as const;

// A lista vai duas vezes para o giro não ter emenda; a cópia fica fora dos leitores de tela.
export default function Carrossel() {
  return (
    <div className="carrossel">
      <div className="trilho">
        {[false, true].map((copia) => (
          <ul key={String(copia)} aria-hidden={copia || undefined} aria-label={copia ? undefined : "Tecnologias"}>
            {itens.map(([nome, icone]) => (
              <li key={nome}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={icone.path} />
                </svg>
                {nome}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
