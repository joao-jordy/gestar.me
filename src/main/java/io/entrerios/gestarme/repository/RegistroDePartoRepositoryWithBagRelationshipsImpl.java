package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.RegistroDeParto;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class RegistroDePartoRepositoryWithBagRelationshipsImpl implements RegistroDePartoRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String REGISTRODEPARTOS_PARAMETER = "registroDePartos";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<RegistroDeParto> fetchBagRelationships(Optional<RegistroDeParto> registroDeParto) {
        return registroDeParto.map(this::fetchIntercorrenciaDoPartos).map(this::fetchIndicacaoDeCesareas);
    }

    @Override
    public Page<RegistroDeParto> fetchBagRelationships(Page<RegistroDeParto> registroDePartos) {
        return new PageImpl<>(
            fetchBagRelationships(registroDePartos.getContent()),
            registroDePartos.getPageable(),
            registroDePartos.getTotalElements()
        );
    }

    @Override
    public List<RegistroDeParto> fetchBagRelationships(List<RegistroDeParto> registroDePartos) {
        return Optional.of(registroDePartos).map(this::fetchIntercorrenciaDoPartos).map(this::fetchIndicacaoDeCesareas).orElse(List.of());
    }

    RegistroDeParto fetchIntercorrenciaDoPartos(RegistroDeParto result) {
        return entityManager
            .createQuery(
                "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.intercorrenciaDoPartos where registroDeParto.id = :id",
                RegistroDeParto.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<RegistroDeParto> fetchIntercorrenciaDoPartos(List<RegistroDeParto> registroDePartos) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, registroDePartos.size()).forEach(index -> order.put(registroDePartos.get(index).getId(), index));
        List<RegistroDeParto> result = entityManager
            .createQuery(
                "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.intercorrenciaDoPartos where registroDeParto in :registroDePartos",
                RegistroDeParto.class
            )
            .setParameter(REGISTRODEPARTOS_PARAMETER, registroDePartos)
            .getResultList();
        result.sort((o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }

    RegistroDeParto fetchIndicacaoDeCesareas(RegistroDeParto result) {
        return entityManager
            .createQuery(
                "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.indicacaoDeCesareas where registroDeParto.id = :id",
                RegistroDeParto.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<RegistroDeParto> fetchIndicacaoDeCesareas(List<RegistroDeParto> registroDePartos) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, registroDePartos.size()).forEach(index -> order.put(registroDePartos.get(index).getId(), index));
        List<RegistroDeParto> result = entityManager
            .createQuery(
                "select registroDeParto from RegistroDeParto registroDeParto left join fetch registroDeParto.indicacaoDeCesareas where registroDeParto in :registroDePartos",
                RegistroDeParto.class
            )
            .setParameter(REGISTRODEPARTOS_PARAMETER, registroDePartos)
            .getResultList();
        result.sort((o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
