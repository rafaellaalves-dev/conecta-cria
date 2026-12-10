import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './MinhasCandidaturas.css'

const API = `${import.meta.env.VITE_API_URL}/api/candidaturas`

function MinhasCandidaturas() {
  const navigate = useNavigate()

  const [candidaturas, setCandidaturas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarCandidaturas() {
      let usuario

      try {
        usuario = JSON.parse(
          localStorage.getItem('conectacria-usuario')
        )
      } catch {
        usuario = null
      }

      if (!usuario?.id || usuario.tipo !== 'CANDIDATO') {
        navigate('/login', { replace: true })
        setCarregando(false)
        return
      }

      try {
        const resposta = await fetch(
          `${API}/usuario/${usuario.id}`
        )

        if (!resposta.ok) {
          throw new Error(
            'Não foi possível carregar suas candidaturas.'
          )
        }

        const dados = await resposta.json()
        setCandidaturas(dados)

      } catch (erro) {
        setErro(erro.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarCandidaturas()
  }, [navigate])

  function formatarStatus(status) {
    const normalizado = (status || 'PENDENTE').toUpperCase()

    const nomes = {
      PENDENTE: 'Pendente',
      APROVADA: 'Aprovada',
      RECUSADA: 'Não selecionada'
    }

    return nomes[normalizado] || normalizado.replaceAll('_', ' ')
  }

  function classeStatus(status) {
    const normalizado = (status || 'PENDENTE').toUpperCase()

    if (normalizado === 'APROVADA') return 'status-aprovada'
    if (normalizado === 'RECUSADA') return 'status-rejeitada'

    return 'status-pendente'
  }

  return (
    <main className="minhas-page">
      <header className="minhas-header">
        <Link to="/" className="minhas-logo">
          <strong>CC</strong>
          <span>CONECTA<br />CRIA.</span>
        </Link>

        <Link to="/" className="minhas-voltar">
          ← Voltar ao início
        </Link>
      </header>

      <section className="minhas-intro">
        <span>SEU CAMINHO PROFISSIONAL</span>

        <h1>
          Minhas <strong>candidaturas.</strong>
        </h1>

        <p>
          Acompanhe suas oportunidades e veja como está o andamento
          de cada processo seletivo.
        </p>
      </section>

      <section className="minhas-conteudo">
        {carregando && (
          <p>Carregando suas candidaturas...</p>
        )}

        {!carregando && erro && (
          <p className="minhas-mensagem">{erro}</p>
        )}

        {!carregando && !erro && candidaturas.length === 0 && (
          <div className="minhas-vazio">
            <h2>Seu próximo passo começa aqui.</h2>

            <p>
              Você ainda não se candidatou a nenhuma vaga.
              Explore as oportunidades disponíveis!
            </p>

            <Link to="/#vagas" className="minhas-botao">
              Encontrar vagas ↗
            </Link>
          </div>
        )}

        {!carregando && !erro && candidaturas.length > 0 && (
          <>
            <div className="minhas-resumo">
              <strong>{candidaturas.length}</strong>

              <span>
                {candidaturas.length === 1
                  ? ' candidatura enviada'
                  : ' candidaturas enviadas'}
              </span>
            </div>

            {candidaturas.map((item) => (
              <article className="minha-candidatura" key={item.id}>
                <div className="minha-candidatura-topo">
                  <div>
                    <h2>
                      {item.vaga?.titulo || 'Vaga cadastrada'}
                    </h2>

                    <p>
                      {item.vaga?.empresa || 'Empresa'}
                    </p>
                  </div>

                  <span
                    className={`status-candidatura ${classeStatus(item.status)}`}
                  >
                    {formatarStatus(item.status)}
                  </span>
                </div>

                <div className="minha-candidatura-detalhes">
                  <span>
                    ⌖ {item.vaga?.localizacao || 'Local não informado'}
                  </span>

                  <span>
                    Data:{' '}
                    {item.dataCandidatura
                      ? new Date(
                          item.dataCandidatura
                        ).toLocaleDateString('pt-BR')
                      : 'Não informada'}
                  </span>
                </div>

                <p className="minha-status-info">
                  {item.status === 'APROVADA'
                    ? 'Parabéns! Sua candidatura foi aprovada.'
                    : item.status === 'RECUSADA'
                    ? 'Esta candidatura foi encerrada. Continue buscando oportunidades!'
                    : 'Sua candidatura foi registrada e aguarda análise da empresa.'}
                </p>
              </article>
            ))}
          </>
        )}
      </section>
    </main>
  )
}

export default MinhasCandidaturas