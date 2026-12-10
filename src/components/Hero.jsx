
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <div className="eyebrow">
          <span className="status-dot"></span>
          OPORTUNIDADE É PRA GERAL
        </div>

        <h1>
          SEU TALENTO<br />
          NÃO CABE NUM<br />
          <span className="highlight">CURRÍCULO.</span>
        </h1>

        <p className="hero-description">
          Empregos, freelas e oportunidades pra quem tem
          vontade de fazer. Mostre o que você sabe,
          encontre seu próximo corre e abra novos caminhos.
        </p>

        <div className="hero-buttons">
          <a href="#vagas" className="btn btn-lime">
            Encontrar meu próximo corre ↗
          </a>

          <Link to="/perfil" className="text-link">
            Quero mostrar meu talento →
          </Link>
        </div>

        <div className="hero-note">
          <div className="avatar-stack">
            <span>J</span>
            <span>M</span>
            <span>A</span>
            <span>+</span>
          </div>

          <p>
            <strong>Seu corre começa aqui.</strong><br />
            Uma rede de oportunidades, não de promessas.
          </p>
        </div>

      </div>

      <div className="hero-art">

        <div className="art-top">
          <span>EDIÇÃO Nº 001</span>
          <span>RIO / BR</span>
        </div>

        <div className="sticker sticker-top">
          SEM<br />INDICAÇÃO<br />TAMBÉM! ↘
        </div>

        <div className="poster">
          <span className="poster-small">A RUA ENSINA.</span>

          <h2>
            O TALENTO<br />
            <span>FAZ.</span>
          </h2>

          <div className="poster-outline">
            ACONTECER.
          </div>

          <div className="star">✳</div>

          <span className="poster-bottom">
            TRAMPO • CRIAÇÃO • FUTURO
          </span>
        </div>

        <div className="sticker sticker-bottom">
          CORRE COM<br />PROPÓSITO ↗
        </div>

        <div className="art-bottom">
          <span>01 — NOVOS CAMINHOS</span>
          <span>EXPLORE ↓</span>
        </div>

      </div>
    </section>
  )
}

export default Hero
