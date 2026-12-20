package io.entrerios.gestarme.repository;

import io.entrerios.gestarme.domain.AvaliacaoDaGestacao;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface AvaliacaoDaGestacaoRepositoryWithBagRelationships {
    Optional<AvaliacaoDaGestacao> fetchBagRelationships(Optional<AvaliacaoDaGestacao> avaliacaoDaGestacao);

    List<AvaliacaoDaGestacao> fetchBagRelationships(List<AvaliacaoDaGestacao> avaliacaoDaGestacaos);

    Page<AvaliacaoDaGestacao> fetchBagRelationships(Page<AvaliacaoDaGestacao> avaliacaoDaGestacaos);
}
