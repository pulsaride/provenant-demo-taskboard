package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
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
public class StockCountGenerationService {

    private static final Logger LOGGER = Logger.getLogger(StockCountGenerationService.class.getName());

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private StockCountGenerationTracker progressTracker;

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void generateStockCountBillAsync(String jobId, Department department, boolean includeZeroStock, int zeroStockLimit, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateStockCountBillAsync — see lower::lir's module docs");
    }
}
