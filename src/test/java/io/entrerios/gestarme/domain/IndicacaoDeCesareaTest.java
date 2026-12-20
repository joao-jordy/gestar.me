package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.IndicacaoDeCesareaTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class IndicacaoDeCesareaTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(IndicacaoDeCesarea.class);
        IndicacaoDeCesarea indicacaoDeCesarea1 = getIndicacaoDeCesareaSample1();
        IndicacaoDeCesarea indicacaoDeCesarea2 = new IndicacaoDeCesarea();
        assertThat(indicacaoDeCesarea1).isNotEqualTo(indicacaoDeCesarea2);

        indicacaoDeCesarea2.setId(indicacaoDeCesarea1.getId());
        assertThat(indicacaoDeCesarea1).isEqualTo(indicacaoDeCesarea2);

        indicacaoDeCesarea2 = getIndicacaoDeCesareaSample2();
        assertThat(indicacaoDeCesarea1).isNotEqualTo(indicacaoDeCesarea2);
    }

    @Test
    void registroDePartoTest() {
        IndicacaoDeCesarea indicacaoDeCesarea = getIndicacaoDeCesareaRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        indicacaoDeCesarea.addRegistroDeParto(registroDePartoBack);
        assertThat(indicacaoDeCesarea.getRegistroDePartos()).containsOnly(registroDePartoBack);
        assertThat(registroDePartoBack.getIndicacaoDeCesareas()).containsOnly(indicacaoDeCesarea);

        indicacaoDeCesarea.removeRegistroDeParto(registroDePartoBack);
        assertThat(indicacaoDeCesarea.getRegistroDePartos()).doesNotContain(registroDePartoBack);
        assertThat(registroDePartoBack.getIndicacaoDeCesareas()).doesNotContain(indicacaoDeCesarea);

        indicacaoDeCesarea.registroDePartos(new HashSet<>(Set.of(registroDePartoBack)));
        assertThat(indicacaoDeCesarea.getRegistroDePartos()).containsOnly(registroDePartoBack);
        assertThat(registroDePartoBack.getIndicacaoDeCesareas()).containsOnly(indicacaoDeCesarea);

        indicacaoDeCesarea.setRegistroDePartos(new HashSet<>());
        assertThat(indicacaoDeCesarea.getRegistroDePartos()).doesNotContain(registroDePartoBack);
        assertThat(registroDePartoBack.getIndicacaoDeCesareas()).doesNotContain(indicacaoDeCesarea);
    }
}
