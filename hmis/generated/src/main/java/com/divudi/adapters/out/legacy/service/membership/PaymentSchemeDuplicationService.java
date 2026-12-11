package com.divudi.adapters.out.legacy.service.membership;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.PaymentSchemeFacade;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PaymentSchemeDuplicationService {

    private static final Logger LOGGER = Logger.getLogger(PaymentSchemeDuplicationService.class.getName());

    @Autowired
    @Lazy
    private PaymentSchemeFacade paymentSchemeFacade;

    @Autowired
    @Lazy
    private PriceMatrixFacade priceMatrixFacade;

    // TODO(body: retention_calls_stubbed_member:newMatrixOfSameType)
    public PaymentScheme duplicate(Long sourceSchemeId, WebUser creator) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for duplicate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PriceMatrix newMatrixOfSameType(PriceMatrix source) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for newMatrixOfSameType — see lower::lir's module docs");
    }
}
