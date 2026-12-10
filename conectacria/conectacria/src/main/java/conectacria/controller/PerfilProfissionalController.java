
package conectacria.controller;

import conectacria.dto.PerfilProfissionalDTO;
import conectacria.model.PerfilProfissional;
import conectacria.service.PerfilProfissionalService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/perfis")
@CrossOrigin(origins = "http://localhost:5173")
public class PerfilProfissionalController {

    private final PerfilProfissionalService perfilService;

    public PerfilProfissionalController(PerfilProfissionalService perfilService) {
        this.perfilService = perfilService;
    }

    @PostMapping
    public ResponseEntity<PerfilProfissional> cadastrar(
            @RequestBody PerfilProfissionalDTO dados) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(perfilService.cadastrar(dados));
    }

    @GetMapping
    public List<PerfilProfissional> listarTodos() {
        return perfilService.listarTodos();
    }

    @GetMapping("/{id}")
    public PerfilProfissional buscarPorId(@PathVariable Long id) {
        return perfilService.buscarPorId(id);
    }

    
    @GetMapping("/usuario/{usuarioId}")
public ResponseEntity<PerfilProfissional> buscarPorUsuario(
        @PathVariable Long usuarioId) {

    try {
        return ResponseEntity.ok(
            perfilService.buscarPorUsuario(usuarioId)
        );
    } catch (RuntimeException erro) {
        return ResponseEntity.notFound().build();
    }
}
    

    @PutMapping("/{id}")
    public PerfilProfissional atualizar(
            @PathVariable Long id,
            @RequestBody PerfilProfissionalDTO dados) {

        return perfilService.atualizar(id, dados);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        perfilService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
