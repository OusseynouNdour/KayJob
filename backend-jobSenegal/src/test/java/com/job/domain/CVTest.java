package com.job.domain;

import static com.job.domain.CVTestSamples.*;
import static com.job.domain.CandidatTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.job.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class CVTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(CV.class);
        CV cV1 = getCVSample1();
        CV cV2 = new CV();
        assertThat(cV1).isNotEqualTo(cV2);

        cV2.setId(cV1.getId());
        assertThat(cV1).isEqualTo(cV2);

        cV2 = getCVSample2();
        assertThat(cV1).isNotEqualTo(cV2);
    }

    @Test
    void candidatTest() {
        CV cV = getCVRandomSampleGenerator();
        Candidat candidatBack = getCandidatRandomSampleGenerator();

        cV.setCandidat(candidatBack);
        assertThat(cV.getCandidat()).isEqualTo(candidatBack);

        cV.candidat(null);
        assertThat(cV.getCandidat()).isNull();
    }
}
