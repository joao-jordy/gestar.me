package io.entrerios.gestarme.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;

/**
 * A AspectoDoRecemNascido.
 */
@Entity
@Table(name = "aspecto_do_recem_nascido")
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AspectoDoRecemNascido implements Serializable {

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

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "aspectoDoRecemNascidos")
    @JsonIgnoreProperties(
        value = { "gestante", "gestacao", "tipoSanguineo", "sexo", "aspectoDoRecemNascidos", "registroDeParto" },
        allowSetters = true
    )
    private Set<Bebe> bebes = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public AspectoDoRecemNascido id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return this.nome;
    }

    public AspectoDoRecemNascido nome(String nome) {
        this.setNome(nome);
        return this;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public AspectoDoRecemNascido descricao(String descricao) {
        this.setDescricao(descricao);
        return this;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Set<Bebe> getBebes() {
        return this.bebes;
    }

    public void setBebes(Set<Bebe> bebes) {
        if (this.bebes != null) {
            this.bebes.forEach(i -> i.removeAspectoDoRecemNascido(this));
        }
        if (bebes != null) {
            bebes.forEach(i -> i.addAspectoDoRecemNascido(this));
        }
        this.bebes = bebes;
    }

    public AspectoDoRecemNascido bebes(Set<Bebe> bebes) {
        this.setBebes(bebes);
        return this;
    }

    public AspectoDoRecemNascido addBebe(Bebe bebe) {
        this.bebes.add(bebe);
        bebe.getAspectoDoRecemNascidos().add(this);
        return this;
    }

    public AspectoDoRecemNascido removeBebe(Bebe bebe) {
        this.bebes.remove(bebe);
        bebe.getAspectoDoRecemNascidos().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AspectoDoRecemNascido)) {
            return false;
        }
        return getId() != null && getId().equals(((AspectoDoRecemNascido) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AspectoDoRecemNascido{" +
            "id=" + getId() +
            ", nome='" + getNome() + "'" +
            ", descricao='" + getDescricao() + "'" +
            "}";
    }
}
