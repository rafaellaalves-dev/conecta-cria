
package conectacria.repository;

import conectacria.model.PerfilProfissional;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PerfilProfissionalRepository
        extends JpaRepository<PerfilProfissional, Long> {

    Optional<PerfilProfissional> findByUsuario_Id(Long usuarioId);
}
