package com.job.service.dto;

import jakarta.persistence.Lob;
// import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.time.Instant;
import java.util.Objects;

/**
 * A DTO for the {@link com.job.domain.CV} entity.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
public class CVDTO implements Serializable {

    private Long id;

    @Lob
    private byte[] fichier;

    private String fichierContentType;

    private Instant dateDepot;

    private Boolean estPublic;

    private CandidatDTO candidat;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public byte[] getFichier() {
        return fichier;
    }

    public void setFichier(byte[] fichier) {
        this.fichier = fichier;
    }

    public String getFichierContentType() {
        return fichierContentType;
    }

    public void setFichierContentType(String fichierContentType) {
        this.fichierContentType = fichierContentType;
    }

    public Instant getDateDepot() {
        return dateDepot;
    }

    public void setDateDepot(Instant dateDepot) {
        this.dateDepot = dateDepot;
    }

    public Boolean getEstPublic() {
        return estPublic;
    }

    public void setEstPublic(Boolean estPublic) {
        this.estPublic = estPublic;
    }

    public CandidatDTO getCandidat() {
        return candidat;
    }

    public void setCandidat(CandidatDTO candidat) {
        this.candidat = candidat;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof CVDTO)) {
            return false;
        }

        CVDTO cVDTO = (CVDTO) o;
        if (this.id == null) {
            return false;
        }
        return Objects.equals(this.id, cVDTO.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.id);
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "CVDTO{" +
            "id=" + getId() +
            ", fichier='" + getFichier() + "'" +
            ", dateDepot='" + getDateDepot() + "'" +
            ", estPublic='" + getEstPublic() + "'" +
            ", candidat=" + getCandidat() +
            "}";
    }
}
