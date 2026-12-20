package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.UnidadeFederativaTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class UnidadeFederativaTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(UnidadeFederativa.class);
        UnidadeFederativa unidadeFederativa1 = getUnidadeFederativaSample1();
        UnidadeFederativa unidadeFederativa2 = new UnidadeFederativa();
        assertThat(unidadeFederativa1).isNotEqualTo(unidadeFederativa2);

        unidadeFederativa2.setId(unidadeFederativa1.getId());
        assertThat(unidadeFederativa1).isEqualTo(unidadeFederativa2);

        unidadeFederativa2 = getUnidadeFederativaSample2();
        assertThat(unidadeFederativa1).isNotEqualTo(unidadeFederativa2);
    }
}
