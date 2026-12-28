import Experiencia from "@/components/Experiencia";
import Fluxo from "@/components/Fluxo";
import Icone from "@/components/Icone";
import Nav from "@/components/Nav";
import Projetos from "@/components/Projetos";
import Revelar from "@/components/Revelar";
import { contato, destaque, formacao, tecnologias } from "@/data/content";

export default function Home() {
  return (
    <>
      <Nav />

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
          <p className="ola">Olá, meu nome é</p>
          <h1>Jordan Santos.</h1>
          <p className="lema">Construo da interface ao banco de dados.</p>
          <p className="apresentacao">
            Sou desenvolvedor full stack em Sergipe, trabalhando remoto. Há 6 anos crio e evoluo produtos web e mobile
            com React, Node.js e .NET. Meu trabalho mais recente foi no <a href="#projetos">JetGo</a>, uma plataforma de
            atendimento e CRM.
          </p>
          <a className="botao" href="#projetos">
            Ver projetos
          </a>
        </section>

        <section id="sobre" className="revelar">
          <h2 className="titulo">Sobre mim</h2>
          <div className="sobre">
            <div>
              <p>
                Comecei no curso técnico em Desenvolvimento de Sistemas do SENAI, em 2018, e sigo cursando Sistemas de
                Informação na Universidade Federal de Sergipe.
              </p>
              <p>
                De lá para cá trabalhei em produtos de agronegócio, saúde e atendimento, inclusive em inglês com uma
                equipe canadense.
              </p>
              <p>Tecnologias com que tenho trabalhado:</p>
              <ul className="habilidades">
                {tecnologias.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="retrato">
              <img src="/foto.png" alt="Foto de Jordan" width={300} height={300} />
            </div>
          </div>
        </section>

        <section id="experiencia" className="revelar curta">
          <h2 className="titulo">Onde trabalhei</h2>
          <Experiencia />
        </section>

        <section id="projetos">
          <h2 className="titulo">Coisas que construí</h2>

          <article className="jetgo revelar">
            <p className="chamada">Projeto em destaque</p>
            <h3>{destaque.nome}</h3>
            <p className="cartao">
              {destaque.resumo}. {destaque.texto}
            </p>
            <Fluxo />
          </article>

          <Projetos />
        </section>

        <section id="contato" className="revelar">
          <h2 className="titulo">Contato</h2>
          <p className="grande">Vamos conversar?</p>
          <p>Para vagas, projetos ou dúvidas, o caminho mais direto é o e-mail.</p>
          <a className="botao" href={`mailto:${contato.email}`}>
            Enviar e-mail
          </a>
          <ul className="formacao">
            {formacao.map(([titulo, onde]) => (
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
        <a href="https://brittanychiang.com">Design adaptado do v4 de Brittany Chiang</a>
      </footer>
      <Revelar />
    </>
  );
}
