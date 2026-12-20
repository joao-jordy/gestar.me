package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.AspectoDoRecemNascidoTestSamples.*;
import static io.entrerios.gestarme.domain.BebeTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AspectoDoRecemNascidoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(AspectoDoRecemNascido.class);
        AspectoDoRecemNascido aspectoDoRecemNascido1 = getAspectoDoRecemNascidoSample1();
        AspectoDoRecemNascido aspectoDoRecemNascido2 = new AspectoDoRecemNascido();
        assertThat(aspectoDoRecemNascido1).isNotEqualTo(aspectoDoRecemNascido2);

        aspectoDoRecemNascido2.setId(aspectoDoRecemNascido1.getId());
        assertThat(aspectoDoRecemNascido1).isEqualTo(aspectoDoRecemNascido2);

        aspectoDoRecemNascido2 = getAspectoDoRecemNascidoSample2();
        assertThat(aspectoDoRecemNascido1).isNotEqualTo(aspectoDoRecemNascido2);
    }

    @Test
    void bebeTest() {
        AspectoDoRecemNascido aspectoDoRecemNascido = getAspectoDoRecemNascidoRandomSampleGenerator();
        Bebe bebeBack = getBebeRandomSampleGenerator();

        aspectoDoRecemNascido.addBebe(bebeBack);
        assertThat(aspectoDoRecemNascido.getBebes()).containsOnly(bebeBack);
        assertThat(bebeBack.getAspectoDoRecemNascidos()).containsOnly(aspectoDoRecemNascido);

        aspectoDoRecemNascido.removeBebe(bebeBack);
        assertThat(aspectoDoRecemNascido.getBebes()).doesNotContain(bebeBack);
        assertThat(bebeBack.getAspectoDoRecemNascidos()).doesNotContain(aspectoDoRecemNascido);

        aspectoDoRecemNascido.bebes(new HashSet<>(Set.of(bebeBack)));
        assertThat(aspectoDoRecemNascido.getBebes()).containsOnly(bebeBack);
        assertThat(bebeBack.getAspectoDoRecemNascidos()).containsOnly(aspectoDoRecemNascido);

        aspectoDoRecemNascido.setBebes(new HashSet<>());
        assertThat(aspectoDoRecemNascido.getBebes()).doesNotContain(bebeBack);
        assertThat(bebeBack.getAspectoDoRecemNascidos()).doesNotContain(aspectoDoRecemNascido);
    }
}
