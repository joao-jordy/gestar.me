package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.AvaliacaoDaGestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.BebeTestSamples.*;
import static io.entrerios.gestarme.domain.GestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.GestanteTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class GestacaoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Gestacao.class);
        Gestacao gestacao1 = getGestacaoSample1();
        Gestacao gestacao2 = new Gestacao();
        assertThat(gestacao1).isNotEqualTo(gestacao2);

        gestacao2.setId(gestacao1.getId());
        assertThat(gestacao1).isEqualTo(gestacao2);

        gestacao2 = getGestacaoSample2();
        assertThat(gestacao1).isNotEqualTo(gestacao2);
    }

    @Test
    void gestanteTest() {
        Gestacao gestacao = getGestacaoRandomSampleGenerator();
        Gestante gestanteBack = getGestanteRandomSampleGenerator();

        gestacao.setGestante(gestanteBack);
        assertThat(gestacao.getGestante()).isEqualTo(gestanteBack);

        gestacao.gestante(null);
        assertThat(gestacao.getGestante()).isNull();
    }

    @Test
    void avaliacaoDaGestacaoTest() {
        Gestacao gestacao = getGestacaoRandomSampleGenerator();
        AvaliacaoDaGestacao avaliacaoDaGestacaoBack = getAvaliacaoDaGestacaoRandomSampleGenerator();

        gestacao.setAvaliacaoDaGestacao(avaliacaoDaGestacaoBack);
        assertThat(gestacao.getAvaliacaoDaGestacao()).isEqualTo(avaliacaoDaGestacaoBack);
        assertThat(avaliacaoDaGestacaoBack.getGestacao()).isEqualTo(gestacao);

        gestacao.avaliacaoDaGestacao(null);
        assertThat(gestacao.getAvaliacaoDaGestacao()).isNull();
        assertThat(avaliacaoDaGestacaoBack.getGestacao()).isNull();
    }

    @Test
    void bebeTest() {
        Gestacao gestacao = getGestacaoRandomSampleGenerator();
        Bebe bebeBack = getBebeRandomSampleGenerator();

        gestacao.setBebe(bebeBack);
        assertThat(gestacao.getBebe()).isEqualTo(bebeBack);
        assertThat(bebeBack.getGestacao()).isEqualTo(gestacao);

        gestacao.bebe(null);
        assertThat(gestacao.getBebe()).isNull();
        assertThat(bebeBack.getGestacao()).isNull();
    }
}
