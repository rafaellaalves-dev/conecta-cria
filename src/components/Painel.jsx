import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Painel.css'

const API = `${import.meta.env.VITE_API_URL}/api/vagas`

function Painel() {
  const navigate = useNavigate()

  const [usuario] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('conectacria-usuario') || 'null'
      )
    } catch {
      return null
    }
  })

  const formularioInicial = {
    titulo: '',
    empresa: usuario?.nome || '',
    descricao: '',
    categoria: '',
    localizacao: '',
    salario: '',
    tipoPagamento: '',
    modalidade: '',
    tipoContrato: '',
    ativa: true
  }

  const [vagas, setVagas] = useState([])
  const [formulario, setFormulario] = useState(formularioInicial)
  const [editandoId, setEditandoId] = useState(null)
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)

  // Sair da conta empresarial
  function sair() {
    localStorage.removeItem('conectacria-usuario')

    window.dispatchEvent(new Event('conectacria-login'))

    navigate('/', { replace: true })
  }

  // Busca somente as vagas da empresa logada
  async function carregarVagas() {
    if (!usuario?.id || usuario.tipo !== 'EMPRESA') {
      setMensagem('Acesso permitido somente para empresas.')
      return
    }

    try {
      const resposta = await fetch(
        `${API}/minhas/${usuario.id}`
      )

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar suas vagas.')
      }

      const dados = await resposta.json()
      setVagas(dados)

    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  useEffect(() => {
    if (!usuario || usuario.tipo !== 'EMPRESA') {
      navigate('/login', { replace: true })
      return
    }

    carregarVagas()
  }, [])

  function atualizarCampo(event) {
    const { name, value, type, checked } = event.target

    setFormulario({
      ...formulario,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  // Cadastra ou atualiza uma oportunidade
  async function salvarVaga(event) {
    event.preventDefault()

    if (!usuario?.id || usuario.tipo !== 'EMPRESA') {
      setMensagem('Somente empresas podem cadastrar vagas.')
      return
    }

    setCarregando(true)
    setMensagem('')

    const metodo = editandoId ? 'PUT' : 'POST'

    const url = editandoId
      ? `${API}/${editandoId}?usuarioId=${usuario.id}`
      : `${API}?usuarioId=${usuario.id}`

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formulario,
          empresa: usuario.nome
        })
      })

      if (!resposta.ok) {
        const erro = await resposta.text()
        throw new Error(erro || 'Erro ao salvar a vaga.')
      }

      setMensagem(
        editandoId
          ? 'Vaga atualizada com sucesso!'
          : 'Vaga cadastrada com sucesso!'
      )

      setFormulario(formularioInicial)
      setEditandoId(null)

      await carregarVagas()

    } catch (erro) {
      setMensagem(erro.message)
    } finally {
      setCarregando(false)
    }
  }

  // Preenche o formulário para edição
  function editarVaga(vaga) {
    setFormulario({
      titulo: vaga.titulo || '',
      empresa: usuario.nome || '',
      descricao: vaga.descricao || '',
      categoria: vaga.categoria || '',
      localizacao: vaga.localizacao || '',
      salario: vaga.salario || '',
      tipoPagamento: vaga.tipoPagamento || '',
      modalidade: vaga.modalidade || '',
      tipoContrato: vaga.tipoContrato || '',
      ativa: vaga.ativa !== false
    })

    setEditandoId(vaga.id)
    setMensagem('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Exclui uma vaga da própria empresa
  async function excluirVaga(id) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir esta vaga?'
    )

    if (!confirmar) return

    try {
      const resposta = await fetch(
        `${API}/${id}?usuarioId=${usuario.id}`,
        {
          method: 'DELETE'
        }
      )

      if (!resposta.ok) {
        const erro = await resposta.text()
        throw new Error(erro || 'Não foi possível excluir a vaga.')
      }

      setMensagem('Vaga excluída com sucesso!')

      if (editandoId === id) {
        cancelarEdicao()
      }

      await carregarVagas()

    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  function cancelarEdicao() {
    setFormulario(formularioInicial)
    setEditandoId(null)
    setMensagem('')
  }

  // Bloqueio para quem não é empresa
  if (!usuario || usuario.tipo !== 'EMPRESA') {
    return (
      <main className="painel-page">
        <header className="painel-header">
          <Link to="/" className="painel-logo">
            CONECTA CRIA<span>.</span>
          </Link>

          <Link to="/" className="painel-voltar">
            ← Voltar ao site
          </Link>
        </header>

        <section className="painel-conteudo">
          <h1>Acesso exclusivo para empresas.</h1>
          <p>Entre com sua conta empresarial para gerenciar vagas.</p>

          <Link to="/login" className="painel-voltar">
            Entrar na minha conta
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="painel-page">
      <header className="painel-header">
        <Link to="/painel" className="painel-logo">
          CONECTA CRIA<span>.</span>
        </Link>

        <button
          type="button"
          className="painel-voltar"
          onClick={sair}
        >
          Sair
        </button>
      </header>

      <section className="painel-conteudo">

        <span className="painel-etiqueta">
          ÁREA DA EMPRESA
        </span>

        <h1>Painel de <span>vagas.</span></h1>

        <p>
          Bem-vinda, <strong>{usuario.nome}</strong>!
          {' '}Gerencie as oportunidades da sua empresa.
        </p>

        <div className="painel-acoes">
          <Link to="/candidaturas" className="painel-voltar">
            Ver candidaturas ↗
          </Link>

          <Link to="/talentos" className="painel-voltar">
            Encontrar talentos ↗
          </Link>
        </div>

        <form className="painel-form" onSubmit={salvarVaga}>
          <h2>
            {editandoId
              ? 'Editar oportunidade'
              : 'Cadastrar oportunidade'}
          </h2>

          <label>
            Nome da empresa
            <input
              name="empresa"
              value={usuario.nome || ''}
              disabled
            />
          </label>

          <label>
            Título da vaga
            <input
              name="titulo"
              value={formulario.titulo}
              onChange={atualizarCampo}
              placeholder="Ex.: Assistente administrativo"
              required
            />
          </label>

          <label>
            Descrição
            <textarea
              name="descricao"
              value={formulario.descricao}
              onChange={atualizarCampo}
              required
            />
          </label>

          <div className="painel-grid">
            <label>
              Categoria
              <input
                name="categoria"
                placeholder="Tecnologia, Criativo..."
                value={formulario.categoria}
                onChange={atualizarCampo}
                required
              />
            </label>

            <label>
              Localização
              <input
                name="localizacao"
                placeholder="Bangu, Rio de Janeiro"
                value={formulario.localizacao}
                onChange={atualizarCampo}
              />
            </label>

            <label>
              Salário
              <input
                name="salario"
                placeholder="R$ 2.400–3.000"
                value={formulario.salario}
                onChange={atualizarCampo}
              />
            </label>

            <label>
              Tipo de pagamento
              <input
                name="tipoPagamento"
                placeholder="Por mês, por projeto..."
                value={formulario.tipoPagamento}
                onChange={atualizarCampo}
              />
            </label>

            <label>
              Modalidade
              <select
                name="modalidade"
                value={formulario.modalidade}
                onChange={atualizarCampo}
              >
                <option value="">Selecione</option>
                <option value="Presencial">Presencial</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Remoto">Remoto</option>
              </select>
            </label>

            <label>
              Tipo de contrato
              <select
                name="tipoContrato"
                value={formulario.tipoContrato}
                onChange={atualizarCampo}
              >
                <option value="">Selecione</option>
                <option value="CLT">CLT</option>
                <option value="Freela">Freela</option>
                <option value="Estágio">Estágio</option>
                <option value="Temporário">Temporário</option>
                <option value="Jovem Aprendiz">Jovem Aprendiz</option>
              </select>
            </label>
          </div>

          <label className="painel-checkbox">
            <input
              type="checkbox"
              name="ativa"
              checked={formulario.ativa}
              onChange={atualizarCampo}
            />
            Vaga ativa e visível no site
          </label>

          <div className="painel-acoes">
            <button type="submit" disabled={carregando}>
              {carregando
                ? 'Salvando...'
                : editandoId
                  ? 'Salvar alterações'
                  : 'Cadastrar vaga ↗'}
            </button>

            {editandoId && (
              <button
                type="button"
                className="painel-cancelar"
                onClick={cancelarEdicao}
              >
                Cancelar
              </button>
            )}
          </div>

          {mensagem && (
            <p className="painel-mensagem">{mensagem}</p>
          )}
        </form>

        <section className="painel-lista">
          <div className="painel-lista-topo">
            <h2>Minhas vagas</h2>
            <span>{vagas.length} oportunidades</span>
          </div>

          {vagas.length === 0 ? (
            <p>Nenhuma vaga cadastrada ainda.</p>
          ) : (
            vagas.map((vaga) => (
              <article className="painel-vaga" key={vaga.id}>
                <div>
                  <span className="painel-categoria">
                    {vaga.categoria}
                  </span>

                  <h3>{vaga.titulo}</h3>

                  <p>
                    {vaga.empresa} · {vaga.localizacao}
                  </p>

                  <small>
                    {vaga.ativa === false ? 'Inativa' : 'Ativa'}
                    {' · '}
                    {vaga.modalidade}
                    {' · '}
                    {vaga.tipoContrato}
                  </small>
                </div>

                <div className="painel-botoes">
                  <button
                    type="button"
                    onClick={() => editarVaga(vaga)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    className="painel-excluir"
                    onClick={() => excluirVaga(vaga.id)}
                  >
                    Excluir
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  )
}

export default Painel