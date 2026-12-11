package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.reports.IReportType;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.report.ReportLog;
import com.divudi.adapters.out.legacy.service.ReportLogAsyncService;
import java.io.Serializable;
import java.util.Date;
import java.util.concurrent.Future;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ReportTimerController implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(ReportTimerController.class.getName());

    @Autowired
    @Lazy
    private ReportLogAsyncService reportLogAsyncService;

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public void trackReportExecution(Runnable reportGenerationLogic, IReportType reportType, WebUser loggedUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for trackReportExecution — see lower::lir's module docs");
    }

    // TODO(body: ejb_exception_catch_not_carried)
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public void trackReportExecution(Runnable reportGenerationLogic, IReportType reportType, String reportName, WebUser loggedUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for trackReportExecution — see lower::lir's module docs");
    }
}
