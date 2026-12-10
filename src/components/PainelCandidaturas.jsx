import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Painel.css'

const API_CANDIDATURAS = `${import.meta.env.VITE_API_URL}/api/candidaturas`

function PainelCandidaturas() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState(null)
  const [candidaturas, setCandidaturas] = useState([])
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [atualizando, setAtualizando] = useState(null)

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
      setCarregando(false)
      return
    }

    setUsuario(usuarioSalvo)
    carregarCandidaturas(usuarioSalvo.id)
  }, [navigate])

  async function carregarCandidaturas(empresaId) {
    try {
      const resposta = await fetch(
        `${API_CANDIDATURAS}/empresa/${empresaId}`
      )

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar as candidaturas.')
      }

      const dados = await resposta.json()
      setCandidaturas(dados)

    } catch (erro) {
      setMensagem(erro.message)
    } finally {
      setCarregando(false)
    }
  }

  async function atualizarStatus(id, novoStatus) {
    if (!usuario?.id) return

    setAtualizando(id)
    setMensagem('')

    try {
      const resposta = await fetch(
        `${API_CANDIDATURAS}/${id}/status?empresaId=${usuario.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            status: novoStatus
          })
        }
      )

      if (!resposta.ok) {
        const erro = await resposta.text()
        throw new Error(erro || 'Não foi possível atualizar o status.')
      }

      setCandidaturas((anteriores) =>
        anteriores.map((item) =>
          item.id === id
            ? { ...item, status: novoStatus }
            : item
        )
      )

      setMensagem('Status atualizado com sucesso!')

    } catch (erro) {
      setMensagem(erro.message)
    } finally {
      setAtualizando(null)
    }
  }

  function formatarStatus(status) {
    const nomes = {
      PENDENTE: 'Pendente',
      APROVADA: 'Aprovada',
      RECUSADA: 'Recusada'
    }

    return nomes[status] || 'Pendente'
  }

  return (
    <main className="painel-page">
      <header className="painel-header">

        <div
          className="painel-logo"
          aria-label="Conecta Cria"
          style={{ cursor: 'default' }}
        >
          CONECTA CRIA<span>.</span>
        </div>

        <Link to="/painel" className="painel-voltar">
          ← Painel de vagas
        </Link>
      </header>

      <section className="painel-conteudo">
        <span className="painel-etiqueta">
          ÁREA DA EMPRESA
        </span>

        <h1>
          Candidaturas<span>.</span>
        </h1>

        <p>
          Olá, {usuario?.nome || 'empresa'}!
          Aqui você acompanha e gerencia as inscrições recebidas
          nas suas oportunidades.
        </p>

        {mensagem && (
          <p className="painel-mensagem">{mensagem}</p>
        )}

        <section className="painel-lista">
          <div className="painel-lista-topo">
            <h2>Inscrições recebidas</h2>
            <span>
              {candidaturas.length} candidaturas
            </span>
          </div>

          {carregando ? (
            <p>Carregando candidaturas...</p>
          ) : candidaturas.length === 0 ? (
            <p>
              Você ainda não recebeu candidaturas para suas vagas.
            </p>
          ) : (
            candidaturas.map((candidatura) => (
              <article className="painel-vaga" key={candidatura.id}>
                <div>
                  <span className="painel-categoria">
                    CANDIDATURA #{candidatura.id}
                  </span>

                  <h3>
                    {candidatura.usuario?.nome || 'Candidato'}
                  </h3>

                  <p>
                    E-mail: {candidatura.usuario?.email || 'Não informado'}
                  </p>

                  <p>
                    Vaga: {candidatura.vaga?.titulo || 'Vaga'}
                  </p>

                  <small>
                    Recebida em:{' '}
                    {candidatura.dataCandidatura
                      ? new Date(
                          candidatura.dataCandidatura
                        ).toLocaleString('pt-BR')
                      : 'Data não informada'}
                  </small>

                  <p>
                    Status atual:{' '}
                    <strong>
                      {formatarStatus(candidatura.status)}
                    </strong>
                  </p>
                </div>

                <div className="painel-botoes">
                  <label>
                    Atualizar situação
                    <select
                      value={candidatura.status || 'PENDENTE'}
                      disabled={atualizando === candidatura.id}
                      onChange={(event) =>
                        atualizarStatus(
                          candidatura.id,
                          event.target.value
                        )
                      }
                    >
                      <option value="PENDENTE">Pendente</option>
                      <option value="APROVADA">Aprovada</option>
                      <option value="RECUSADA">Recusada</option>
                    </select>
                  </label>

                  {atualizando === candidatura.id && (
                    <small>Atualizando...</small>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  )
}

export default PainelCandidaturas