package com.job.service.impl;

import com.job.domain.CV;
import com.job.repository.CVRepository;
import com.job.service.CVService;
import com.job.service.dto.CVDTO;
import com.job.service.mapper.CVMapper;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service Implementation for managing {@link com.job.domain.CV}.
 */
@Service
@Transactional
public class CVServiceImpl implements CVService {

    private static final Logger LOG = LoggerFactory.getLogger(CVServiceImpl.class);

    private final CVRepository cVRepository;

    private final CVMapper cVMapper;

    public CVServiceImpl(CVRepository cVRepository, CVMapper cVMapper) {
        this.cVRepository = cVRepository;
        this.cVMapper = cVMapper;
    }

    @Override
    public CVDTO save(CVDTO cVDTO) {
        LOG.debug("Request to save CV : {}", cVDTO);
        CV cV = cVMapper.toEntity(cVDTO);
        cV = cVRepository.save(cV);
        return cVMapper.toDto(cV);
    }

    @Override
    public CVDTO update(CVDTO cVDTO) {
        LOG.debug("Request to update CV : {}", cVDTO);
        CV cV = cVMapper.toEntity(cVDTO);
        cV = cVRepository.save(cV);
        return cVMapper.toDto(cV);
    }

    @Override
    public Optional<CVDTO> partialUpdate(CVDTO cVDTO) {
        LOG.debug("Request to partially update CV : {}", cVDTO);

        return cVRepository
            .findById(cVDTO.getId())
            .map(existingCV -> {
                cVMapper.partialUpdate(existingCV, cVDTO);

                return existingCV;
            })
            .map(cVRepository::save)
            .map(cVMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CVDTO> findAll() {
        LOG.debug("Request to get all CVS");
        return cVRepository.findAll().stream().map(cVMapper::toDto).collect(Collectors.toCollection(LinkedList::new));
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<CVDTO> findOne(Long id) {
        LOG.debug("Request to get CV : {}", id);
        return cVRepository.findById(id).map(cVMapper::toDto);
    }

    @Override
    public void delete(Long id) {
        LOG.debug("Request to delete CV : {}", id);
        cVRepository.deleteById(id);
    }
}
