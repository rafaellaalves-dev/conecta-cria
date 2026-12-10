
package conectacria.service;

import conectacria.model.Vaga;
import conectacria.model.Usuario;
import conectacria.repository.VagaRepository;
import conectacria.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VagaService {

    private final VagaRepository vagaRepository;
    private final UsuarioRepository usuarioRepository;

    public VagaService(
            VagaRepository vagaRepository,
            UsuarioRepository usuarioRepository) {
        this.vagaRepository = vagaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // Busca e valida se o usuário é uma empresa
    private Usuario buscarEmpresa(Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() ->
                        new RuntimeException("Empresa não encontrada"));

        if (!"EMPRESA".equals(usuario.getTipo())) {
            throw new RuntimeException(
                    "Somente empresas podem gerenciar vagas");
        }

        return usuario;
    }

    // Cadastra uma vaga vinculada à empresa
    public Vaga cadastrar(Vaga vaga, Long usuarioId) {
        Usuario empresa = buscarEmpresa(usuarioId);

        vaga.setUsuario(empresa);
        vaga.setEmpresa(empresa.getNome());

        return vagaRepository.save(vaga);
    }

    // Lista todas as vagas para a página pública
    public List<Vaga> listarTodas() {
        return vagaRepository.findAll();
    }

    // Lista somente as vagas de uma empresa
    public List<Vaga> listarPorEmpresa(Long usuarioId) {
        buscarEmpresa(usuarioId);
        return vagaRepository.findByUsuario_Id(usuarioId);
    }

    public Vaga buscarPorId(Long id) {
        return vagaRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Vaga não encontrada"));
    }

    // Confere se a vaga pertence à empresa antes de editar ou excluir
    private Vaga buscarVagaDaEmpresa(Long id, Long usuarioId) {
        buscarEmpresa(usuarioId);

        Vaga vaga = buscarPorId(id);

        if (vaga.getUsuario() == null ||
                !vaga.getUsuario().getId().equals(usuarioId)) {
            throw new RuntimeException(
                    "Você não tem permissão para alterar esta vaga");
        }

        return vaga;
    }

    public Vaga atualizar(Long id, Vaga dados, Long usuarioId) {
        Vaga vaga = buscarVagaDaEmpresa(id, usuarioId);

        vaga.setTitulo(dados.getTitulo());
        vaga.setDescricao(dados.getDescricao());
        vaga.setCategoria(dados.getCategoria());
        vaga.setLocalizacao(dados.getLocalizacao());
        vaga.setSalario(dados.getSalario());
        vaga.setTipoPagamento(dados.getTipoPagamento());
        vaga.setModalidade(dados.getModalidade());
        vaga.setTipoContrato(dados.getTipoContrato());

        if (dados.getAtiva() != null) {
            vaga.setAtiva(dados.getAtiva());
        }

        // Mantém a empresa original e o vínculo com seu usuário
        vaga.setEmpresa(vaga.getUsuario().getNome());

        return vagaRepository.save(vaga);
    }

    public void excluir(Long id, Long usuarioId) {
        Vaga vaga = buscarVagaDaEmpresa(id, usuarioId);
        vagaRepository.delete(vaga);
    }
}
