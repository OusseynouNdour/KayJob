package com.job.repository;

import com.job.domain.CV;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the CV entity.
 */
@SuppressWarnings("unused")
@Repository
public interface CVRepository extends JpaRepository<CV, Long> {}
