package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.EspecialidadeMedicaTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class EspecialidadeMedicaTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(EspecialidadeMedica.class);
        EspecialidadeMedica especialidadeMedica1 = getEspecialidadeMedicaSample1();
        EspecialidadeMedica especialidadeMedica2 = new EspecialidadeMedica();
        assertThat(especialidadeMedica1).isNotEqualTo(especialidadeMedica2);

        especialidadeMedica2.setId(especialidadeMedica1.getId());
        assertThat(especialidadeMedica1).isEqualTo(especialidadeMedica2);

        especialidadeMedica2 = getEspecialidadeMedicaSample2();
        assertThat(especialidadeMedica1).isNotEqualTo(especialidadeMedica2);
    }
}
