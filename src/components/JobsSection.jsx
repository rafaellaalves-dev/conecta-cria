import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import JobCard from './JobCard'

const API_URL = import.meta.env.VITE_API_URL

function JobsSection({ jobs }) {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [activeFilter, setActiveFilter] = useState('Tudo')
  const [applyingJob, setApplyingJob] = useState(null)
  const [applyMessages, setApplyMessages] = useState({})

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('conectacria-favorites')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'conectacria-favorites',
      JSON.stringify(savedJobs)
    )
  }, [savedJobs])

  const filters = [
    'Tudo',
    'Primeiro emprego',
    'Criativo',
    'Tecnologia',
    'Freela'
  ]

  function toggleSave(jobId) {
    setSavedJobs((currentSavedJobs) => {
      if (currentSavedJobs.includes(jobId)) {
        return currentSavedJobs.filter((id) => id !== jobId)
      }

      return [...currentSavedJobs, jobId]
    })
  }

  async function handleApply(vagaId) {
    let usuario

    try {
      usuario = JSON.parse(
        localStorage.getItem('conectacria-usuario')
      )
    } catch {
      usuario = null
    }

    if (!usuario?.id) {
      alert('Faça login para se candidatar a uma vaga.')
      navigate('/login')
      return
    }

    if (usuario.tipo === 'ADMIN') {
      setApplyMessages((current) => ({
        ...current,
        [vagaId]: 'Administradores não podem se candidatar a vagas.'
      }))
      return
    }

    setApplyingJob(vagaId)

    setApplyMessages((current) => ({
      ...current,
      [vagaId]: ''
    }))

    try {
      // Primeiro, verifica se a pessoa já se candidatou.
      const consulta = await fetch(
        `${API_URL}/api/candidaturas`
      )

      if (!consulta.ok) {
        throw new Error('Não foi possível consultar as candidaturas.')
      }

      const candidaturas = await consulta.json()

      const jaExiste = candidaturas.some((candidatura) => {
        const candidatoId =
          candidatura.usuario?.id ?? candidatura.usuarioId

        const vagaCandidaturaId =
          candidatura.vaga?.id ?? candidatura.vagaId

        return (
          Number(candidatoId) === Number(usuario.id) &&
          Number(vagaCandidaturaId) === Number(vagaId)
        )
      })

      if (jaExiste) {
        setApplyMessages((current) => ({
          ...current,
          [vagaId]: 'Você já se candidatou a esta vaga.'
        }))
        return
      }

      // Registra a candidatura no banco de dados.
      const resposta = await fetch(
        `${API_URL}/api/candidaturas`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            usuarioId: Number(usuario.id),
            vagaId: Number(vagaId),
            status: 'PENDENTE'
          })
        }
      )

      if (!resposta.ok) {
        const erro = await resposta.text()
        throw new Error(erro || 'Não foi possível registrar a candidatura.')
      }

      setApplyMessages((current) => ({
        ...current,
        [vagaId]: 'Candidatura enviada com sucesso!'
      }))

    } catch (erro) {
      console.error('Erro ao se candidatar:', erro)

      setApplyMessages((current) => ({
        ...current,
        [vagaId]: erro.message || 'Erro ao enviar candidatura.'
      }))
    } finally {
      setApplyingJob(null)
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase()

    const matchesSearch = [
      job.company,
      job.title,
      job.description,
      job.category,
      ...(job.tags || [])
    ]
      .join(' ')
      .toLowerCase()
      .includes(searchText)

    const matchesLocation = (job.location || '')
      .toLowerCase()
      .includes(location.toLowerCase())

    const matchesFilter =
      activeFilter === 'Tudo' ||
      (job.category || '').toLowerCase() === activeFilter.toLowerCase() ||
      (activeFilter === 'Freela' && (job.tags || []).includes('Freela'))

    return matchesSearch && matchesFilter && matchesLocation
  })

  return (
    <section id="vagas" className="jobs-section">

      <form
        className="search-box"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="search-input">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Cargo, habilidade ou palavra-chave"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="search-input location-input">
          <span>⌖</span>

          <input
            type="text"
            placeholder="Bairro ou cidade"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
        </label>

        <button type="submit" className="btn btn-dark">
          Buscar ↗
        </button>
      </form>

      <div className="filters">
        <span className="filter-label">FILTRAR POR:</span>

        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter ${
              activeFilter === filter ? 'active' : ''
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="jobs-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              category={job.category}
              categoryClass={job.categoryClass}
              icon={job.icon}
              iconClass={job.iconClass}
              company={job.company}
              title={job.title}
              description={job.description}
              tags={job.tags || []}
              salary={job.salary}
              payment={job.payment}
              location={job.location}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={() => toggleSave(job.id)}
              onApply={handleApply}
              applying={applyingJob === job.id}
              applyMessage={applyMessages[job.id]}
            />
          ))
        ) : (
          <p>Nenhuma vaga encontrada. Tente outra pesquisa!</p>
        )}
      </div>

    </section>
  )
}

export default JobsSection