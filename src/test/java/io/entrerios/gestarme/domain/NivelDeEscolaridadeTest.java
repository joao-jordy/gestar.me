package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.NivelDeEscolaridadeTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class NivelDeEscolaridadeTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(NivelDeEscolaridade.class);
        NivelDeEscolaridade nivelDeEscolaridade1 = getNivelDeEscolaridadeSample1();
        NivelDeEscolaridade nivelDeEscolaridade2 = new NivelDeEscolaridade();
        assertThat(nivelDeEscolaridade1).isNotEqualTo(nivelDeEscolaridade2);

        nivelDeEscolaridade2.setId(nivelDeEscolaridade1.getId());
        assertThat(nivelDeEscolaridade1).isEqualTo(nivelDeEscolaridade2);

        nivelDeEscolaridade2 = getNivelDeEscolaridadeSample2();
        assertThat(nivelDeEscolaridade1).isNotEqualTo(nivelDeEscolaridade2);
    }
}
