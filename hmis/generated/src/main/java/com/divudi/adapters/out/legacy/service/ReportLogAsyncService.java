package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.report.ReportLog;
import com.divudi.adapters.out.legacy.core.facade.ReportLogFacade;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Future;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ReportLogAsyncService {

    private static final Logger LOGGER = Logger.getLogger(ReportLogAsyncService.class.getName());

    @Autowired
    @Lazy
    private ReportLogFacade reportLogFacade;

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public Future<ReportLog> logReport(ReportLog reportLog) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logReport — see lower::lir's module docs");
    }

    public ReportLogFacade getFacade() {
        return reportLogFacade;
    }
}
