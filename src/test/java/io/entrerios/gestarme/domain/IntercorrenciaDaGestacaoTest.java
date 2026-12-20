package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.IntercorrenciaDaGestacaoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class IntercorrenciaDaGestacaoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(IntercorrenciaDaGestacao.class);
        IntercorrenciaDaGestacao intercorrenciaDaGestacao1 = getIntercorrenciaDaGestacaoSample1();
        IntercorrenciaDaGestacao intercorrenciaDaGestacao2 = new IntercorrenciaDaGestacao();
        assertThat(intercorrenciaDaGestacao1).isNotEqualTo(intercorrenciaDaGestacao2);

        intercorrenciaDaGestacao2.setId(intercorrenciaDaGestacao1.getId());
        assertThat(intercorrenciaDaGestacao1).isEqualTo(intercorrenciaDaGestacao2);

        intercorrenciaDaGestacao2 = getIntercorrenciaDaGestacaoSample2();
        assertThat(intercorrenciaDaGestacao1).isNotEqualTo(intercorrenciaDaGestacao2);
    }
}
