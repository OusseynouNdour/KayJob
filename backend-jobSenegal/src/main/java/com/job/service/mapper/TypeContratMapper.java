package com.job.service.mapper;

import com.job.domain.TypeContrat;
import com.job.service.dto.TypeContratDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link TypeContrat} and its DTO {@link TypeContratDTO}.
 */
@Mapper(componentModel = "spring")
public interface TypeContratMapper extends EntityMapper<TypeContratDTO, TypeContrat> {}
