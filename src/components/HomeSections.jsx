
import { Link } from 'react-router-dom'
import rafaellaFoto from '../assets/rafaella-conecta.webp'
import './HomeSections.css'

function HomeSections() {
  return (
    <>
      {/* SEÇÃO DE TALENTOS */}
      <section className="talent-section" id="talentos">
        <div className="talent-content">
          <p className="eyebrow">
            <span className="status-dot"></span>
            02 / SEU PORTFÓLIO
          </p>

          <h2>
            VOCÊ SABE FAZER.
            <br />
            <span>A GENTE QUER VER.</span>
          </h2>

          <p>
            Não tem experiência registrada? Mostra o que você cria,
            aprende e resolve. Projeto pessoal, trabalho de cliente,
            vídeo, código, arte — seu talento também conta história.
          </p>

          <Link to="/perfil" className="btn btn-lime">
            Montar meu perfil ↗
          </Link>
        </div>

        <div className="skills-board">
          <div className="board-title">
            HABILIDADES QUE ABREM PORTAS <span>✳</span>
          </div>

          <div className="skill skill-one">EDIÇÃO DE VÍDEO ↗</div>
          <div className="skill skill-two">DESENVOLVIMENTO WEB ⌘</div>
          <div className="skill skill-three">FOTOGRAFIA ✳</div>
          <div className="skill skill-four">DESIGN GRÁFICO ✎</div>
          <div className="skill skill-five">COMUNICAÇÃO ◎</div>

          <div className="board-stamp">
            FEITO
            <br />
            POR VOCÊ
            <br />
            ✳
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="section how-section" id="como-funciona">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / SEM ENROLAÇÃO</p>
            <h2>
              É SIMPLES. É SEU.
              <br />
              <span className="highlight">É MOVIMENTO.</span>
            </h2>
          </div>

          <p className="section-description">
            Um caminho mais direto entre o que você sabe fazer
            e a próxima oportunidade.
          </p>
        </div>

        <div className="steps">
          <article className="step">
            <span className="step-number">01</span>
            <div className="step-icon">✳</div>
            <h3>Cria seu perfil</h3>
            <p>
              Conta um pouco de você, adiciona suas habilidades
              e mostra seus projetos.
            </p>
          </article>

          <article className="step">
            <span className="step-number">02</span>
            <div className="step-icon purple-bg">⌕</div>
            <h3>Encontra seu match</h3>
            <p>
              Busca vagas por área, região, modalidade
              e pelo que você sabe fazer.
            </p>
          </article>

          <article className="step">
            <span className="step-number">03</span>
            <div className="step-icon orange-bg">↗</div>
            <h3>Se candidata</h3>
            <p>
              Acompanha suas inscrições e dá o próximo
              passo na sua trajetória.
            </p>
          </article>
        </div>
      </section>

      {/* SOBRE O CONECTA CRIA */}
      <section className="about-conecta" id="sobre">
        <div className="about-container">

          {/* TÍTULO */}
          <div className="about-heading">
            <span className="about-label">04 / SOBRE O PROJETO</span>

            <h2>
              MAIS QUE OPORTUNIDADES.
              <br />
              <span>UM FUTURO COM POSSIBILIDADES.</span>
            </h2>

            <p>
              Talento existe em todos os lugares.
              Oportunidades também precisam chegar a todos eles.
            </p>
          </div>

          {/* APRESENTAÇÃO DA CRIADORA */}
          <div className="founder-introduction">

            <div className="founder-image">
              <img
                src={rafaellaFoto}
                alt="Rafaella Melo, criadora do Conecta Cria"
              />
              <span className="founder-image-tag">
                QUEM ESTÁ POR TRÁS DA IDEIA ✳
              </span>
            </div>

            <div className="founder-description">
              <span className="about-number">A CRIADORA DO CONECTA CRIA</span>

              <h3>
                Prazer, sou <span>Rafaella Melo.</span>
              </h3>

              <p>
                Sou a idealizadora e desenvolvedora do Conecta Cria.
                Criei este projeto com a intenção de usar a tecnologia
                para aproximar pessoas de oportunidades profissionais.
              </p>

              <p>
                Acredito que muitas pessoas têm talento, capacidade
                e vontade de crescer, mas nem sempre encontram as
                mesmas oportunidades para mostrar o que sabem fazer.
              </p>

              <p>
                O Conecta Cria nasceu dessa ideia: construir uma ponte
                entre quem procura uma oportunidade e quem precisa
                encontrar novos talentos.
              </p>

              <div className="founder-signature">
                <span>UMA IDEIA, UM PROPÓSITO.</span>
                <strong>Rafaella Melo.</strong>
              </div>
            </div>

          </div>

          {/* PROBLEMA E SOLUÇÃO */}
          <div className="about-content">

            <article className="about-text-block">
              <span className="about-number">O PROBLEMA</span>

              <h3>
                O talento está em todos os lugares.
                Mas as oportunidades nem sempre.
              </h3>

              <p>
                Muitas pessoas de baixa renda, moradores de comunidades
                e regiões periféricas possuem habilidades, criatividade,
                experiência e vontade de trabalhar, mas enfrentam
                dificuldades para encontrar vagas e chegar até as empresas.
              </p>

              <p>
                A falta de acesso, de contatos profissionais e de
                visibilidade pode fazer com que muitos talentos fiquem
                fora do mercado de trabalho, mesmo tendo muito a oferecer.
              </p>
            </article>

            <article className="about-text-block">
              <span className="about-number">A NOSSA SOLUÇÃO</span>

              <h3>
                Uma ponte entre pessoas e oportunidades.
              </h3>

              <p>
                O Conecta Cria é uma plataforma digital criada para
                aproximar candidatos e empresas. Por meio dela, pessoas
                podem encontrar vagas de emprego e trabalhos freelancer,
                apresentar suas habilidades e acompanhar suas candidaturas.
              </p>

              <p>
                Ao mesmo tempo, empresas podem divulgar oportunidades,
                conhecer novos profissionais e encontrar talentos
                que muitas vezes não teriam visibilidade nos processos
                tradicionais de recrutamento.
              </p>
            </article>

          </div>

          {/* PROPÓSITO */}
          <div className="about-purpose">
            <span className="about-number">NOSSO PROPÓSITO</span>

            <h3>
              Tornar o acesso ao trabalho mais próximo,
              simples e democrático.
            </h3>

            <div className="about-purpose-grid">

              <article>
                <span className="about-purpose-icon">↗</span>
                <h4>Ampliar o acesso</h4>
                <p>
                  Facilitar o encontro entre pessoas que procuram
                  trabalho e empresas que oferecem oportunidades.
                </p>
              </article>

              <article>
                <span className="about-purpose-icon">✳</span>
                <h4>Valorizar talentos</h4>
                <p>
                  Permitir que candidatos mostrem suas habilidades,
                  projetos e experiências.
                </p>
              </article>

              <article>
                <span className="about-purpose-icon">♡</span>
                <h4>Promover inclusão</h4>
                <p>
                  Ajudar a reduzir barreiras de acesso ao mercado
                  de trabalho para pessoas de regiões periféricas.
                </p>
              </article>

            </div>
          </div>

          {/* ODS 8 */}
          <div className="about-ods">
            <div className="about-ods-number">
              <strong>8</strong>
              <span>ODS</span>
            </div>

            <div className="about-ods-content">
              <span>OBJETIVO DE DESENVOLVIMENTO SUSTENTÁVEL</span>

              <h3>Trabalho Decente e Crescimento Econômico</h3>

              <p>
                O Conecta Cria está alinhado à ODS 8 da Organização
                das Nações Unidas, que busca promover o trabalho
                decente, o acesso a oportunidades de emprego e
                o crescimento econômico inclusivo e sustentável.
              </p>

              <p>
                Nossa iniciativa procura contribuir para esse objetivo,
                conectando pessoas a oportunidades profissionais e
                valorizando talentos que merecem ser vistos.
              </p>
            </div>
          </div>

          {/* IMPACTO SOCIAL */}
          <div className="about-impact">
            <span className="about-number">
              O IMPACTO QUE QUEREMOS GERAR
            </span>

            <h3>
              Mais oportunidades podem transformar trajetórias.
            </h3>

            <p>
              Acreditamos que o acesso ao trabalho pode representar
              muito mais do que uma contratação. Pode significar
              independência financeira, desenvolvimento profissional,
              novas experiências e melhores condições de vida.
            </p>

            <p>
              O impacto esperado do Conecta Cria é contribuir para
              que pessoas que enfrentam barreiras de acesso tenham
              mais chances de mostrar seu potencial, conquistar
              oportunidades e construir seu próprio futuro.
            </p>
          </div>

          {/* FRASE FINAL */}
          <div className="about-ending">
            <span>TECNOLOGIA COM PROPÓSITO</span>

            <h3>
              Porque talento não tem CEP.
              <br />
              E oportunidade também não deveria ter.
            </h3>

            <p>
              CONECTA CRIA — CONECTANDO PESSOAS, EMPRESAS E FUTUROS.
            </p>
          </div>

        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="final-cta" id="cadastro">
        <div className="cta-star">✳</div>

        <p className="eyebrow">
          SEU PRÓXIMO CAPÍTULO COMEÇA AGORA
        </p>

        <h2>
          ABRE CAMINHO.
          <br />
          <span>PUXA MAIS UM.</span>
        </h2>

        <p>
          Crie seu perfil. Descubra oportunidades.
          Faça seu talento circular.
        </p>

        <Link to="/cadastro" className="btn btn-dark">
          Bora começar ↗
        </Link>
      </section>

      {/* RODAPÉ */}
      <footer className="footer">
        <Link to="/" className="logo footer-logo">
          <div className="logo-icon">
            C<span>C</span>
          </div>
          <div>
            CONECTA
            <br />
            CRIA<span className="dot">.</span>
          </div>
        </Link>

        <p>
          Talento tem de sobra.
          <br />
          Oportunidade também precisa chegar.
        </p>

        <div className="footer-links">
          <a href="#vagas">Oportunidades</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#talentos">Portfólio</a>
          <a href="#sobre">Sobre o projeto</a>
        </div>

        <div className="copyright">
          © 2026 CONECTA CRIA — PROJETO ALINHADO À ODS 8
        </div>
      </footer>
    </>
  )
}

export default HomeSections
