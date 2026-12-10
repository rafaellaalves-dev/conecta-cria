
package conectacria.service;

import conectacria.dto.PerfilProfissionalDTO;
import conectacria.model.PerfilProfissional;
import conectacria.model.Usuario;
import conectacria.repository.PerfilProfissionalRepository;
import conectacria.repository.UsuarioRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PerfilProfissionalService {

    private final PerfilProfissionalRepository perfilRepository;
    private final UsuarioRepository usuarioRepository;

    public PerfilProfissionalService(
            PerfilProfissionalRepository perfilRepository,
            UsuarioRepository usuarioRepository) {
        this.perfilRepository = perfilRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public PerfilProfissional cadastrar(PerfilProfissionalDTO dados) {

        if (perfilRepository.findByUsuario_Id(dados.getUsuarioId()).isPresent()) {
            throw new RuntimeException("Este usuário já possui um perfil.");
        }

        Usuario usuario = usuarioRepository.findById(dados.getUsuarioId())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado."));

        PerfilProfissional perfil = new PerfilProfissional();
        perfil.setUsuario(usuario);
        preencherPerfil(perfil, dados);

        return perfilRepository.save(perfil);
    }

    public List<PerfilProfissional> listarTodos() {
        return perfilRepository.findAll();
    }

    public PerfilProfissional buscarPorId(Long id) {
        return perfilRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Perfil não encontrado."));
    }

    public PerfilProfissional buscarPorUsuario(Long usuarioId) {
        return perfilRepository.findByUsuario_Id(usuarioId)
                .orElseThrow(() -> new RuntimeException("Perfil não encontrado."));
    }

    public PerfilProfissional atualizar(Long id, PerfilProfissionalDTO dados) {
        PerfilProfissional perfil = buscarPorId(id);
        preencherPerfil(perfil, dados);
        return perfilRepository.save(perfil);
    }

    private void preencherPerfil(
            PerfilProfissional perfil,
            PerfilProfissionalDTO dados) {

        perfil.setApresentacao(dados.getApresentacao());
        perfil.setHabilidades(dados.getHabilidades());
        perfil.setExperiencia(dados.getExperiencia());
        perfil.setLocalizacao(dados.getLocalizacao());
        perfil.setPortfolioUrl(dados.getPortfolioUrl());
    }

    public void excluir(Long id) {
        PerfilProfissional perfil = buscarPorId(id);
        perfilRepository.delete(perfil);
    }
}
