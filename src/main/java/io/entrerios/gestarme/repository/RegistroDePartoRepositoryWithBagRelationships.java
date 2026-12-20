package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.RegistroDeParto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface RegistroDePartoRepositoryWithBagRelationships {
    Optional<RegistroDeParto> fetchBagRelationships(Optional<RegistroDeParto> registroDeParto);

    List<RegistroDeParto> fetchBagRelationships(List<RegistroDeParto> registroDePartos);

    Page<RegistroDeParto> fetchBagRelationships(Page<RegistroDeParto> registroDePartos);
}
