package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.IntercorrenciaDoPartoTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class IntercorrenciaDoPartoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(IntercorrenciaDoParto.class);
        IntercorrenciaDoParto intercorrenciaDoParto1 = getIntercorrenciaDoPartoSample1();
        IntercorrenciaDoParto intercorrenciaDoParto2 = new IntercorrenciaDoParto();
        assertThat(intercorrenciaDoParto1).isNotEqualTo(intercorrenciaDoParto2);

        intercorrenciaDoParto2.setId(intercorrenciaDoParto1.getId());
        assertThat(intercorrenciaDoParto1).isEqualTo(intercorrenciaDoParto2);

        intercorrenciaDoParto2 = getIntercorrenciaDoPartoSample2();
        assertThat(intercorrenciaDoParto1).isNotEqualTo(intercorrenciaDoParto2);
    }

    @Test
    void registroDePartoTest() {
        IntercorrenciaDoParto intercorrenciaDoParto = getIntercorrenciaDoPartoRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        intercorrenciaDoParto.addRegistroDeParto(registroDePartoBack);
        assertThat(intercorrenciaDoParto.getRegistroDePartos()).containsOnly(registroDePartoBack);
        assertThat(registroDePartoBack.getIntercorrenciaDoPartos()).containsOnly(intercorrenciaDoParto);

        intercorrenciaDoParto.removeRegistroDeParto(registroDePartoBack);
        assertThat(intercorrenciaDoParto.getRegistroDePartos()).doesNotContain(registroDePartoBack);
        assertThat(registroDePartoBack.getIntercorrenciaDoPartos()).doesNotContain(intercorrenciaDoParto);

        intercorrenciaDoParto.registroDePartos(new HashSet<>(Set.of(registroDePartoBack)));
        assertThat(intercorrenciaDoParto.getRegistroDePartos()).containsOnly(registroDePartoBack);
        assertThat(registroDePartoBack.getIntercorrenciaDoPartos()).containsOnly(intercorrenciaDoParto);

        intercorrenciaDoParto.setRegistroDePartos(new HashSet<>());
        assertThat(intercorrenciaDoParto.getRegistroDePartos()).doesNotContain(registroDePartoBack);
        assertThat(registroDePartoBack.getIntercorrenciaDoPartos()).doesNotContain(intercorrenciaDoParto);
    }
}
