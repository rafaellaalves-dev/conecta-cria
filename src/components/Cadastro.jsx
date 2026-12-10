import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function Cadastro() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleRegister(event) {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/usuarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nome: name,
          email: email,
          senha: password,
          tipo: 'CANDIDATO'
        })
      })

      if (!response.ok) {
        const erro = await response.text()
        throw new Error(
          erro || 'Não foi possível realizar o cadastro.'
        )
      }

      setMessage('Cadastro realizado com sucesso! Redirecionando para o login...')

      setTimeout(() => {
        navigate('/login')
      }, 1500)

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

        <span className="auth-label">FAÇA PARTE</span>

        <h1>Seu próximo passo <span>começa aqui.</span></h1>

        <p className="auth-description">
          Crie seu perfil e fique mais perto de novas oportunidades.
        </p>

        <form className="auth-form" onSubmit={handleRegister}>

          <label>
            Nome completo
            <input
              type="text"
              placeholder="Como podemos te chamar?"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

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
            Crie uma senha
            <input
              type="password"
              placeholder="Mínimo de 6 caracteres"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>

          <button
            type="submit"
            className="btn btn-dark auth-submit"
            disabled={loading}
          >
            {loading ? 'Cadastrando...' : 'Criar meu perfil ↗'}
          </button>

          {message && (
            <p className="auth-message">{message}</p>
          )}

        </form>

        <p className="auth-switch">
          Já tem uma conta?
          {' '}
          <Link to="/login">Entrar</Link>
        </p>

        <Link to="/" className="back-home">
          ← Voltar para o início
        </Link>

      </section>

    </main>
  )
}

export default Cadastro