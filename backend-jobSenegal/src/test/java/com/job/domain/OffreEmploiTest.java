package com.job.domain;

import static com.job.domain.LocalisationTestSamples.*;
import static com.job.domain.OffreEmploiTestSamples.*;
import static com.job.domain.RecruteurTestSamples.*;
import static com.job.domain.TypeContratTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.job.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class OffreEmploiTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(OffreEmploi.class);
        OffreEmploi offreEmploi1 = getOffreEmploiSample1();
        OffreEmploi offreEmploi2 = new OffreEmploi();
        assertThat(offreEmploi1).isNotEqualTo(offreEmploi2);

        offreEmploi2.setId(offreEmploi1.getId());
        assertThat(offreEmploi1).isEqualTo(offreEmploi2);

        offreEmploi2 = getOffreEmploiSample2();
        assertThat(offreEmploi1).isNotEqualTo(offreEmploi2);
    }

    @Test
    void recruteurTest() {
        OffreEmploi offreEmploi = getOffreEmploiRandomSampleGenerator();
        Recruteur recruteurBack = getRecruteurRandomSampleGenerator();

        offreEmploi.setRecruteur(recruteurBack);
        assertThat(offreEmploi.getRecruteur()).isEqualTo(recruteurBack);

        offreEmploi.recruteur(null);
        assertThat(offreEmploi.getRecruteur()).isNull();
    }

    @Test
    void typeContratTest() {
        OffreEmploi offreEmploi = getOffreEmploiRandomSampleGenerator();
        TypeContrat typeContratBack = getTypeContratRandomSampleGenerator();

        offreEmploi.setTypeContrat(typeContratBack);
        assertThat(offreEmploi.getTypeContrat()).isEqualTo(typeContratBack);

        offreEmploi.typeContrat(null);
        assertThat(offreEmploi.getTypeContrat()).isNull();
    }

    @Test
    void localisationTest() {
        OffreEmploi offreEmploi = getOffreEmploiRandomSampleGenerator();
        Localisation localisationBack = getLocalisationRandomSampleGenerator();

        offreEmploi.setLocalisation(localisationBack);
        assertThat(offreEmploi.getLocalisation()).isEqualTo(localisationBack);

        offreEmploi.localisation(null);
        assertThat(offreEmploi.getLocalisation()).isNull();
    }
}
