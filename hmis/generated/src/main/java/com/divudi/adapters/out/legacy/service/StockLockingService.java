package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.AuditEventController;
import com.divudi.adapters.out.legacy.core.data.dto.StockValidationError;
import com.divudi.adapters.out.legacy.core.data.dto.StockValidationResult;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Inject;
import jakarta.persistence.LockTimeoutException;
import jakarta.persistence.PessimisticLockException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StockLockingService {

    private static final Logger LOGGER = Logger.getLogger(StockLockingService.class.getName());

    private static final int LOCK_TIMEOUT_SECONDS = 30;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Inject
    private AuditEventController auditEventController;

    // TODO(body: retention_calls_stubbed_member:createNewAuditEvent)
    public StockValidationResult lockAndValidateStocks(List<BillItem> billItems, WebUser user, Department department) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for lockAndValidateStocks — see lower::lir's module docs");
    }

    public boolean deductAndReleaseLock(Stock lockedStock, double qty, PharmaceuticalBillItem pbi, Department department) {
        if (lockedStock == null || lockedStock.getId() == null) {
            LOGGER.log(Level.WARNING, "Cannot deduct from null or unsaved stock");
            return false;
        }

        LOGGER.log(Level.FINE, "Deducting {0} from stock {1}", new Object[]{qty, lockedStock.getId()});

        try {
            // Use existing deductFromStock method which handles stock history
            boolean deducted = pharmacyBean.deductFromStock(lockedStock, qty, pbi, department);

            if (deducted) {
                LOGGER.log(Level.FINE, "Successfully deducted {0} from stock {1}",
                        new Object[]{qty, lockedStock.getId()});
            } else {
                LOGGER.log(Level.WARNING, "Failed to deduct {0} from stock {1}",
                        new Object[]{qty, lockedStock.getId()});
            }

            // Lock is automatically released when transaction commits
            return deducted;

        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "Error deducting from stock " + lockedStock.getId(), e);
            return false;
        }
    }

    // TODO(body: retention_calls_stubbed_member:createNewAuditEvent)
    public void releaseLocks(Map<Long, Stock> lockedStocks, String reason) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for releaseLocks — see lower::lir's module docs");
    }

    private String getItemName(Stock stock) {
        if (stock == null) {
            return "Unknown Item";
        }

        try {
            if (stock.getItemBatch() != null && stock.getItemBatch().getItem() != null) {
                String name = stock.getItemBatch().getItem().getName();
                if (name != null && !name.trim().isEmpty()) {
                    return name;
                }
            }
        } catch (Exception e) {
            LOGGER.log(Level.FINE, "Error getting item name from stock", e);
        }

        return "Item (Stock ID: " + stock.getId() + ")";
    }
}
