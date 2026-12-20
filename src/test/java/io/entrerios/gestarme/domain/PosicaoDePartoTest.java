package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.PosicaoDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class PosicaoDePartoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(PosicaoDeParto.class);
        PosicaoDeParto posicaoDeParto1 = getPosicaoDePartoSample1();
        PosicaoDeParto posicaoDeParto2 = new PosicaoDeParto();
        assertThat(posicaoDeParto1).isNotEqualTo(posicaoDeParto2);

        posicaoDeParto2.setId(posicaoDeParto1.getId());
        assertThat(posicaoDeParto1).isEqualTo(posicaoDeParto2);

        posicaoDeParto2 = getPosicaoDePartoSample2();
        assertThat(posicaoDeParto1).isNotEqualTo(posicaoDeParto2);
    }
}
