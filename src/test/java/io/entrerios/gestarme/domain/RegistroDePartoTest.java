package io.entrerios.gestarme.domain;

import static io.entrerios.gestarme.domain.BebeTestSamples.*;
import static io.entrerios.gestarme.domain.DoulaTestSamples.*;
import static io.entrerios.gestarme.domain.HospitalTestSamples.*;
import static io.entrerios.gestarme.domain.IndicacaoDeCesareaTestSamples.*;
import static io.entrerios.gestarme.domain.IntercorrenciaDoPartoTestSamples.*;
import static io.entrerios.gestarme.domain.LocalDeNascimentoTestSamples.*;
import static io.entrerios.gestarme.domain.MedicoTestSamples.*;
import static io.entrerios.gestarme.domain.PosicaoDePartoTestSamples.*;
import static io.entrerios.gestarme.domain.RegistroDePartoTestSamples.*;
import static io.entrerios.gestarme.domain.ViaDePartoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import io.entrerios.gestarme.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class RegistroDePartoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(RegistroDeParto.class);
        RegistroDeParto registroDeParto1 = getRegistroDePartoSample1();
        RegistroDeParto registroDeParto2 = new RegistroDeParto();
        assertThat(registroDeParto1).isNotEqualTo(registroDeParto2);

        registroDeParto2.setId(registroDeParto1.getId());
        assertThat(registroDeParto1).isEqualTo(registroDeParto2);

        registroDeParto2 = getRegistroDePartoSample2();
        assertThat(registroDeParto1).isNotEqualTo(registroDeParto2);
    }

    @Test
    void viaDePartoDesejadaTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        ViaDeParto viaDePartoBack = getViaDePartoRandomSampleGenerator();

        registroDeParto.setViaDePartoDesejada(viaDePartoBack);
        assertThat(registroDeParto.getViaDePartoDesejada()).isEqualTo(viaDePartoBack);

        registroDeParto.viaDePartoDesejada(null);
        assertThat(registroDeParto.getViaDePartoDesejada()).isNull();
    }

    @Test
    void viaDePartoRealizadaTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        ViaDeParto viaDePartoBack = getViaDePartoRandomSampleGenerator();

        registroDeParto.setViaDePartoRealizada(viaDePartoBack);
        assertThat(registroDeParto.getViaDePartoRealizada()).isEqualTo(viaDePartoBack);

        registroDeParto.viaDePartoRealizada(null);
        assertThat(registroDeParto.getViaDePartoRealizada()).isNull();
    }

    @Test
    void bebeTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        Bebe bebeBack = getBebeRandomSampleGenerator();

        registroDeParto.setBebe(bebeBack);
        assertThat(registroDeParto.getBebe()).isEqualTo(bebeBack);

        registroDeParto.bebe(null);
        assertThat(registroDeParto.getBebe()).isNull();
    }

    @Test
    void doulaTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        Doula doulaBack = getDoulaRandomSampleGenerator();

        registroDeParto.setDoula(doulaBack);
        assertThat(registroDeParto.getDoula()).isEqualTo(doulaBack);

        registroDeParto.doula(null);
        assertThat(registroDeParto.getDoula()).isNull();
    }

    @Test
    void obstetraTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        Medico medicoBack = getMedicoRandomSampleGenerator();

        registroDeParto.setObstetra(medicoBack);
        assertThat(registroDeParto.getObstetra()).isEqualTo(medicoBack);

        registroDeParto.obstetra(null);
        assertThat(registroDeParto.getObstetra()).isNull();
    }

    @Test
    void pediatraTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        Medico medicoBack = getMedicoRandomSampleGenerator();

        registroDeParto.setPediatra(medicoBack);
        assertThat(registroDeParto.getPediatra()).isEqualTo(medicoBack);

        registroDeParto.pediatra(null);
        assertThat(registroDeParto.getPediatra()).isNull();
    }

    @Test
    void hospitalTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        Hospital hospitalBack = getHospitalRandomSampleGenerator();

        registroDeParto.setHospital(hospitalBack);
        assertThat(registroDeParto.getHospital()).isEqualTo(hospitalBack);

        registroDeParto.hospital(null);
        assertThat(registroDeParto.getHospital()).isNull();
    }

    @Test
    void posicaoDePartoTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        PosicaoDeParto posicaoDePartoBack = getPosicaoDePartoRandomSampleGenerator();

        registroDeParto.setPosicaoDeParto(posicaoDePartoBack);
        assertThat(registroDeParto.getPosicaoDeParto()).isEqualTo(posicaoDePartoBack);

        registroDeParto.posicaoDeParto(null);
        assertThat(registroDeParto.getPosicaoDeParto()).isNull();
    }

    @Test
    void localDeNascimentoTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        LocalDeNascimento localDeNascimentoBack = getLocalDeNascimentoRandomSampleGenerator();

        registroDeParto.setLocalDeNascimento(localDeNascimentoBack);
        assertThat(registroDeParto.getLocalDeNascimento()).isEqualTo(localDeNascimentoBack);

        registroDeParto.localDeNascimento(null);
        assertThat(registroDeParto.getLocalDeNascimento()).isNull();
    }

    @Test
    void intercorrenciaDoPartoTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        IntercorrenciaDoParto intercorrenciaDoPartoBack = getIntercorrenciaDoPartoRandomSampleGenerator();

        registroDeParto.addIntercorrenciaDoParto(intercorrenciaDoPartoBack);
        assertThat(registroDeParto.getIntercorrenciaDoPartos()).containsOnly(intercorrenciaDoPartoBack);

        registroDeParto.removeIntercorrenciaDoParto(intercorrenciaDoPartoBack);
        assertThat(registroDeParto.getIntercorrenciaDoPartos()).doesNotContain(intercorrenciaDoPartoBack);

        registroDeParto.intercorrenciaDoPartos(new HashSet<>(Set.of(intercorrenciaDoPartoBack)));
        assertThat(registroDeParto.getIntercorrenciaDoPartos()).containsOnly(intercorrenciaDoPartoBack);

        registroDeParto.setIntercorrenciaDoPartos(new HashSet<>());
        assertThat(registroDeParto.getIntercorrenciaDoPartos()).doesNotContain(intercorrenciaDoPartoBack);
    }

    @Test
    void indicacaoDeCesareaTest() {
        RegistroDeParto registroDeParto = getRegistroDePartoRandomSampleGenerator();
        IndicacaoDeCesarea indicacaoDeCesareaBack = getIndicacaoDeCesareaRandomSampleGenerator();

        registroDeParto.addIndicacaoDeCesarea(indicacaoDeCesareaBack);
        assertThat(registroDeParto.getIndicacaoDeCesareas()).containsOnly(indicacaoDeCesareaBack);

        registroDeParto.removeIndicacaoDeCesarea(indicacaoDeCesareaBack);
        assertThat(registroDeParto.getIndicacaoDeCesareas()).doesNotContain(indicacaoDeCesareaBack);

        registroDeParto.indicacaoDeCesareas(new HashSet<>(Set.of(indicacaoDeCesareaBack)));
        assertThat(registroDeParto.getIndicacaoDeCesareas()).containsOnly(indicacaoDeCesareaBack);

        registroDeParto.setIndicacaoDeCesareas(new HashSet<>());
        assertThat(registroDeParto.getIndicacaoDeCesareas()).doesNotContain(indicacaoDeCesareaBack);
    }
}
