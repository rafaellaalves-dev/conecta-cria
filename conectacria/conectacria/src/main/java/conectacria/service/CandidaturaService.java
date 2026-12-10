
package conectacria.service;

import conectacria.dto.CandidaturaDTO;
import conectacria.model.Candidatura;
import conectacria.model.Usuario;
import conectacria.model.Vaga;
import conectacria.repository.CandidaturaRepository;
import conectacria.repository.UsuarioRepository;
import conectacria.repository.VagaRepository;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CandidaturaService {

    private final CandidaturaRepository candidaturaRepository;
    private final UsuarioRepository usuarioRepository;
    private final VagaRepository vagaRepository;

    public CandidaturaService(
            CandidaturaRepository candidaturaRepository,
            UsuarioRepository usuarioRepository,
            VagaRepository vagaRepository) {

        this.candidaturaRepository = candidaturaRepository;
        this.usuarioRepository = usuarioRepository;
        this.vagaRepository = vagaRepository;
    }

    private Usuario buscarEmpresa(Long empresaId) {
        Usuario empresa = usuarioRepository.findById(empresaId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Empresa não encontrada."
                ));

        if (!"EMPRESA".equals(empresa.getTipo())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Somente empresas podem gerenciar candidaturas."
            );
        }

        return empresa;
    }

    public Candidatura cadastrar(CandidaturaDTO dados) {

        if (dados.getUsuarioId() == null || dados.getVagaId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Usuário e vaga são obrigatórios."
            );
        }

        Usuario usuario = usuarioRepository.findById(dados.getUsuarioId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuário não encontrado."
                ));

        if (!"CANDIDATO".equals(usuario.getTipo())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Somente candidatos podem se candidatar."
            );
        }

        Vaga vaga = vagaRepository.findById(dados.getVagaId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Vaga não encontrada."
                ));

        if (Boolean.FALSE.equals(vaga.getAtiva())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Esta vaga não está mais disponível."
            );
        }

        boolean jaExiste =
                candidaturaRepository.existsByUsuario_IdAndVaga_Id(
                        dados.getUsuarioId(),
                        dados.getVagaId()
                );

        if (jaExiste) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Você já se candidatou a esta vaga."
            );
        }

        Candidatura candidatura = new Candidatura();
        candidatura.setUsuario(usuario);
        candidatura.setVaga(vaga);
        candidatura.setDataCandidatura(LocalDateTime.now());
        candidatura.setStatus("PENDENTE");

        return candidaturaRepository.save(candidatura);
    }

    public List<Candidatura> listarTodas() {
        return candidaturaRepository.findAll();
    }

    public List<Candidatura> listarPorUsuario(Long usuarioId) {

        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuário não encontrado."
                ));

        if (!"CANDIDATO".equals(usuario.getTipo())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Esta consulta é exclusiva para candidatos."
            );
        }

        return candidaturaRepository
                .findAllByUsuario_IdOrderByDataCandidaturaDesc(usuarioId);
    }

    // A empresa consulta somente candidaturas das próprias vagas
    public List<Candidatura> listarPorEmpresa(Long empresaId) {
        buscarEmpresa(empresaId);

        return candidaturaRepository
                .findAllByVaga_Usuario_IdOrderByDataCandidaturaDesc(
                        empresaId
                );
    }

    public List<Candidatura> listarPorVaga(Long vagaId) {

        if (!vagaRepository.existsById(vagaId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Vaga não encontrada."
            );
        }

        return candidaturaRepository.findAllByVaga_Id(vagaId);
    }

    public Candidatura buscarPorId(Long id) {
        return candidaturaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Candidatura não encontrada."
                ));
    }

    // Empresa altera somente o status de uma candidatura da própria vaga
    public Candidatura atualizarStatus(
            Long candidaturaId,
            Long empresaId,
            String novoStatus) {

        buscarEmpresa(empresaId);

        Candidatura candidatura = buscarPorId(candidaturaId);

        if (candidatura.getVaga().getUsuario() == null ||
                !candidatura.getVaga().getUsuario().getId()
                        .equals(empresaId)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Esta candidatura não pertence às suas vagas."
            );
        }

        if (novoStatus == null ||
                !List.of("PENDENTE", "APROVADA", "RECUSADA")
                        .contains(novoStatus.toUpperCase())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Status inválido. Use PENDENTE, APROVADA ou RECUSADA."
            );
        }

        candidatura.setStatus(novoStatus.toUpperCase());

        return candidaturaRepository.save(candidatura);
    }

    public void excluir(Long id) {
        Candidatura candidatura = buscarPorId(id);
        candidaturaRepository.delete(candidatura);
    }
}
