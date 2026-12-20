package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.AntecedenteDeSaudeTestSamples.*;
import static io.entrerios.gestarme.domain.AvaliacaoDaGestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.GestacaoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AvaliacaoDaGestacaoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(AvaliacaoDaGestacao.class);
        AvaliacaoDaGestacao avaliacaoDaGestacao1 = getAvaliacaoDaGestacaoSample1();
        AvaliacaoDaGestacao avaliacaoDaGestacao2 = new AvaliacaoDaGestacao();
        assertThat(avaliacaoDaGestacao1).isNotEqualTo(avaliacaoDaGestacao2);

        avaliacaoDaGestacao2.setId(avaliacaoDaGestacao1.getId());
        assertThat(avaliacaoDaGestacao1).isEqualTo(avaliacaoDaGestacao2);

        avaliacaoDaGestacao2 = getAvaliacaoDaGestacaoSample2();
        assertThat(avaliacaoDaGestacao1).isNotEqualTo(avaliacaoDaGestacao2);
    }

    @Test
    void gestacaoTest() {
        AvaliacaoDaGestacao avaliacaoDaGestacao = getAvaliacaoDaGestacaoRandomSampleGenerator();
        Gestacao gestacaoBack = getGestacaoRandomSampleGenerator();

        avaliacaoDaGestacao.setGestacao(gestacaoBack);
        assertThat(avaliacaoDaGestacao.getGestacao()).isEqualTo(gestacaoBack);

        avaliacaoDaGestacao.gestacao(null);
        assertThat(avaliacaoDaGestacao.getGestacao()).isNull();
    }

    @Test
    void antecedenteDeSaudeTest() {
        AvaliacaoDaGestacao avaliacaoDaGestacao = getAvaliacaoDaGestacaoRandomSampleGenerator();
        AntecedenteDeSaude antecedenteDeSaudeBack = getAntecedenteDeSaudeRandomSampleGenerator();

        avaliacaoDaGestacao.addAntecedenteDeSaude(antecedenteDeSaudeBack);
        assertThat(avaliacaoDaGestacao.getAntecedenteDeSaudes()).containsOnly(antecedenteDeSaudeBack);

        avaliacaoDaGestacao.removeAntecedenteDeSaude(antecedenteDeSaudeBack);
        assertThat(avaliacaoDaGestacao.getAntecedenteDeSaudes()).doesNotContain(antecedenteDeSaudeBack);

        avaliacaoDaGestacao.antecedenteDeSaudes(new HashSet<>(Set.of(antecedenteDeSaudeBack)));
        assertThat(avaliacaoDaGestacao.getAntecedenteDeSaudes()).containsOnly(antecedenteDeSaudeBack);

        avaliacaoDaGestacao.setAntecedenteDeSaudes(new HashSet<>());
        assertThat(avaliacaoDaGestacao.getAntecedenteDeSaudes()).doesNotContain(antecedenteDeSaudeBack);
    }
}
