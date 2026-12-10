
package conectacria.repository;

import conectacria.model.Candidatura;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CandidaturaRepository
        extends JpaRepository<Candidatura, Long> {

    boolean existsByUsuario_IdAndVaga_Id(
            Long usuarioId,
            Long vagaId
    );

    List<Candidatura> findAllByUsuario_IdOrderByDataCandidaturaDesc(
            Long usuarioId
    );

    List<Candidatura> findAllByVaga_Id(Long vagaId);

    List<Candidatura> findAllByVaga_Usuario_IdOrderByDataCandidaturaDesc(
            Long empresaId
    );
}
