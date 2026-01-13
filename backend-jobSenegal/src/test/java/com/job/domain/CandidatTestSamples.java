package com.job.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class CandidatTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Candidat getCandidatSample1() {
        return new Candidat().id(1L).niveauEtude("niveauEtude1").competences("competences1");
    }

    public static Candidat getCandidatSample2() {
        return new Candidat().id(2L).niveauEtude("niveauEtude2").competences("competences2");
    }

    public static Candidat getCandidatRandomSampleGenerator() {
        return new Candidat()
            .id(longCount.incrementAndGet())
            .niveauEtude(UUID.randomUUID().toString())
            .competences(UUID.randomUUID().toString());
    }
}
