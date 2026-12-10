import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Talentos.css'

const API = `${import.meta.env.VITE_API_URL}/api/perfis`

function Talentos() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState(null)
  const [perfis, setPerfis] = useState([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let usuarioSalvo = null

    try {
      usuarioSalvo = JSON.parse(
        localStorage.getItem('conectacria-usuario')
      )
    } catch {
      usuarioSalvo = null
    }

    if (!usuarioSalvo?.id || usuarioSalvo.tipo !== 'EMPRESA') {
      navigate('/login', { replace: true })
      return
    }

    setUsuario(usuarioSalvo)

    async function carregarPerfis() {
      try {
        const resposta = await fetch(API)

        if (!resposta.ok) {
          throw new Error('Não foi possível carregar os talentos.')
        }

        const dados = await resposta.json()
        setPerfis(dados)

      } catch (erro) {
        setErro(erro.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarPerfis()
  }, [navigate])

  function sair() {
    localStorage.removeItem('conectacria-usuario')

    window.dispatchEvent(new Event('conectacria-login'))

    navigate('/', { replace: true })
  }

  const perfisFiltrados = perfis.filter((perfil) => {
    const texto = [
      perfil.usuario?.nome,
      perfil.apresentacao,
      perfil.habilidades,
      perfil.experiencia,
      perfil.localizacao
    ].join(' ').toLowerCase()

    return texto.includes(busca.toLowerCase())
  })

  return (
    <main className="talentos-page">
      <header className="talentos-header">
        <Link to="/painel" className="talentos-logo">
          <strong>CC</strong>
          <span>CONECTA<br />CRIA.</span>
        </Link>

        <nav className="talentos-navegacao">
          <Link to="/painel">
            Meu painel
          </Link>
          <br></br>
          <Link to="/candidaturas">
            Candidaturas
          </Link>
          <br></br>
          <button
            type="button"
            className="talentos-voltar"
            onClick={sair}
          >
            Sair
          </button>
        </nav>
      </header>

      <section className="talentos-intro">
        <span className="talentos-eyebrow">
          GENTE QUE FAZ ACONTECER
        </span>

        <h1>
          Conheça nossos <span>talentos.</span>
        </h1>

        <p>
          Pessoas com habilidades, experiências e vontade de conquistar
          novas oportunidades.
        </p>

        <input
          type="search"
          placeholder="Busque por nome, habilidade ou cidade..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="talentos-busca"
        />
      </section>

      <section className="talentos-lista">
        {carregando && (
          <p>Carregando talentos...</p>
        )}

        {!carregando && erro && (
          <p className="talentos-erro">{erro}</p>
        )}

        {!carregando && !erro && perfisFiltrados.length === 0 && (
          <p className="talentos-vazio">
            Nenhum talento encontrado.
          </p>
        )}

        {!carregando && !erro && perfisFiltrados.map((perfil) => (
          <article className="talento-card" key={perfil.id}>
            <div className="talento-card-topo">
              <div className="talento-avatar">
                {perfil.usuario?.nome?.charAt(0)?.toUpperCase() || '?'}
              </div>

              <div>
                <h2>
                  {perfil.usuario?.nome || 'Profissional'}
                </h2>

                <span>
                  {perfil.localizacao || 'Localização não informada'}
                </span>
              </div>
            </div>

            <div className="talento-conteudo">
              <h3>Sobre</h3>

              <p>
                {perfil.apresentacao || 'Ainda não adicionou uma apresentação.'}
              </p>

              <h3>Habilidades</h3>

              <div className="talento-tags">
                {(perfil.habilidades || '')
                  .split(',')
                  .map((habilidade) => habilidade.trim())
                  .filter(Boolean)
                  .map((habilidade, indice) => (
                    <span key={indice}>{habilidade}</span>
                  ))}
              </div>

              {perfil.experiencia && (
                <>
                  <h3>Experiências</h3>
                  <p>{perfil.experiencia}</p>
                </>
              )}

              {perfil.portfolioUrl && (
                <a
                  href={perfil.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="talento-portfolio"
                >
                  Ver portfólio ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Talentos