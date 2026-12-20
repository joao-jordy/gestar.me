package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.TipoSanguineoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class TipoSanguineoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(TipoSanguineo.class);
        TipoSanguineo tipoSanguineo1 = getTipoSanguineoSample1();
        TipoSanguineo tipoSanguineo2 = new TipoSanguineo();
        assertThat(tipoSanguineo1).isNotEqualTo(tipoSanguineo2);

        tipoSanguineo2.setId(tipoSanguineo1.getId());
        assertThat(tipoSanguineo1).isEqualTo(tipoSanguineo2);

        tipoSanguineo2 = getTipoSanguineoSample2();
        assertThat(tipoSanguineo1).isNotEqualTo(tipoSanguineo2);
    }
}
