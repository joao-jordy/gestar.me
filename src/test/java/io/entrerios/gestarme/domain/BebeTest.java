package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.AspectoDoRecemNascidoTestSamples.*;
import static io.entrerios.gestarme.domain.BebeTestSamples.*;
import static io.entrerios.gestarme.domain.GestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.GestanteTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static io.entrerios.gestarme.domain.SexoTestSamples.*;
import static io.entrerios.gestarme.domain.TipoSanguineoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class BebeTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Bebe.class);
        Bebe bebe1 = getBebeSample1();
        Bebe bebe2 = new Bebe();
        assertThat(bebe1).isNotEqualTo(bebe2);

        bebe2.setId(bebe1.getId());
        assertThat(bebe1).isEqualTo(bebe2);

        bebe2 = getBebeSample2();
        assertThat(bebe1).isNotEqualTo(bebe2);
    }

    @Test
    void gestanteTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        Gestante gestanteBack = getGestanteRandomSampleGenerator();

        bebe.setGestante(gestanteBack);
        assertThat(bebe.getGestante()).isEqualTo(gestanteBack);

        bebe.gestante(null);
        assertThat(bebe.getGestante()).isNull();
    }

    @Test
    void gestacaoTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        Gestacao gestacaoBack = getGestacaoRandomSampleGenerator();

        bebe.setGestacao(gestacaoBack);
        assertThat(bebe.getGestacao()).isEqualTo(gestacaoBack);

        bebe.gestacao(null);
        assertThat(bebe.getGestacao()).isNull();
    }

    @Test
    void tipoSanguineoTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        TipoSanguineo tipoSanguineoBack = getTipoSanguineoRandomSampleGenerator();

        bebe.setTipoSanguineo(tipoSanguineoBack);
        assertThat(bebe.getTipoSanguineo()).isEqualTo(tipoSanguineoBack);

        bebe.tipoSanguineo(null);
        assertThat(bebe.getTipoSanguineo()).isNull();
    }

    @Test
    void sexoTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        Sexo sexoBack = getSexoRandomSampleGenerator();

        bebe.setSexo(sexoBack);
        assertThat(bebe.getSexo()).isEqualTo(sexoBack);

        bebe.sexo(null);
        assertThat(bebe.getSexo()).isNull();
    }

    @Test
    void aspectoDoRecemNascidoTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        AspectoDoRecemNascido aspectoDoRecemNascidoBack = getAspectoDoRecemNascidoRandomSampleGenerator();

        bebe.addAspectoDoRecemNascido(aspectoDoRecemNascidoBack);
        assertThat(bebe.getAspectoDoRecemNascidos()).containsOnly(aspectoDoRecemNascidoBack);

        bebe.removeAspectoDoRecemNascido(aspectoDoRecemNascidoBack);
        assertThat(bebe.getAspectoDoRecemNascidos()).doesNotContain(aspectoDoRecemNascidoBack);

        bebe.aspectoDoRecemNascidos(new HashSet<>(Set.of(aspectoDoRecemNascidoBack)));
        assertThat(bebe.getAspectoDoRecemNascidos()).containsOnly(aspectoDoRecemNascidoBack);

        bebe.setAspectoDoRecemNascidos(new HashSet<>());
        assertThat(bebe.getAspectoDoRecemNascidos()).doesNotContain(aspectoDoRecemNascidoBack);
    }

    @Test
    void registroDePartoTest() {
        Bebe bebe = getBebeRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        bebe.setRegistroDeParto(registroDePartoBack);
        assertThat(bebe.getRegistroDeParto()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getBebe()).isEqualTo(bebe);

        bebe.registroDeParto(null);
        assertThat(bebe.getRegistroDeParto()).isNull();
        assertThat(registroDePartoBack.getBebe()).isNull();
    }
}
