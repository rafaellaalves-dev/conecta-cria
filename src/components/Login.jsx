
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

console.log('URL DA API:', API_URL)

function Login() {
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
      if (!API_URL) {
        throw new Error('Endereço da API não configurado.')
      }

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

      if (dados.tipo !== 'CANDIDATO') {
        throw new Error(
          'Esta conta pertence a uma empresa. Utilize o login exclusivo para empresas.'
        )
      }

      localStorage.setItem(
        'conectacria-usuario',
        JSON.stringify(dados)
      )

      window.dispatchEvent(new Event('conectacria-login'))

      navigate('/', { replace: true })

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

        <span className="auth-label">ÁREA DO CANDIDATO</span>

        <h1>Que bom ter você <span>por aqui.</span></h1>

        <p className="auth-description">
          Entre na sua conta e continue encontrando novas oportunidades.
        </p>

        <form className="auth-form" onSubmit={handleLogin}>

          <label>
            E-mail
            <input
              type="email"
              placeholder="seuemail@exemplo.com"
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
            {loading ? 'Entrando...' : 'Entrar como candidato ↗'}
          </button>

          {message && (
            <p className="auth-message">{message}</p>
          )}

        </form>

        <p className="auth-switch">
          Ainda não tem uma conta?
          {' '}
          <Link to="/cadastro">Criar perfil</Link>
        </p>

        <p className="auth-switch">
          É uma empresa?
          {' '}
          <Link to="/login-empresa">Acessar login empresarial</Link>
        </p>

        <Link to="/" className="back-home">
          ← Voltar para o início
        </Link>

      </section>
    </main>
  )
}

export default Login
