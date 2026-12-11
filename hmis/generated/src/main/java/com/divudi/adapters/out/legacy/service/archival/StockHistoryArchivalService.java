package com.divudi.adapters.out.legacy.service.archival;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.dto.ArchiveResult;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_inheritance)
@Service
@Transactional(propagation = Propagation.NOT_SUPPORTED)
public class StockHistoryArchivalService extends ArchivalServiceBase {

    private static final Logger LOGGER = Logger.getLogger(StockHistoryArchivalService.class.getName());

    @PersistenceContext
    private EntityManager em;

    @Autowired
    @Lazy
    private ArchivalBatchTx batchTx;

    @Inject
    private StockHistoryArchivalTracker tracker;

    @Override
    protected EntityManager em() {
        return em;
    }

    @Override
    protected ArchivalBatchTx batchTx() {
        return batchTx;
    }

    @Override
    protected String archiveTable() {
        return "STOCKHISTORYARCHIVE";
    }

    @Override
    protected String sourceTable() {
        return "STOCKHISTORY";
    }

    @Override
    protected String sourceEntityName() {
        return "StockHistory";
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void archiveAsync(Date cutoff, int batchSize, int maxBatches) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for archiveAsync — see lower::lir's module docs");
    }
}
