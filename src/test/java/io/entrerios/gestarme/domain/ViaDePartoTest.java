package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static io.entrerios.gestarme.domain.ViaDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class ViaDePartoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(ViaDeParto.class);
        ViaDeParto viaDeParto1 = getViaDePartoSample1();
        ViaDeParto viaDeParto2 = new ViaDeParto();
        assertThat(viaDeParto1).isNotEqualTo(viaDeParto2);

        viaDeParto2.setId(viaDeParto1.getId());
        assertThat(viaDeParto1).isEqualTo(viaDeParto2);

        viaDeParto2 = getViaDePartoSample2();
        assertThat(viaDeParto1).isNotEqualTo(viaDeParto2);
    }

    @Test
    void viaDePartoDesejadaTest() {
        ViaDeParto viaDeParto = getViaDePartoRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        viaDeParto.setViaDePartoDesejada(registroDePartoBack);
        assertThat(viaDeParto.getViaDePartoDesejada()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getViaDePartoDesejada()).isEqualTo(viaDeParto);

        viaDeParto.viaDePartoDesejada(null);
        assertThat(viaDeParto.getViaDePartoDesejada()).isNull();
        assertThat(registroDePartoBack.getViaDePartoDesejada()).isNull();
    }

    @Test
    void viaDePartoRealizadaTest() {
        ViaDeParto viaDeParto = getViaDePartoRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        viaDeParto.setViaDePartoRealizada(registroDePartoBack);
        assertThat(viaDeParto.getViaDePartoRealizada()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getViaDePartoRealizada()).isEqualTo(viaDeParto);

        viaDeParto.viaDePartoRealizada(null);
        assertThat(viaDeParto.getViaDePartoRealizada()).isNull();
        assertThat(registroDePartoBack.getViaDePartoRealizada()).isNull();
    }
}
