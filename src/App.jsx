import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import Header from './components/Header'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import JobsSection from './components/JobsSection'
import HomeSections from './components/HomeSections'

import CadastroEmpresa from './components/CadastroEmpresa'
import Login from './components/Login'
import LoginEmpresa from './components/LoginEmpresa'
import Cadastro from './components/Cadastro'

import Painel from './components/Painel'
import PainelCandidaturas from './components/PainelCandidaturas'
import PainelUsuarios from './components/PainelUsuarios'
import MinhasCandidaturas from './components/MinhasCandidaturas'

import Perfil from './components/Perfil'
import Talentos from './components/Talentos'

import './App.css'

const API_URL = import.meta.env.VITE_API_URL

function Home() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function carregarVagas() {
      try {
        const response = await fetch(
          `${API_URL}/api/vagas`
        )

        if (!response.ok) {
          throw new Error('Não foi possível carregar as vagas.')
        }

        const dados = await response.json()

        const vagasFormatadas = dados
          .filter((vaga) => vaga.ativa !== false)
          .map((vaga) => {
            const categoria = vaga.categoria || 'OPORTUNIDADE'

            let categoryClass = 'purple'
            let iconClass = 'purple'
            let icon = '↗'

            if (categoria.toLowerCase().includes('criativo')) {
              categoryClass = 'orange'
              iconClass = 'coral'
              icon = '✳'
            } else if (categoria.toLowerCase().includes('primeiro')) {
              categoryClass = 'blue'
              iconClass = 'sky'
              icon = '↗'
            } else if (categoria.toLowerCase().includes('audiovisual')) {
              categoryClass = 'pink'
              iconClass = 'rose'
              icon = '▶'
            }

            const tags = [
              vaga.modalidade,
              vaga.tipoContrato
            ].filter(Boolean)

            if (vaga.tipoPagamento) {
              tags.push(vaga.tipoPagamento)
            }

            return {
              id: vaga.id,
              category: categoria.toUpperCase(),
              categoryClass,
              icon,
              iconClass,
              company: vaga.empresa,
              title: vaga.titulo,
              description: vaga.descricao || '',
              tags,
              salary: vaga.salario || 'A combinar',
              payment: vaga.tipoPagamento || '',
              location: vaga.localizacao || ''
            }
          })

        setJobs(vagasFormatadas)

      } catch (erro) {
        setError(erro.message)

      } finally {
        setLoading(false)
      }
    }

    carregarVagas()
  }, [])

  return (
    <>
      <Header />
      <Hero />
      <Ticker />

      {loading && (
        <p className="auth-message">
          Carregando oportunidades...
        </p>
      )}

      {error && (
        <p className="auth-message">
          {error}
        </p>
      )}

      {!loading && !error && (
        <JobsSection jobs={jobs} />
      )}

      <HomeSections />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        {/* Cadastro e login */}
        <Route path="/login" element={<Login />} />
        <Route path="/login-empresa" element={<LoginEmpresa />} />
        <Route path="/cadastro" element={<Cadastro />} />

        <Route
          path="/cadastro-empresa"
          element={<CadastroEmpresa />}
        />

        {/* Área da empresa */}
        <Route path="/painel" element={<Painel />} />

        <Route
          path="/candidaturas"
          element={<PainelCandidaturas />}
        />

        <Route path="/talentos" element={<Talentos />} />

        {/* Área do candidato */}
        <Route
          path="/minhas-candidaturas"
          element={<MinhasCandidaturas />}
        />

        <Route path="/perfil" element={<Perfil />} />

        {/* Outras páginas */}
        <Route path="/usuarios" element={<PainelUsuarios />} />

        {/* Página não encontrada */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App