
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState(() => {
    try {
      const usuarioSalvo = localStorage.getItem('conectacria-usuario')
      return usuarioSalvo ? JSON.parse(usuarioSalvo) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    function atualizarUsuario() {
      try {
        const usuarioSalvo = localStorage.getItem('conectacria-usuario')
        setUsuario(usuarioSalvo ? JSON.parse(usuarioSalvo) : null)
      } catch {
        setUsuario(null)
      }
    }

    window.addEventListener('storage', atualizarUsuario)
    window.addEventListener('conectacria-login', atualizarUsuario)

    return () => {
      window.removeEventListener('storage', atualizarUsuario)
      window.removeEventListener('conectacria-login', atualizarUsuario)
    }
  }, [])

  function sair() {
    localStorage.removeItem('conectacria-usuario')

    setUsuario(null)

    window.dispatchEvent(new Event('conectacria-login'))

    navigate('/', { replace: true })
  }

  const nomeUsuario = usuario?.nome || 'Usuário'
  const empresa = usuario?.tipo === 'EMPRESA'
  const candidato = usuario?.tipo === 'CANDIDATO'

  return (
    <>
      <div className="top-bar">
        FEITO PRA QUEM FAZ ACONTECER
        <span>
          TALENTO TEM DE SOBRA. OPORTUNIDADE TAMBÉM PRECISA CHEGAR.
        </span>
      </div>

      <header className="navbar">
        <Link to={empresa ? '/painel' : '/'} className="logo">
          <div className="logo-icon">
            C<span>C</span>
          </div>

          <div>
            CONECTA<br />
            CRIA<span className="dot">.</span>
          </div>
        </Link>

        <nav>
          {empresa ? (
            <>
              <Link to="/painel">Meu painel</Link>
              <Link to="/candidaturas">Candidaturas</Link>
              <Link to="/talentos">Buscar talentos</Link>
            </>
          ) : candidato ? (
            <>
              <a href="/#vagas">Oportunidades</a>
              <a href="/#talentos">Seu talento</a>
              <a href="/#sobre">Como funciona</a>
              <Link to="/minhas-candidaturas">
                Minhas candidaturas
              </Link>
              <Link to="/perfil">Meu perfil</Link>
            </>
          ) : (
            <>
              <a href="/#vagas">Oportunidades</a>
              <a href="/#talentos">Seu talento</a>
              <a href="/#sobre">Como funciona</a>
            </>
          )}
        </nav>

        <div className="nav-actions">
          {usuario ? (
            <>
              <span className="login">
                Olá, {nomeUsuario}!
              </span>

              <button
                type="button"
                className="btn btn-dark"
                onClick={sair}
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/cadastro-empresa" className="login">
                Sou empresa
              </Link>

              <Link to="/login" className="login">
                Entrar
              </Link>

              <Link to="/cadastro" className="btn btn-dark">
                Criar perfil ↗
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  )
}

export default Header
