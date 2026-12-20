package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;

/**
 * A IntercorrenciaDoParto.
 */
@Entity
@Table(name = "intercorrencia_do_parto")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class IntercorrenciaDoParto implements Serializable {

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

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "intercorrenciaDoPartos")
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
    private Set<RegistroDeParto> registroDePartos = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public IntercorrenciaDoParto id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public IntercorrenciaDoParto nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public IntercorrenciaDoParto descricao(String descricao) {
        this.setDescricao(descricao);
        return this;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Set<RegistroDeParto> getRegistroDePartos() {
        return this.registroDePartos;
    }

    public void setRegistroDePartos(Set<RegistroDeParto> registroDePartos) {
        if (this.registroDePartos != null) {
            this.registroDePartos.forEach(i -> i.removeIntercorrenciaDoParto(this));
        }
        if (registroDePartos != null) {
            registroDePartos.forEach(i -> i.addIntercorrenciaDoParto(this));
        }
        this.registroDePartos = registroDePartos;
    }

    public IntercorrenciaDoParto registroDePartos(Set<RegistroDeParto> registroDePartos) {
        this.setRegistroDePartos(registroDePartos);
        return this;
    }

    public IntercorrenciaDoParto addRegistroDeParto(RegistroDeParto registroDeParto) {
        this.registroDePartos.add(registroDeParto);
        registroDeParto.getIntercorrenciaDoPartos().add(this);
        return this;
    }

    public IntercorrenciaDoParto removeRegistroDeParto(RegistroDeParto registroDeParto) {
        this.registroDePartos.remove(registroDeParto);
        registroDeParto.getIntercorrenciaDoPartos().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof IntercorrenciaDoParto)) {
            return false;
        }
        return getId() != null && getId().equals(((IntercorrenciaDoParto) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "IntercorrenciaDoParto{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", descricao='" + getDescricao() + "'" +
            "}";
    }
}
