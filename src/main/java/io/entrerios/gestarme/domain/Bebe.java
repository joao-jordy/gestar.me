package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;

/**
 * A Bebe.
 */
@Entity
@Table(name = "bebe")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Bebe implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "nome")
    private String nome;

    @Column(name = "idade_gestacional_em_semanas")
    private Float idadeGestacionalEmSemanas;

    @Column(name = "peso_em_gramas")
    private Float pesoEmGramas;

    @Column(name = "altura_em_centimetros")
    private Float alturaEmCentimetros;

    @Column(name = "intervalo_clampeamento_em_minutos")
    private Float intervaloClampeamentoEmMinutos;

    @Column(name = "apgar")
    private String apgar;

    @Column(name = "capurro_em_semanas")
    private Integer capurroEmSemanas;

    @Column(name = "observacao")
    private String observacao;

    @JsonIgnoreProperties(
        value = {
            "profissao",
            "ocupacao",
            "nivelDeEscolaridade",
            "planoDeSaude",
            "tipoSanguineo",
            "estadoCivil",
            "unidadeFederativa",
            "gestacao",
            "bebe",
        },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @NotNull
    @JoinColumn(unique = true)
    private Gestante gestante;

    @JsonIgnoreProperties(value = { "gestante", "avaliacaoDaGestacao", "bebe" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @NotNull
    @JoinColumn(unique = true)
    private Gestacao gestacao;

    @ManyToOne(fetch = FetchType.LAZY)
    private TipoSanguineo tipoSanguineo;

    @ManyToOne(fetch = FetchType.LAZY)
    private Sexo sexo;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_bebe__aspecto_do_recem_nascido",
        joinColumns = @JoinColumn(name = "bebe_id"),
        inverseJoinColumns = @JoinColumn(name = "aspecto_do_recem_nascido_id")
    )
    @JsonIgnoreProperties(value = { "bebes" }, allowSetters = true)
    private Set<AspectoDoRecemNascido> aspectoDoRecemNascidos = new HashSet<>();

    @JsonIgnoreProperties(
        value = {
            "viaDePartoDesejada",
            "viaDePartoRealizada",
            "bebe",
            "doula",
            "obstetra",
            "pediatra",
            "hospital",
            "posicaoDeParto",
            "localDeNascimento",
            "intercorrenciaDoPartos",
            "indicacaoDeCesareas",
        },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "bebe")
    private RegistroDeParto registroDeParto;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Bebe id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public Bebe nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Float getIdadeGestacionalEmSemanas() {
        return this.idadeGestacionalEmSemanas;
    }

    public Bebe idadeGestacionalEmSemanas(Float idadeGestacionalEmSemanas) {
        this.setIdadeGestacionalEmSemanas(idadeGestacionalEmSemanas);
        return this;
    }

    public void setIdadeGestacionalEmSemanas(Float idadeGestacionalEmSemanas) {
        this.idadeGestacionalEmSemanas = idadeGestacionalEmSemanas;
    }

    public Float getPesoEmGramas() {
        return this.pesoEmGramas;
    }

    public Bebe pesoEmGramas(Float pesoEmGramas) {
        this.setPesoEmGramas(pesoEmGramas);
        return this;
    }

    public void setPesoEmGramas(Float pesoEmGramas) {
        this.pesoEmGramas = pesoEmGramas;
    }

    public Float getAlturaEmCentimetros() {
        return this.alturaEmCentimetros;
    }

    public Bebe alturaEmCentimetros(Float alturaEmCentimetros) {
        this.setAlturaEmCentimetros(alturaEmCentimetros);
        return this;
    }

    public void setAlturaEmCentimetros(Float alturaEmCentimetros) {
        this.alturaEmCentimetros = alturaEmCentimetros;
    }

    public Float getIntervaloClampeamentoEmMinutos() {
        return this.intervaloClampeamentoEmMinutos;
    }

    public Bebe intervaloClampeamentoEmMinutos(Float intervaloClampeamentoEmMinutos) {
        this.setIntervaloClampeamentoEmMinutos(intervaloClampeamentoEmMinutos);
        return this;
    }

    public void setIntervaloClampeamentoEmMinutos(Float intervaloClampeamentoEmMinutos) {
        this.intervaloClampeamentoEmMinutos = intervaloClampeamentoEmMinutos;
    }

    public String getApgar() {
        return this.apgar;
    }

    public Bebe apgar(String apgar) {
        this.setApgar(apgar);
        return this;
    }

    public void setApgar(String apgar) {
        this.apgar = apgar;
    }

    public Integer getCapurroEmSemanas() {
        return this.capurroEmSemanas;
    }

    public Bebe capurroEmSemanas(Integer capurroEmSemanas) {
        this.setCapurroEmSemanas(capurroEmSemanas);
        return this;
    }

    public void setCapurroEmSemanas(Integer capurroEmSemanas) {
        this.capurroEmSemanas = capurroEmSemanas;
    }

    public String getObservacao() {
        return this.observacao;
    }

    public Bebe observacao(String observacao) {
        this.setObservacao(observacao);
        return this;
    }

    public void setObservacao(String observacao) {
        this.observacao = observacao;
    }

    public Gestante getGestante() {
        return this.gestante;
    }

    public void setGestante(Gestante gestante) {
        this.gestante = gestante;
    }

    public Bebe gestante(Gestante gestante) {
        this.setGestante(gestante);
        return this;
    }

    public Gestacao getGestacao() {
        return this.gestacao;
    }

    public void setGestacao(Gestacao gestacao) {
        this.gestacao = gestacao;
    }

    public Bebe gestacao(Gestacao gestacao) {
        this.setGestacao(gestacao);
        return this;
    }

    public TipoSanguineo getTipoSanguineo() {
        return this.tipoSanguineo;
    }

    public void setTipoSanguineo(TipoSanguineo tipoSanguineo) {
        this.tipoSanguineo = tipoSanguineo;
    }

    public Bebe tipoSanguineo(TipoSanguineo tipoSanguineo) {
        this.setTipoSanguineo(tipoSanguineo);
        return this;
    }

    public Sexo getSexo() {
        return this.sexo;
    }

    public void setSexo(Sexo sexo) {
        this.sexo = sexo;
    }

    public Bebe sexo(Sexo sexo) {
        this.setSexo(sexo);
        return this;
    }

    public Set<AspectoDoRecemNascido> getAspectoDoRecemNascidos() {
        return this.aspectoDoRecemNascidos;
    }

    public void setAspectoDoRecemNascidos(Set<AspectoDoRecemNascido> aspectoDoRecemNascidos) {
        this.aspectoDoRecemNascidos = aspectoDoRecemNascidos;
    }

    public Bebe aspectoDoRecemNascidos(Set<AspectoDoRecemNascido> aspectoDoRecemNascidos) {
        this.setAspectoDoRecemNascidos(aspectoDoRecemNascidos);
        return this;
    }

    public Bebe addAspectoDoRecemNascido(AspectoDoRecemNascido aspectoDoRecemNascido) {
        this.aspectoDoRecemNascidos.add(aspectoDoRecemNascido);
        return this;
    }

    public Bebe removeAspectoDoRecemNascido(AspectoDoRecemNascido aspectoDoRecemNascido) {
        this.aspectoDoRecemNascidos.remove(aspectoDoRecemNascido);
        return this;
    }

    public RegistroDeParto getRegistroDeParto() {
        return this.registroDeParto;
    }

    public void setRegistroDeParto(RegistroDeParto registroDeParto) {
        if (this.registroDeParto != null) {
            this.registroDeParto.setBebe(null);
        }
        if (registroDeParto != null) {
            registroDeParto.setBebe(this);
        }
        this.registroDeParto = registroDeParto;
    }

    public Bebe registroDeParto(RegistroDeParto registroDeParto) {
        this.setRegistroDeParto(registroDeParto);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Bebe)) {
            return false;
        }
        return getId() != null && getId().equals(((Bebe) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Bebe{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", idadeGestacionalEmSemanas=" + getIdadeGestacionalEmSemanas() +
            ", pesoEmGramas=" + getPesoEmGramas() +
            ", alturaEmCentimetros=" + getAlturaEmCentimetros() +
            ", intervaloClampeamentoEmMinutos=" + getIntervaloClampeamentoEmMinutos() +
            ", apgar='" + getApgar() + "'" +
            ", capurroEmSemanas=" + getCapurroEmSemanas() +
            ", observacao='" + getObservacao() + "'" +
            "}";
    }
}
