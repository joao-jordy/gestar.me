package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.AntecedenteDeSaudeTestSamples.*;
import static io.entrerios.gestarme.domain.AvaliacaoDaGestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.GrauDeParentescoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AntecedenteDeSaudeTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(AntecedenteDeSaude.class);
        AntecedenteDeSaude antecedenteDeSaude1 = getAntecedenteDeSaudeSample1();
        AntecedenteDeSaude antecedenteDeSaude2 = new AntecedenteDeSaude();
        assertThat(antecedenteDeSaude1).isNotEqualTo(antecedenteDeSaude2);

        antecedenteDeSaude2.setId(antecedenteDeSaude1.getId());
        assertThat(antecedenteDeSaude1).isEqualTo(antecedenteDeSaude2);

        antecedenteDeSaude2 = getAntecedenteDeSaudeSample2();
        assertThat(antecedenteDeSaude1).isNotEqualTo(antecedenteDeSaude2);
    }

    @Test
    void grauDeParentescoTest() {
        AntecedenteDeSaude antecedenteDeSaude = getAntecedenteDeSaudeRandomSampleGenerator();
        GrauDeParentesco grauDeParentescoBack = getGrauDeParentescoRandomSampleGenerator();

        antecedenteDeSaude.setGrauDeParentesco(grauDeParentescoBack);
        assertThat(antecedenteDeSaude.getGrauDeParentesco()).isEqualTo(grauDeParentescoBack);

        antecedenteDeSaude.grauDeParentesco(null);
        assertThat(antecedenteDeSaude.getGrauDeParentesco()).isNull();
    }

    @Test
    void avaliacaoDaGestacaoTest() {
        AntecedenteDeSaude antecedenteDeSaude = getAntecedenteDeSaudeRandomSampleGenerator();
        AvaliacaoDaGestacao avaliacaoDaGestacaoBack = getAvaliacaoDaGestacaoRandomSampleGenerator();

        antecedenteDeSaude.addAvaliacaoDaGestacao(avaliacaoDaGestacaoBack);
        assertThat(antecedenteDeSaude.getAvaliacaoDaGestacaos()).containsOnly(avaliacaoDaGestacaoBack);
        assertThat(avaliacaoDaGestacaoBack.getAntecedenteDeSaudes()).containsOnly(antecedenteDeSaude);

        antecedenteDeSaude.removeAvaliacaoDaGestacao(avaliacaoDaGestacaoBack);
        assertThat(antecedenteDeSaude.getAvaliacaoDaGestacaos()).doesNotContain(avaliacaoDaGestacaoBack);
        assertThat(avaliacaoDaGestacaoBack.getAntecedenteDeSaudes()).doesNotContain(antecedenteDeSaude);

        antecedenteDeSaude.avaliacaoDaGestacaos(new HashSet<>(Set.of(avaliacaoDaGestacaoBack)));
        assertThat(antecedenteDeSaude.getAvaliacaoDaGestacaos()).containsOnly(avaliacaoDaGestacaoBack);
        assertThat(avaliacaoDaGestacaoBack.getAntecedenteDeSaudes()).containsOnly(antecedenteDeSaude);

        antecedenteDeSaude.setAvaliacaoDaGestacaos(new HashSet<>());
        assertThat(antecedenteDeSaude.getAvaliacaoDaGestacaos()).doesNotContain(avaliacaoDaGestacaoBack);
        assertThat(avaliacaoDaGestacaoBack.getAntecedenteDeSaudes()).doesNotContain(antecedenteDeSaude);
    }
}
