package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.PlanoDeSaudeTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class PlanoDeSaudeTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(PlanoDeSaude.class);
        PlanoDeSaude planoDeSaude1 = getPlanoDeSaudeSample1();
        PlanoDeSaude planoDeSaude2 = new PlanoDeSaude();
        assertThat(planoDeSaude1).isNotEqualTo(planoDeSaude2);

        planoDeSaude2.setId(planoDeSaude1.getId());
        assertThat(planoDeSaude1).isEqualTo(planoDeSaude2);

        planoDeSaude2 = getPlanoDeSaudeSample2();
        assertThat(planoDeSaude1).isNotEqualTo(planoDeSaude2);
    }
}
