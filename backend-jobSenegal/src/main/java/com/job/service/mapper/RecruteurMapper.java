package com.job.service.mapper;

import com.job.domain.Recruteur;
import com.job.domain.Utilisateur;
import com.job.service.dto.RecruteurDTO;
import com.job.service.dto.UtilisateurDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Recruteur} and its DTO {@link RecruteurDTO}.
 */
@Mapper(componentModel = "spring")
public interface RecruteurMapper extends EntityMapper<RecruteurDTO, Recruteur> {
    @Mapping(target = "utilisateur", source = "utilisateur", qualifiedByName = "utilisateurId")
    RecruteurDTO toDto(Recruteur s);

    @Named("utilisateurId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    UtilisateurDTO toDtoUtilisateurId(Utilisateur utilisateur);
}
