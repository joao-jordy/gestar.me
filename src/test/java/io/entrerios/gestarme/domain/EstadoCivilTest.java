package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.EstadoCivilTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class EstadoCivilTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(EstadoCivil.class);
        EstadoCivil estadoCivil1 = getEstadoCivilSample1();
        EstadoCivil estadoCivil2 = new EstadoCivil();
        assertThat(estadoCivil1).isNotEqualTo(estadoCivil2);

        estadoCivil2.setId(estadoCivil1.getId());
        assertThat(estadoCivil1).isEqualTo(estadoCivil2);

        estadoCivil2 = getEstadoCivilSample2();
        assertThat(estadoCivil1).isNotEqualTo(estadoCivil2);
    }
}
