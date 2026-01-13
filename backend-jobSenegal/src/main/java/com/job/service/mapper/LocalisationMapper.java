package com.job.service.mapper;

import com.job.domain.Localisation;
import com.job.service.dto.LocalisationDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Localisation} and its DTO {@link LocalisationDTO}.
 */
@Mapper(componentModel = "spring")
public interface LocalisationMapper extends EntityMapper<LocalisationDTO, Localisation> {}
