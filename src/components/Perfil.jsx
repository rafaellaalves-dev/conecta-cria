import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API = `${import.meta.env.VITE_API_URL}/api/perfis`

const formularioInicial = {
  apresentacao: '',
  habilidades: '',
  experiencia: '',
  localizacao: '',
  portfolioUrl: ''
}

function Perfil() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState(null)
  const [perfilId, setPerfilId] = useState(null)
  const [formulario, setFormulario] = useState(formularioInicial)
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    async function carregarPerfil() {
      const usuarioSalvo = localStorage.getItem('conectacria-usuario')

      if (!usuarioSalvo) {
        navigate('/login')
        return
      }

      try {
        const dadosUsuario = JSON.parse(usuarioSalvo)

        if (!dadosUsuario.id) {
          setMensagem('Não foi possível identificar sua conta. Entre novamente.')
          setCarregando(false)
          return
        }

        setUsuario(dadosUsuario)

        const resposta = await fetch(
          `${API}/usuario/${dadosUsuario.id}`
        )

        if (resposta.ok) {
          const perfil = await resposta.json()

          setPerfilId(perfil.id)
          setFormulario({
            apresentacao: perfil.apresentacao || '',
            habilidades: perfil.habilidades || '',
            experiencia: perfil.experiencia || '',
            localizacao: perfil.localizacao || '',
            portfolioUrl: perfil.portfolioUrl || ''
          })
        } else if (resposta.status !== 404) {
          throw new Error('Não foi possível carregar seu perfil.')
        }

      } catch (erro) {
        setMensagem(erro.message || 'Erro ao carregar perfil.')
      } finally {
        setCarregando(false)
      }
    }

    carregarPerfil()
  }, [navigate])

  function alterarCampo(event) {
    setFormulario({
      ...formulario,
      [event.target.name]: event.target.value
    })
  }

  async function salvarPerfil(event) {
    event.preventDefault()

    if (!usuario?.id) {
      setMensagem('Faça login novamente para salvar seu perfil.')
      return
    }

    setSalvando(true)
    setMensagem('')

    try {
      const dados = {
        usuarioId: usuario.id,
        ...formulario
      }

      const resposta = await fetch(
        perfilId ? `${API}/${perfilId}` : API,
        {
          method: perfilId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(dados)
        }
      )

      if (!resposta.ok) {
        const detalhe = await resposta.text()
        throw new Error(
          detalhe || 'Não foi possível salvar seu perfil.'
        )
      }

      const perfilSalvo = await resposta.json()

      setPerfilId(perfilSalvo.id)
      setMensagem('Seu perfil profissional foi salvo com sucesso!')

    } catch (erro) {
      setMensagem(erro.message)
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) {
    return <main className="auth-page"><p>Carregando seu perfil...</p></main>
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

        <span className="auth-label">SEU ESPAÇO PROFISSIONAL</span>

        <h1>Mostre o que você <span>sabe fazer.</span></h1>

        <p className="auth-description">
          {usuario
            ? `Olá, ${usuario.nome}! Conte para as oportunidades quem você é.`
            : 'Apresente suas habilidades e experiências.'}
        </p>

        <form className="auth-form" onSubmit={salvarPerfil}>

          <label>
            Sobre você
            <textarea
              name="apresentacao"
              value={formulario.apresentacao}
              onChange={alterarCampo}
              placeholder="Conte um pouco sobre você, seus objetivos e o que gosta de fazer..."
              rows={4}
              maxLength={2000}
              required
            />
          </label>

          <label>
            Suas habilidades
            <textarea
              name="habilidades"
              value={formulario.habilidades}
              onChange={alterarCampo}
              placeholder="Ex.: Design gráfico, programação, edição de vídeo, atendimento..."
              rows={3}
              maxLength={1500}
              required
            />
          </label>

          <label>
            Experiências
            <textarea
              name="experiencia"
              value={formulario.experiencia}
              onChange={alterarCampo}
              placeholder="Conte sobre trabalhos, projetos, cursos ou experiências. Pode ser seu primeiro emprego!"
              rows={4}
              maxLength={2000}
            />
          </label>

          <label>
            Bairro ou cidade
            <input
              name="localizacao"
              value={formulario.localizacao}
              onChange={alterarCampo}
              placeholder="Ex.: Bangu, Rio de Janeiro"
            />
          </label>

          <label>
            Link do portfólio
            <input
              type="url"
              name="portfolioUrl"
              value={formulario.portfolioUrl}
              onChange={alterarCampo}
              placeholder="https://seuportfolio.com"
            />
          </label>

          <button
            type="submit"
            className="btn btn-dark auth-submit"
            disabled={salvando}
          >
            {salvando
              ? 'Salvando...'
              : perfilId
                ? 'Atualizar meu perfil ↗'
                : 'Publicar meu talento ↗'}
          </button>

          {mensagem && (
            <p className="auth-message">{mensagem}</p>
          )}
        </form>

        <Link to="/" className="back-home">
          ← Voltar para o início
        </Link>

      </section>
    </main>
  )
}

export default Perfil