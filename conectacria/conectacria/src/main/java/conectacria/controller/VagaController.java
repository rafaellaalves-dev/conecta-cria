
package conectacria.controller;

import conectacria.model.Vaga;
import conectacria.service.VagaService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/vagas")
@CrossOrigin(origins = "http://localhost:5173")
public class VagaController {

    private final VagaService vagaService;

    public VagaController(VagaService vagaService) {
        this.vagaService = vagaService;
    }

    // Publica uma vaga vinculada à empresa
    @PostMapping
    public ResponseEntity<Vaga> cadastrar(
            @RequestParam Long usuarioId,
            @RequestBody Vaga vaga) {

        Vaga novaVaga = vagaService.cadastrar(vaga, usuarioId);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(novaVaga);
    }

    // Lista todas as vagas publicadas
    @GetMapping
    public List<Vaga> listarTodas() {
        return vagaService.listarTodas();
    }

    // Lista somente as vagas da empresa
    @GetMapping("/minhas/{usuarioId}")
    public List<Vaga> listarMinhas(@PathVariable Long usuarioId) {
        return vagaService.listarPorEmpresa(usuarioId);
    }

    @GetMapping("/{id}")
    public Vaga buscarPorId(@PathVariable Long id) {
        return vagaService.buscarPorId(id);
    }

    // Atualiza uma vaga, verificando sua empresa responsável
    @PutMapping("/{id}")
    public Vaga atualizar(
            @PathVariable Long id,
            @RequestParam Long usuarioId,
            @RequestBody Vaga vaga) {

        return vagaService.atualizar(id, vaga, usuarioId);
    }

    // Exclui uma vaga, verificando sua empresa responsável
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(
            @PathVariable Long id,
            @RequestParam Long usuarioId) {

        vagaService.excluir(id, usuarioId);

        return ResponseEntity.noContent().build();
    }
}
