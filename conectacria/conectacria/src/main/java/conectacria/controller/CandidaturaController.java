
package conectacria.controller;

import conectacria.dto.CandidaturaDTO;
import conectacria.model.Candidatura;
import conectacria.service.CandidaturaService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/candidaturas")
@CrossOrigin(origins = "http://localhost:5173")
public class CandidaturaController {

    private final CandidaturaService candidaturaService;

    public CandidaturaController(CandidaturaService candidaturaService) {
        this.candidaturaService = candidaturaService;
    }

    // Candidato envia uma candidatura
    @PostMapping
    public ResponseEntity<Candidatura> cadastrar(
            @RequestBody CandidaturaDTO dados) {

        Candidatura nova = candidaturaService.cadastrar(dados);

        return ResponseEntity.status(HttpStatus.CREATED).body(nova);
    }

    // Consulta geral mantida para compatibilidade
    @GetMapping
    public List<Candidatura> listarTodas() {
        return candidaturaService.listarTodas();
    }

    // Candidato consulta suas próprias candidaturas
    @GetMapping("/usuario/{usuarioId}")
    public List<Candidatura> listarPorUsuario(
            @PathVariable Long usuarioId) {

        return candidaturaService.listarPorUsuario(usuarioId);
    }

    // Empresa consulta candidaturas recebidas nas próprias vagas
    @GetMapping("/empresa/{empresaId}")
    public List<Candidatura> listarPorEmpresa(
            @PathVariable Long empresaId) {

        return candidaturaService.listarPorEmpresa(empresaId);
    }

    @GetMapping("/vaga/{vagaId}")
    public List<Candidatura> listarPorVaga(
            @PathVariable Long vagaId) {

        return candidaturaService.listarPorVaga(vagaId);
    }

    @GetMapping("/{id}")
    public Candidatura buscarPorId(@PathVariable Long id) {
        return candidaturaService.buscarPorId(id);
    }

    // Empresa aprova, recusa ou mantém pendente
    @PutMapping("/{id}/status")
    public Candidatura atualizarStatus(
            @PathVariable Long id,
            @RequestParam Long empresaId,
            @RequestBody Map<String, String> dados) {

        return candidaturaService.atualizarStatus(
                id,
                empresaId,
                dados.get("status")
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        candidaturaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
