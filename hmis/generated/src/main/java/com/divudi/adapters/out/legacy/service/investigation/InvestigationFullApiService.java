package com.divudi.adapters.out.legacy.service.investigation;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.dto.investigation.InvestigationFullDTO;
import com.divudi.domain.core.data.dto.investigation.InvestigationItemDTO;
import com.divudi.domain.core.data.dto.investigation.InvestigationItemValueDTO;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InvestigationFullApiService implements Serializable {

    @Autowired
    @Lazy
    private InvestigationApiService investigationApiService;

    @Autowired
    @Lazy
    private InvestigationComponentApiService investigationComponentApiService;

    @Autowired
    @Lazy
    private InvestigationFormatApiService investigationFormatApiService;

    @Autowired
    @Lazy
    private InvestigationValidatorApiService investigationValidatorApiService;

    @Autowired
    @Lazy
    private InvestigationFeeApiService investigationFeeApiService;

    // TODO(body: retention_calls_stubbed_member:listCalculations)
    public InvestigationFullDTO getFullDefinition(Long investigationId) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFullDefinition — see lower::lir's module docs");
    }
}
