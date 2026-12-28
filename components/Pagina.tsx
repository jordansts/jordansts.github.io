import Carrossel from "@/components/Carrossel";
import Experiencia from "@/components/Experiencia";
import Fluxo from "@/components/Fluxo";
import Icone from "@/components/Icone";
import Nav from "@/components/Nav";
import Projetos from "@/components/Projetos";
import { contato, tecnologias, type Textos } from "@/data/content";

export default function Pagina({ t }: { t: Textos }) {
  return (
    <>
      <Nav t={t.nav} />

      <ul className="lateral esquerda">
        <li>
          <a href={contato.github} aria-label="GitHub">
            <Icone nome="github" />
          </a>
        </li>
        <li>
          <a href={contato.linkedin} aria-label="LinkedIn">
            <Icone nome="linkedin" />
          </a>
        </li>
        <li>
          <a href={`mailto:${contato.email}`} aria-label="E-mail">
            <Icone nome="email" />
          </a>
        </li>
      </ul>
      <div className="lateral direita">
        <a href={`mailto:${contato.email}`}>{contato.email}</a>
      </div>

      <main>
        <section id="inicio" className="capa">
          <p className="ola">{t.capa.ola}</p>
          <h1>Jordan Santos.</h1>
          <p className="lema">{t.capa.lema}</p>
          <p className="apresentacao">
            {t.capa.apresentacao[0]}
            <a href="#projetos">JetGo</a>
            {t.capa.apresentacao[1]}
          </p>
          <div className="acoes">
            <a className="botao" href="#projetos">
              {t.capa.projetos}
            </a>
            <a className="botao" href={t.capa.pdf} download>
              {t.capa.curriculo}
            </a>
          </div>
          <Carrossel />
        </section>

        <section id="sobre">
          <h2 className="titulo">{t.sobre.titulo}</h2>
          <div className="sobre">
            <div>
              {t.sobre.paragrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul className="habilidades">
                {tecnologias.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="retrato">
              <img src="/foto.png" alt={t.sobre.foto} width={300} height={300} />
            </div>
          </div>
        </section>

        <section id="experiencia" className="curta">
          <h2 className="titulo">{t.experiencia.titulo}</h2>
          <Experiencia itens={t.experiencia.itens} />
        </section>

        <section id="projetos">
          <h2 className="titulo">{t.projetos.titulo}</h2>

          <article className="jetgo">
            <p className="chamada">{t.projetos.chamada}</p>
            <h3>{t.projetos.destaque.nome}</h3>
            <p className="cartao">
              {t.projetos.destaque.resumo}. {t.projetos.destaque.texto}
            </p>
            <Fluxo etapas={t.projetos.fluxo} />
          </article>

          <Projetos t={t.projetos} />
        </section>

        <section id="contato">
          <h2 className="titulo">{t.contato.titulo}</h2>
          <p className="grande">{t.contato.grande}</p>
          <p>{t.contato.texto}</p>
          <a className="botao" href={`mailto:${contato.email}`}>
            {t.contato.botao}
          </a>
          <ul className="formacao">
            {t.contato.formacao.map(([titulo, onde]) => (
              <li key={titulo}>
                <strong>{titulo}</strong> · {onde}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p className="redes">
          <a href={contato.github}>GitHub</a>
          <a href={contato.linkedin}>LinkedIn</a>
        </p>
        <a href="https://brittanychiang.com">{t.credito}</a>
      </footer>
    </>
  );
}
