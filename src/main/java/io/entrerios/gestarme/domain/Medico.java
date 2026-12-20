package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;

/**
 * A Medico.
 */
@Entity
@Table(name = "medico")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Medico implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "nome")
    private String nome;

    @Column(name = "descricao")
    private String descricao;

    @ManyToOne(optional = false)
    @NotNull
    private EspecialidadeMedica especialidadeMedica;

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
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "obstetra")
    private RegistroDeParto obstetra;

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
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "pediatra")
    private RegistroDeParto pediatra;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Medico id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public Medico nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public Medico descricao(String descricao) {
        this.setDescricao(descricao);
        return this;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public EspecialidadeMedica getEspecialidadeMedica() {
        return this.especialidadeMedica;
    }

    public void setEspecialidadeMedica(EspecialidadeMedica especialidadeMedica) {
        this.especialidadeMedica = especialidadeMedica;
    }

    public Medico especialidadeMedica(EspecialidadeMedica especialidadeMedica) {
        this.setEspecialidadeMedica(especialidadeMedica);
        return this;
    }

    public RegistroDeParto getObstetra() {
        return this.obstetra;
    }

    public void setObstetra(RegistroDeParto registroDeParto) {
        if (this.obstetra != null) {
            this.obstetra.setObstetra(null);
        }
        if (registroDeParto != null) {
            registroDeParto.setObstetra(this);
        }
        this.obstetra = registroDeParto;
    }

    public Medico obstetra(RegistroDeParto registroDeParto) {
        this.setObstetra(registroDeParto);
        return this;
    }

    public RegistroDeParto getPediatra() {
        return this.pediatra;
    }

    public void setPediatra(RegistroDeParto registroDeParto) {
        if (this.pediatra != null) {
            this.pediatra.setPediatra(null);
        }
        if (registroDeParto != null) {
            registroDeParto.setPediatra(this);
        }
        this.pediatra = registroDeParto;
    }

    public Medico pediatra(RegistroDeParto registroDeParto) {
        this.setPediatra(registroDeParto);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Medico)) {
            return false;
        }
        return getId() != null && getId().equals(((Medico) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Medico{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", descricao='" + getDescricao() + "'" +
            "}";
    }
}
