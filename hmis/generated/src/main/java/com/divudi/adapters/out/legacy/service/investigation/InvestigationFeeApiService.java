package com.divudi.adapters.out.legacy.service.investigation;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.dto.service.ItemFeeCreateRequestDTO;
import com.divudi.domain.core.data.dto.service.ItemFeeDTO;
import com.divudi.domain.core.data.dto.service.ItemFeeUpdateRequestDTO;
import com.divudi.domain.core.data.dto.service.ServiceResponseDTO;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.service.service.ServiceApiService;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InvestigationFeeApiService implements Serializable {

    @Autowired
    @Lazy
    private InvestigationFacade investigationFacade;

    @Autowired
    @Lazy
    private ServiceApiService serviceApiService;

    public List<ItemFeeDTO> listFees(Long investigationId) throws Exception {
        loadInvestigation(investigationId);
        return serviceApiService.listFees(investigationId);
    }

    public ServiceResponseDTO addFee(Long investigationId, ItemFeeCreateRequestDTO request, WebUser user) throws Exception {
        loadInvestigation(investigationId);
        return serviceApiService.addFee(investigationId, request, user);
    }

    // TODO(body: retention_calls_stubbed_member:updateFee)
    public ServiceResponseDTO updateFee(Long investigationId, Long feeId, ItemFeeUpdateRequestDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateFee — see lower::lir's module docs");
    }

    public ServiceResponseDTO removeFee(Long investigationId, Long feeId, WebUser user) throws Exception {
        loadInvestigation(investigationId);
        return serviceApiService.removeFee(investigationId, feeId, user);
    }

    private Investigation loadInvestigation(Long id) throws Exception {
        Investigation ix = investigationFacade.find(id);
        if (ix == null || ix.isRetired()) {
            throw new Exception("Investigation not found with ID: " + id);
        }
        return ix;
    }
}
