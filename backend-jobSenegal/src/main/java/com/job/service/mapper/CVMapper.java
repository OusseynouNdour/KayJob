package com.job.service.mapper;

import com.job.domain.CV;
import com.job.domain.Candidat;
import com.job.service.dto.CVDTO;
import com.job.service.dto.CandidatDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link CV} and its DTO {@link CVDTO}.
 */
@Mapper(componentModel = "spring")
public interface CVMapper extends EntityMapper<CVDTO, CV> {
    @Mapping(target = "candidat", source = "candidat", qualifiedByName = "candidatId")
    CVDTO toDto(CV s);

    @Named("candidatId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    CandidatDTO toDtoCandidatId(Candidat candidat);
}
