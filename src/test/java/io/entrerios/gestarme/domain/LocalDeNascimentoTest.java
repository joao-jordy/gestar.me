package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.LocalDeNascimentoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class LocalDeNascimentoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(LocalDeNascimento.class);
        LocalDeNascimento localDeNascimento1 = getLocalDeNascimentoSample1();
        LocalDeNascimento localDeNascimento2 = new LocalDeNascimento();
        assertThat(localDeNascimento1).isNotEqualTo(localDeNascimento2);

        localDeNascimento2.setId(localDeNascimento1.getId());
        assertThat(localDeNascimento1).isEqualTo(localDeNascimento2);

        localDeNascimento2 = getLocalDeNascimentoSample2();
        assertThat(localDeNascimento1).isNotEqualTo(localDeNascimento2);
    }
}
