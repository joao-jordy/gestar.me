package io.entrerios.gestarme.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class HospitalTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static Hospital getHospitalSample1() {
        return new Hospital()
            .id(1L)
            .nome("nome1")
            .descricao("descricao1")
            .logradouro("logradouro1")
            .numero("numero1")
            .complemento("complemento1")
            .bairro("bairro1")
            .cep("cep1")
            .cidade("cidade1");
    }

    public static Hospital getHospitalSample2() {
        return new Hospital()
            .id(2L)
            .nome("nome2")
            .descricao("descricao2")
            .logradouro("logradouro2")
            .numero("numero2")
            .complemento("complemento2")
            .bairro("bairro2")
            .cep("cep2")
            .cidade("cidade2");
    }

    public static Hospital getHospitalRandomSampleGenerator() {
        return new Hospital()
            .id(longCount.incrementAndGet())
            .nome(UUID.randomUUID().toString())
            .descricao(UUID.randomUUID().toString())
            .logradouro(UUID.randomUUID().toString())
            .numero(UUID.randomUUID().toString())
            .complemento(UUID.randomUUID().toString())
            .bairro(UUID.randomUUID().toString())
            .cep(UUID.randomUUID().toString())
            .cidade(UUID.randomUUID().toString());
    }
}
