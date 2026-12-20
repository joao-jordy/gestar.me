package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.ZonedDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * A RegistroDeParto.
 */
@Entity
@Table(name = "registro_de_parto")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class RegistroDeParto implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "data_do_parto")
    private ZonedDateTime dataDoParto;

    @Column(name = "duracao_em_horas")
    private Float duracaoEmHoras;

    @Column(name = "observacao")
    private String observacao;

    @JsonIgnoreProperties(value = { "viaDePartoDesejada", "viaDePartoRealizada" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private ViaDeParto viaDePartoDesejada;

    @JsonIgnoreProperties(value = { "viaDePartoDesejada", "viaDePartoRealizada" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private ViaDeParto viaDePartoRealizada;

    @JsonIgnoreProperties(
        value = { "gestante", "gestacao", "tipoSanguineo", "sexo", "aspectoDoRecemNascidos", "registroDeParto" },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @NotNull
    @JoinColumn(unique = true)
    private Bebe bebe;

    @JsonIgnoreProperties(value = { "registroDeParto" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Doula doula;

    @JsonIgnoreProperties(value = { "especialidadeMedica", "obstetra", "pediatra" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Medico obstetra;

    @JsonIgnoreProperties(value = { "especialidadeMedica", "obstetra", "pediatra" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Medico pediatra;

    @JsonIgnoreProperties(value = { "unidadeFederativa", "registroDeParto" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Hospital hospital;

    @ManyToOne(fetch = FetchType.LAZY)
    private PosicaoDeParto posicaoDeParto;

    @ManyToOne(fetch = FetchType.LAZY)
    private LocalDeNascimento localDeNascimento;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_registro_de_parto__intercorrencia_do_parto",
        joinColumns = @JoinColumn(name = "registro_de_parto_id"),
        inverseJoinColumns = @JoinColumn(name = "intercorrencia_do_parto_id")
    )
    @JsonIgnoreProperties(value = { "registroDePartos" }, allowSetters = true)
    private Set<IntercorrenciaDoParto> intercorrenciaDoPartos = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_registro_de_parto__indicacao_de_cesarea",
        joinColumns = @JoinColumn(name = "registro_de_parto_id"),
        inverseJoinColumns = @JoinColumn(name = "indicacao_de_cesarea_id")
    )
    @JsonIgnoreProperties(value = { "registroDePartos" }, allowSetters = true)
    private Set<IndicacaoDeCesarea> indicacaoDeCesareas = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public RegistroDeParto id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ZonedDateTime getDataDoParto() {
        return this.dataDoParto;
    }

    public RegistroDeParto dataDoParto(ZonedDateTime dataDoParto) {
        this.setDataDoParto(dataDoParto);
        return this;
    }

    public void setDataDoParto(ZonedDateTime dataDoParto) {
        this.dataDoParto = dataDoParto;
    }

    public Float getDuracaoEmHoras() {
        return this.duracaoEmHoras;
    }

    public RegistroDeParto duracaoEmHoras(Float duracaoEmHoras) {
        this.setDuracaoEmHoras(duracaoEmHoras);
        return this;
    }

    public void setDuracaoEmHoras(Float duracaoEmHoras) {
        this.duracaoEmHoras = duracaoEmHoras;
    }

    public String getObservacao() {
        return this.observacao;
    }

    public RegistroDeParto observacao(String observacao) {
        this.setObservacao(observacao);
        return this;
    }

    public void setObservacao(String observacao) {
        this.observacao = observacao;
    }

    public ViaDeParto getViaDePartoDesejada() {
        return this.viaDePartoDesejada;
    }

    public void setViaDePartoDesejada(ViaDeParto viaDeParto) {
        this.viaDePartoDesejada = viaDeParto;
    }

    public RegistroDeParto viaDePartoDesejada(ViaDeParto viaDeParto) {
        this.setViaDePartoDesejada(viaDeParto);
        return this;
    }

    public ViaDeParto getViaDePartoRealizada() {
        return this.viaDePartoRealizada;
    }

    public void setViaDePartoRealizada(ViaDeParto viaDeParto) {
        this.viaDePartoRealizada = viaDeParto;
    }

    public RegistroDeParto viaDePartoRealizada(ViaDeParto viaDeParto) {
        this.setViaDePartoRealizada(viaDeParto);
        return this;
    }

    public Bebe getBebe() {
        return this.bebe;
    }

    public void setBebe(Bebe bebe) {
        this.bebe = bebe;
    }

    public RegistroDeParto bebe(Bebe bebe) {
        this.setBebe(bebe);
        return this;
    }

    public Doula getDoula() {
        return this.doula;
    }

    public void setDoula(Doula doula) {
        this.doula = doula;
    }

    public RegistroDeParto doula(Doula doula) {
        this.setDoula(doula);
        return this;
    }

    public Medico getObstetra() {
        return this.obstetra;
    }

    public void setObstetra(Medico medico) {
        this.obstetra = medico;
    }

    public RegistroDeParto obstetra(Medico medico) {
        this.setObstetra(medico);
        return this;
    }

    public Medico getPediatra() {
        return this.pediatra;
    }

    public void setPediatra(Medico medico) {
        this.pediatra = medico;
    }

    public RegistroDeParto pediatra(Medico medico) {
        this.setPediatra(medico);
        return this;
    }

    public Hospital getHospital() {
        return this.hospital;
    }

    public void setHospital(Hospital hospital) {
        this.hospital = hospital;
    }

    public RegistroDeParto hospital(Hospital hospital) {
        this.setHospital(hospital);
        return this;
    }

    public PosicaoDeParto getPosicaoDeParto() {
        return this.posicaoDeParto;
    }

    public void setPosicaoDeParto(PosicaoDeParto posicaoDeParto) {
        this.posicaoDeParto = posicaoDeParto;
    }

    public RegistroDeParto posicaoDeParto(PosicaoDeParto posicaoDeParto) {
        this.setPosicaoDeParto(posicaoDeParto);
        return this;
    }

    public LocalDeNascimento getLocalDeNascimento() {
        return this.localDeNascimento;
    }

    public void setLocalDeNascimento(LocalDeNascimento localDeNascimento) {
        this.localDeNascimento = localDeNascimento;
    }

    public RegistroDeParto localDeNascimento(LocalDeNascimento localDeNascimento) {
        this.setLocalDeNascimento(localDeNascimento);
        return this;
    }

    public Set<IntercorrenciaDoParto> getIntercorrenciaDoPartos() {
        return this.intercorrenciaDoPartos;
    }

    public void setIntercorrenciaDoPartos(Set<IntercorrenciaDoParto> intercorrenciaDoPartos) {
        this.intercorrenciaDoPartos = intercorrenciaDoPartos;
    }

    public RegistroDeParto intercorrenciaDoPartos(Set<IntercorrenciaDoParto> intercorrenciaDoPartos) {
        this.setIntercorrenciaDoPartos(intercorrenciaDoPartos);
        return this;
    }

    public RegistroDeParto addIntercorrenciaDoParto(IntercorrenciaDoParto intercorrenciaDoParto) {
        this.intercorrenciaDoPartos.add(intercorrenciaDoParto);
        return this;
    }

    public RegistroDeParto removeIntercorrenciaDoParto(IntercorrenciaDoParto intercorrenciaDoParto) {
        this.intercorrenciaDoPartos.remove(intercorrenciaDoParto);
        return this;
    }

    public Set<IndicacaoDeCesarea> getIndicacaoDeCesareas() {
        return this.indicacaoDeCesareas;
    }

    public void setIndicacaoDeCesareas(Set<IndicacaoDeCesarea> indicacaoDeCesareas) {
        this.indicacaoDeCesareas = indicacaoDeCesareas;
    }

    public RegistroDeParto indicacaoDeCesareas(Set<IndicacaoDeCesarea> indicacaoDeCesareas) {
        this.setIndicacaoDeCesareas(indicacaoDeCesareas);
        return this;
    }

    public RegistroDeParto addIndicacaoDeCesarea(IndicacaoDeCesarea indicacaoDeCesarea) {
        this.indicacaoDeCesareas.add(indicacaoDeCesarea);
        return this;
    }

    public RegistroDeParto removeIndicacaoDeCesarea(IndicacaoDeCesarea indicacaoDeCesarea) {
        this.indicacaoDeCesareas.remove(indicacaoDeCesarea);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof RegistroDeParto)) {
            return false;
        }
        return getId() != null && getId().equals(((RegistroDeParto) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "RegistroDeParto{" +
            "id=" + getId() +
            ", dataDoParto='" + getDataDoParto() + "'" +
            ", duracaoEmHoras=" + getDuracaoEmHoras() +
            ", observacao='" + getObservacao() + "'" +
            "}";
    }
}
