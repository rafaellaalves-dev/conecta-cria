import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function LoginEmpresa() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleLogin(event) {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        `${API_URL}/api/usuarios/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            senha: password
          })
        }
      )

      const dados = await response.json()

      if (!response.ok) {
        throw new Error(
          dados.mensagem || 'Não foi possível realizar o login.'
        )
      }

      // Este acesso é exclusivo para empresas
      if (dados.tipo !== 'EMPRESA') {
        throw new Error(
          'Esta conta pertence a um candidato. Utilize o login de candidato.'
        )
      }

      localStorage.setItem(
        'conectacria-usuario',
        JSON.stringify(dados)
      )

      window.dispatchEvent(new Event('conectacria-login'))

      navigate('/painel', { replace: true })

    } catch (error) {
      setMessage(
        error.message || 'Erro ao conectar com o servidor.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">

        <Link to="/" className="auth-brand">
          <div className="logo-icon">
            C<span>C</span>
          </div>

          <div>
            CONECTA<br />
            CRIA<span className="dot">.</span>
          </div>
        </Link>

        <span className="auth-label">ÁREA DA EMPRESA</span>

        <h1>Encontre talentos <span>com potencial.</span></h1>

        <p className="auth-description">
          Entre na sua conta empresarial para publicar vagas,
          encontrar profissionais e acompanhar candidaturas.
        </p>

        <form className="auth-form" onSubmit={handleLogin}>

          <label>
            E-mail empresarial
            <input
              type="email"
              placeholder="empresa@exemplo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <button
            type="submit"
            className="btn btn-dark auth-submit"
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Entrar como empresa ↗'}
          </button>

          {message && (
            <p className="auth-message">{message}</p>
          )}

        </form>

        <p className="auth-switch">
          Ainda não tem uma conta empresarial?
          {' '}
          <Link to="/cadastro-empresa">
            Cadastrar empresa
          </Link>
        </p>

        <p className="auth-switch">
          É candidato?
          {' '}
          <Link to="/login">Acessar login de candidato</Link>
        </p>

        <Link to="/" className="back-home">
          ← Voltar para o início
        </Link>

      </section>
    </main>
  )
}

export default LoginEmpresa