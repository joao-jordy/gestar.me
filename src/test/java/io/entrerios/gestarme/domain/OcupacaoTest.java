package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.OcupacaoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class OcupacaoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Ocupacao.class);
        Ocupacao ocupacao1 = getOcupacaoSample1();
        Ocupacao ocupacao2 = new Ocupacao();
        assertThat(ocupacao1).isNotEqualTo(ocupacao2);

        ocupacao2.setId(ocupacao1.getId());
        assertThat(ocupacao1).isEqualTo(ocupacao2);

        ocupacao2 = getOcupacaoSample2();
        assertThat(ocupacao1).isNotEqualTo(ocupacao2);
    }
}
