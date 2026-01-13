package com.job.domain;

import static com.job.domain.CandidatTestSamples.*;
import static com.job.domain.UtilisateurTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.job.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class CandidatTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Candidat.class);
        Candidat candidat1 = getCandidatSample1();
        Candidat candidat2 = new Candidat();
        assertThat(candidat1).isNotEqualTo(candidat2);

        candidat2.setId(candidat1.getId());
        assertThat(candidat1).isEqualTo(candidat2);

        candidat2 = getCandidatSample2();
        assertThat(candidat1).isNotEqualTo(candidat2);
    }

    @Test
    void utilisateurTest() {
        Candidat candidat = getCandidatRandomSampleGenerator();
        Utilisateur utilisateurBack = getUtilisateurRandomSampleGenerator();

        candidat.setUtilisateur(utilisateurBack);
        assertThat(candidat.getUtilisateur()).isEqualTo(utilisateurBack);

        candidat.utilisateur(null);
        assertThat(candidat.getUtilisateur()).isNull();
    }
}
