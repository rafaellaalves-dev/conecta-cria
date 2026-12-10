
package conectacria.repository;

import conectacria.model.Vaga;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VagaRepository extends JpaRepository<Vaga, Long> {

    List<Vaga> findByUsuario_Id(Long usuarioId);

}
