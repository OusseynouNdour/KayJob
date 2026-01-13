package com.job.service.mapper;

import com.job.domain.Candidat;
import com.job.domain.Candidature;
import com.job.domain.OffreEmploi;
import com.job.service.dto.CandidatDTO;
import com.job.service.dto.CandidatureDTO;
import com.job.service.dto.OffreEmploiDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Candidature} and its DTO {@link CandidatureDTO}.
 */
@Mapper(componentModel = "spring")
public interface CandidatureMapper extends EntityMapper<CandidatureDTO, Candidature> {
    @Mapping(target = "candidat", source = "candidat", qualifiedByName = "candidatId")
    @Mapping(target = "offre", source = "offre", qualifiedByName = "offreEmploiId")
    CandidatureDTO toDto(Candidature s);

    @Named("candidatId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    CandidatDTO toDtoCandidatId(Candidat candidat);

    @Named("offreEmploiId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    OffreEmploiDTO toDtoOffreEmploiId(OffreEmploi offreEmploi);
}
