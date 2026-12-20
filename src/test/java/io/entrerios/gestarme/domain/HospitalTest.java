package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.HospitalTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static io.entrerios.gestarme.domain.UnidadeFederativaTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class HospitalTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Hospital.class);
        Hospital hospital1 = getHospitalSample1();
        Hospital hospital2 = new Hospital();
        assertThat(hospital1).isNotEqualTo(hospital2);

        hospital2.setId(hospital1.getId());
        assertThat(hospital1).isEqualTo(hospital2);

        hospital2 = getHospitalSample2();
        assertThat(hospital1).isNotEqualTo(hospital2);
    }

    @Test
    void unidadeFederativaTest() {
        Hospital hospital = getHospitalRandomSampleGenerator();
        UnidadeFederativa unidadeFederativaBack = getUnidadeFederativaRandomSampleGenerator();

        hospital.setUnidadeFederativa(unidadeFederativaBack);
        assertThat(hospital.getUnidadeFederativa()).isEqualTo(unidadeFederativaBack);

        hospital.unidadeFederativa(null);
        assertThat(hospital.getUnidadeFederativa()).isNull();
    }

    @Test
    void registroDePartoTest() {
        Hospital hospital = getHospitalRandomSampleGenerator();
        RegistroDeParto registroDePartoBack = getRegistroDePartoRandomSampleGenerator();

        hospital.setRegistroDeParto(registroDePartoBack);
        assertThat(hospital.getRegistroDeParto()).isEqualTo(registroDePartoBack);
        assertThat(registroDePartoBack.getHospital()).isEqualTo(hospital);

        hospital.registroDeParto(null);
        assertThat(hospital.getRegistroDeParto()).isNull();
        assertThat(registroDePartoBack.getHospital()).isNull();
    }
}
