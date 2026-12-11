package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.HistoryType;
import com.divudi.adapters.out.legacy.core.data.dto.StockHistoryDTO;
import com.divudi.core.entity.pharmacy.StockHistory;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.List;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StockHistoryFacade extends AbstractFacade<StockHistory> {

    public StockHistoryFacade() {
        super(StockHistory.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public StockHistory findByPharmaceuticalBillItem(com.divudi.core.entity.pharmacy.PharmaceuticalBillItem pbItem) {
        if (pbItem == null || pbItem.getId() == null) {
            return null;
        }
        String jpql = "select sh from StockHistory sh where sh.pbItem=:pbItem order by sh.id desc";
        java.util.Map<String, Object> params = new java.util.HashMap<>();
        params.put("pbItem", pbItem);
        List<StockHistory> results = findByJpql(jpql, params);
        return (results == null || results.isEmpty()) ? null : results.get(0);
    }

    private String shUnionSrc(String columns) {
        return ((("(SELECT " + columns) + " FROM STOCKHISTORY UNION ALL SELECT ") + columns) + " FROM STOCKHISTORYARCHIVE)";
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtRetailRateOptimized(Date date, Long departmentId, boolean includeArchived) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtRetailRateOptimized(Date date, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtRetailRateTwoStep(Date date, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRateTwoStep — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtCostRateOptimized(Date date, Long departmentId, boolean includeArchived) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtCostRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtCostRateOptimized(Date date, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtCostRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtPurchaseRateOptimized(Date date, Long departmentId, boolean includeArchived) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtPurchaseRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public double calculateStockValueAtPurchaseRateOptimized(Date date, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtPurchaseRateOptimized — see lower::lir's module docs");
    }

    public List<StockHistoryDTO> findStockHistoryDtos(Long itemId, Long departmentId, Long billId, Date fromDate, Date toDate, HistoryType historyType, int maxResults) {
        return findStockHistoryDtos(itemId, departmentId, billId, fromDate, toDate, historyType, maxResults, false);
    }

    // TODO(body: retention_calls_stubbed_member:queryStockHistoryDtos)
    public List<StockHistoryDTO> findStockHistoryDtos(Long itemId, Long departmentId, Long billId, Date fromDate, Date toDate, HistoryType historyType, int maxResults, boolean includeArchived) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findStockHistoryDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<StockHistoryDTO> queryStockHistoryDtos(String entityName, Long itemId, Long departmentId, Long billId, Date fromDate, Date toDate, HistoryType historyType, int maxResults) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for queryStockHistoryDtos — see lower::lir's module docs");
    }
}
