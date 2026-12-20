package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.BebeTestSamples.*;
import static io.entrerios.gestarme.domain.EstadoCivilTestSamples.*;
import static io.entrerios.gestarme.domain.GestacaoTestSamples.*;
import static io.entrerios.gestarme.domain.GestanteTestSamples.*;
import static io.entrerios.gestarme.domain.NivelDeEscolaridadeTestSamples.*;
import static io.entrerios.gestarme.domain.OcupacaoTestSamples.*;
import static io.entrerios.gestarme.domain.PlanoDeSaudeTestSamples.*;
import static io.entrerios.gestarme.domain.ProfissaoTestSamples.*;
import static io.entrerios.gestarme.domain.TipoSanguineoTestSamples.*;
import static io.entrerios.gestarme.domain.UnidadeFederativaTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class GestanteTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Gestante.class);
        Gestante gestante1 = getGestanteSample1();
        Gestante gestante2 = new Gestante();
        assertThat(gestante1).isNotEqualTo(gestante2);

        gestante2.setId(gestante1.getId());
        assertThat(gestante1).isEqualTo(gestante2);

        gestante2 = getGestanteSample2();
        assertThat(gestante1).isNotEqualTo(gestante2);
    }

    @Test
    void profissaoTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        Profissao profissaoBack = getProfissaoRandomSampleGenerator();

        gestante.setProfissao(profissaoBack);
        assertThat(gestante.getProfissao()).isEqualTo(profissaoBack);

        gestante.profissao(null);
        assertThat(gestante.getProfissao()).isNull();
    }

    @Test
    void ocupacaoTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        Ocupacao ocupacaoBack = getOcupacaoRandomSampleGenerator();

        gestante.setOcupacao(ocupacaoBack);
        assertThat(gestante.getOcupacao()).isEqualTo(ocupacaoBack);

        gestante.ocupacao(null);
        assertThat(gestante.getOcupacao()).isNull();
    }

    @Test
    void nivelDeEscolaridadeTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        NivelDeEscolaridade nivelDeEscolaridadeBack = getNivelDeEscolaridadeRandomSampleGenerator();

        gestante.setNivelDeEscolaridade(nivelDeEscolaridadeBack);
        assertThat(gestante.getNivelDeEscolaridade()).isEqualTo(nivelDeEscolaridadeBack);

        gestante.nivelDeEscolaridade(null);
        assertThat(gestante.getNivelDeEscolaridade()).isNull();
    }

    @Test
    void planoDeSaudeTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        PlanoDeSaude planoDeSaudeBack = getPlanoDeSaudeRandomSampleGenerator();

        gestante.setPlanoDeSaude(planoDeSaudeBack);
        assertThat(gestante.getPlanoDeSaude()).isEqualTo(planoDeSaudeBack);

        gestante.planoDeSaude(null);
        assertThat(gestante.getPlanoDeSaude()).isNull();
    }

    @Test
    void tipoSanguineoTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        TipoSanguineo tipoSanguineoBack = getTipoSanguineoRandomSampleGenerator();

        gestante.setTipoSanguineo(tipoSanguineoBack);
        assertThat(gestante.getTipoSanguineo()).isEqualTo(tipoSanguineoBack);

        gestante.tipoSanguineo(null);
        assertThat(gestante.getTipoSanguineo()).isNull();
    }

    @Test
    void estadoCivilTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        EstadoCivil estadoCivilBack = getEstadoCivilRandomSampleGenerator();

        gestante.setEstadoCivil(estadoCivilBack);
        assertThat(gestante.getEstadoCivil()).isEqualTo(estadoCivilBack);

        gestante.estadoCivil(null);
        assertThat(gestante.getEstadoCivil()).isNull();
    }

    @Test
    void unidadeFederativaTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        UnidadeFederativa unidadeFederativaBack = getUnidadeFederativaRandomSampleGenerator();

        gestante.setUnidadeFederativa(unidadeFederativaBack);
        assertThat(gestante.getUnidadeFederativa()).isEqualTo(unidadeFederativaBack);

        gestante.unidadeFederativa(null);
        assertThat(gestante.getUnidadeFederativa()).isNull();
    }

    @Test
    void gestacaoTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        Gestacao gestacaoBack = getGestacaoRandomSampleGenerator();

        gestante.setGestacao(gestacaoBack);
        assertThat(gestante.getGestacao()).isEqualTo(gestacaoBack);
        assertThat(gestacaoBack.getGestante()).isEqualTo(gestante);

        gestante.gestacao(null);
        assertThat(gestante.getGestacao()).isNull();
        assertThat(gestacaoBack.getGestante()).isNull();
    }

    @Test
    void bebeTest() {
        Gestante gestante = getGestanteRandomSampleGenerator();
        Bebe bebeBack = getBebeRandomSampleGenerator();

        gestante.setBebe(bebeBack);
        assertThat(gestante.getBebe()).isEqualTo(bebeBack);
        assertThat(bebeBack.getGestante()).isEqualTo(gestante);

        gestante.bebe(null);
        assertThat(gestante.getBebe()).isNull();
        assertThat(bebeBack.getGestante()).isNull();
    }
}
