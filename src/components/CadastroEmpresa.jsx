import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function CadastroEmpresa() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleRegister(event) {
    event.preventDefault()
    setMessage('')

    if (name.trim().length < 2) {
      setMessage('Informe o nome da empresa.')
      return
    }

    if (password.length < 6) {
      setMessage('A senha precisa ter pelo menos 6 caracteres.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        `${API_URL}/api/usuarios`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nome: name.trim(),
            email: email.trim(),
            senha: password,
            tipo: 'EMPRESA'
          })
        }
      )

      if (!response.ok) {
        const erro = await response.text()

        throw new Error(
          erro || 'Não foi possível realizar o cadastro.'
        )
      }

      setMessage(
        'Empresa cadastrada com sucesso! Redirecionando para o login empresarial...'
      )

      setTimeout(() => {
        navigate('/login-empresa')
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

        <span className="auth-label">ÁREA DA EMPRESA</span>

        <h1>
          Encontre talentos. <span>Construa oportunidades.</span>
        </h1>

        <p className="auth-description">
          Cadastre sua empresa e encontre profissionais para fazer
          seus projetos acontecerem.
        </p>

        <form className="auth-form" onSubmit={handleRegister}>

          <label>
            Nome da empresa
            <input
              type="text"
              placeholder="Nome da sua empresa"
              value={name}
              onChange={(event) => setName(event.target.value)}
              minLength={2}
              required
            />
          </label>

          <label>
            E-mail profissional
            <input
              type="email"
              placeholder="contato@empresa.com"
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
            {loading ? 'Cadastrando...' : 'Cadastrar empresa ↗'}
          </button>

          {message && (
            <p className="auth-message">{message}</p>
          )}

        </form>

        <p className="auth-switch">
          Já tem uma conta empresarial?
          {' '}
          <Link to="/login-empresa">Entrar como empresa</Link>
        </p>

        <p className="auth-switch">
          É candidato?
          {' '}
          <Link to="/login">Login de candidato</Link>
        </p>

        <Link to="/" className="back-home">
          ← Voltar para o início
        </Link>

      </section>
    </main>
  )
}

export default CadastroEmpresa