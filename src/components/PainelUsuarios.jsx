import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Painel.css'

const API = `${import.meta.env.VITE_API_URL}/api/usuarios`

const inicial = {
  nome: '',
  email: '',
  senha: '',
  tipo: 'CANDIDATO'
}

function PainelUsuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [formulario, setFormulario] = useState(inicial)
  const [editandoId, setEditandoId] = useState(null)
  const [mensagem, setMensagem] = useState('')

  async function carregarUsuarios() {
    try {
      const resposta = await fetch(API)
      if (!resposta.ok) throw new Error('Erro ao carregar usuários.')
      setUsuarios(await resposta.json())
    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  useEffect(() => {
    carregarUsuarios()
  }, [])

  function alterarCampo(event) {
    setFormulario({
      ...formulario,
      [event.target.name]: event.target.value
    })
  }

  function prepararEdicao(usuario) {
    setFormulario({
      nome: usuario.nome || '',
      email: usuario.email || '',
      senha: '',
      tipo: usuario.tipo || 'CANDIDATO'
    })
    setEditandoId(usuario.id)
    setMensagem('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function salvarUsuario(event) {
    event.preventDefault()
    setMensagem('')

    const dados = { ...formulario }

    // Na edição, senha vazia significa manter a senha atual.
    if (editandoId && !dados.senha.trim()) {
      delete dados.senha
    }

    try {
      const resposta = await fetch(
        editandoId ? `${API}/${editandoId}` : API,
        {
          method: editandoId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(dados)
        }
      )

      if (!resposta.ok) {
        const erro = await resposta.text()
        throw new Error(erro || 'Não foi possível salvar o usuário.')
      }

      setMensagem(
        editandoId
          ? 'Usuário atualizado!'
          : 'Usuário cadastrado!'
      )

      setFormulario(inicial)
      setEditandoId(null)
      await carregarUsuarios()

    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  async function excluirUsuario(id) {
    if (!window.confirm('Deseja excluir este usuário?')) return

    try {
      const resposta = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      if (!resposta.ok) {
        throw new Error(
          'Não foi possível excluir. Verifique se existem candidaturas vinculadas.'
        )
      }

      setMensagem('Usuário excluído!')
      await carregarUsuarios()

    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  function cancelarEdicao() {
    setFormulario(inicial)
    setEditandoId(null)
    setMensagem('')
  }

  return (
    <main className="painel-page">
      <header className="painel-header">
        <Link to="/" className="painel-logo">
          CONECTA CRIA<span>.</span>
        </Link>
        <Link to="/painel" className="painel-voltar">
          ← Painel de vagas
        </Link>
      </header>

      <section className="painel-conteudo">
        <span className="painel-etiqueta">GERENCIAMENTO</span>
        <h1>Usuários<span>.</span></h1>
        <p>Gerencie os perfis cadastrados no Conecta Cria.</p>

        <form className="painel-form" onSubmit={salvarUsuario}>
          <h2>{editandoId ? 'Editar usuário' : 'Cadastrar usuário'}</h2>

          <label>
            Nome completo
            <input
              name="nome"
              value={formulario.nome}
              onChange={alterarCampo}
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="email"
              value={formulario.email}
              onChange={alterarCampo}
              required
            />
          </label>

          <label>
            {editandoId
              ? 'Nova senha (deixe vazia para manter)'
              : 'Senha'}
            <input
              type="password"
              name="senha"
              value={formulario.senha}
              onChange={alterarCampo}
              required={!editandoId}
              minLength={6}
            />
          </label>

          <label>
            Tipo de usuário
            <select
              name="tipo"
              value={formulario.tipo}
              onChange={alterarCampo}
            >
              <option value="CANDIDATO">Candidato</option>
              <option value="EMPRESA">Empresa</option>
              <option value="ADMIN">Administrador</option>
            </select>
          </label>

          <div className="painel-acoes">
            <button type="submit">
              {editandoId ? 'Salvar alterações' : 'Cadastrar usuário'}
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

          {mensagem && <p className="painel-mensagem">{mensagem}</p>}
        </form>

        <section className="painel-lista">
          <div className="painel-lista-topo">
            <h2>Usuários cadastrados</h2>
            <span>{usuarios.length} perfis</span>
          </div>

          {usuarios.map((usuario) => (
            <article className="painel-vaga" key={usuario.id}>
              <div>
                <span className="painel-categoria">
                  {usuario.tipo}
                </span>
                <h3>{usuario.nome}</h3>
                <p>{usuario.email}</p>
              </div>

              <div className="painel-botoes">
                <button
                  type="button"
                  onClick={() => prepararEdicao(usuario)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  className="painel-excluir"
                  onClick={() => excluirUsuario(usuario.id)}
                >
                  Excluir
                </button>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  )
}

export default PainelUsuarios