package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.EspecialidadeMedicaTestSamples.*;
import static io.entrerios.gestarme.domain.MedicoTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class MedicoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Medico.class);
        Medico medico1 = getMedicoSample1();
        Medico medico2 = new Medico();
        assertThat(medico1).isNotEqualTo(medico2);

        medico2.setId(medico1.getId());
        assertThat(medico1).isEqualTo(medico2);

        medico2 = getMedicoSample2();
        assertThat(medico1).isNotEqualTo(medico2);
    }

    @Test
    void especialidadeMedicaTest() {
        Medico medico = getMedicoRandomSampleGenerator();
        EspecialidadeMedica especialidadeMedicaBack = getEspecialidadeMedicaRandomSampleGenerator();

        medico.setEspecialidadeMedica(especialidadeMedicaBack);
        assertThat(medico.getEspecialidadeMedica()).isEqualTo(especialidadeMedicaBack);

        medico.especialidadeMedica(null);
        assertThat(medico.getEspecialidadeMedica()).isNull();
    }

    @Test
    void obstetraTest() {
        Medico medico = getMedicoRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        medico.setObstetra(registroDePartoBack);
        assertThat(medico.getObstetra()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getObstetra()).isEqualTo(medico);

        medico.obstetra(null);
        assertThat(medico.getObstetra()).isNull();
        assertThat(registroDePartoBack.getObstetra()).isNull();
    }

    @Test
    void pediatraTest() {
        Medico medico = getMedicoRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        medico.setPediatra(registroDePartoBack);
        assertThat(medico.getPediatra()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getPediatra()).isEqualTo(medico);

        medico.pediatra(null);
        assertThat(medico.getPediatra()).isNull();
        assertThat(registroDePartoBack.getPediatra()).isNull();
    }
}
