import Projetos from "@/components/Projetos";
import { contato, destaque, experiencia, formacao, pessoais } from "@/data/content";

export default function Home() {
  return (
    <main>
      <nav aria-label="Seções">
        <a href="#projetos">Projetos</a>
        <a href="#experiencia">Experiência</a>
        <a href="#contato">Contato</a>
      </nav>

      <header>
        <div>
          <h1>Jordan Santos de Jesus</h1>
          <p className="abertura">
            Desenvolvedor full stack. Há 6 anos construo produtos web e mobile, da interface às APIs, integrações e
            bancos de dados, com React, Node.js e .NET.
          </p>
          <p className="meta">Sergipe, Brasil · trabalho remoto · inglês C1</p>
        </div>
        <img src="/foto.png" alt="Foto de Jordan" width={132} height={132} />
      </header>

      <section id="projetos">
        <h2>Projetos profissionais</h2>
        <article className="destaque">
          <h3>
            {destaque.nome} <em>{destaque.resumo}</em>
          </h3>
          <p>{destaque.texto}</p>
          <dl>
            {destaque.camadas.map(([camada, itens]) => (
              <div key={camada}>
                <dt>{camada}</dt>
                <dd>{itens}</dd>
              </div>
            ))}
          </dl>
        </article>
        <Projetos />
      </section>

      <section id="experiencia">
        <h2>Experiência</h2>
        <ol className="lista">
          {experiencia.map((e) => (
            <li key={e.periodo} className="linha">
              <span className="meta">{e.periodo}</span>
              <div>
                <h3>{e.empresa}</h3>
                <p className="cargo">{e.cargo}</p>
                <p>{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Por conta própria</h2>
        <ul className="lista">
          {pessoais.map((p) => (
            <li key={p.nome} className="linha">
              <span className="meta">código aberto</span>
              <div>
                <h3>
                  <a href={p.url}>{p.nome}</a>
                </h3>
                <p>{p.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Formação</h2>
        <ul className="lista">
          {formacao.map(([titulo, onde]) => (
            <li key={titulo} className="simples">
              <strong>{titulo}</strong>
              <span>{onde}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer id="contato">
        <h2>Contato</h2>
        <a className="email" href={`mailto:${contato.email}`}>
          {contato.email}
        </a>
        <p>
          <a href={contato.linkedin}>LinkedIn</a> · <a href={contato.github}>GitHub</a>
        </p>
      </footer>
    </main>
  );
}
