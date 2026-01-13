package com.job.service.mapper;

import com.job.domain.Localisation;
import com.job.domain.OffreEmploi;
import com.job.domain.Recruteur;
import com.job.domain.TypeContrat;
import com.job.service.dto.LocalisationDTO;
import com.job.service.dto.OffreEmploiDTO;
import com.job.service.dto.RecruteurDTO;
import com.job.service.dto.TypeContratDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link OffreEmploi} and its DTO {@link OffreEmploiDTO}.
 */
@Mapper(componentModel = "spring")
public interface OffreEmploiMapper extends EntityMapper<OffreEmploiDTO, OffreEmploi> {
    @Mapping(target = "recruteur", source = "recruteur", qualifiedByName = "recruteurId")
    @Mapping(target = "typeContrat", source = "typeContrat", qualifiedByName = "typeContratId")
    @Mapping(target = "localisation", source = "localisation", qualifiedByName = "localisationId")
    OffreEmploiDTO toDto(OffreEmploi s);

    @Named("recruteurId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    RecruteurDTO toDtoRecruteurId(Recruteur recruteur);

    @Named("typeContratId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    TypeContratDTO toDtoTypeContratId(TypeContrat typeContrat);

    @Named("localisationId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    LocalisationDTO toDtoLocalisationId(Localisation localisation);
}
