package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.GrauDeParentescoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class GrauDeParentescoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(GrauDeParentesco.class);
        GrauDeParentesco grauDeParentesco1 = getGrauDeParentescoSample1();
        GrauDeParentesco grauDeParentesco2 = new GrauDeParentesco();
        assertThat(grauDeParentesco1).isNotEqualTo(grauDeParentesco2);

        grauDeParentesco2.setId(grauDeParentesco1.getId());
        assertThat(grauDeParentesco1).isEqualTo(grauDeParentesco2);

        grauDeParentesco2 = getGrauDeParentescoSample2();
        assertThat(grauDeParentesco1).isNotEqualTo(grauDeParentesco2);
    }
}
