package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.DoulaTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class DoulaTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Doula.class);
        Doula doula1 = getDoulaSample1();
        Doula doula2 = new Doula();
        assertThat(doula1).isNotEqualTo(doula2);

        doula2.setId(doula1.getId());
        assertThat(doula1).isEqualTo(doula2);

        doula2 = getDoulaSample2();
        assertThat(doula1).isNotEqualTo(doula2);
    }

    @Test
    void registroDePartoTest() {
        Doula doula = getDoulaRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        doula.setRegistroDeParto(registroDePartoBack);
        assertThat(doula.getRegistroDeParto()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getDoula()).isEqualTo(doula);

        doula.registroDeParto(null);
        assertThat(doula.getRegistroDeParto()).isNull();
        assertThat(registroDePartoBack.getDoula()).isNull();
    }
}
