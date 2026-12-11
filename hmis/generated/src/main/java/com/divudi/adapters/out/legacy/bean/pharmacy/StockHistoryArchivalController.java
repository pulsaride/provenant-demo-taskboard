package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.dto.ArchiveResult;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.archival.StockHistoryArchivalService;
import com.divudi.adapters.out.legacy.service.archival.StockHistoryArchivalTracker;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class StockHistoryArchivalController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(StockHistoryArchivalController.class.getName());

    @Autowired
    @Lazy
    private StockHistoryArchivalService archivalService;

    private final ConfigOptionApplicationController configOptionController;

    private final StockHistoryArchivalTracker tracker;

    private Date cutoffDate;

    private int retentionDays;

    private int batchSize;

    private int maxBatches;

    private boolean dryRun;

    private Long candidateCount;

    public StockHistoryArchivalController(ConfigOptionApplicationController configOptionController, StockHistoryArchivalTracker tracker) {
        this.configOptionController = configOptionController;
        this.tracker = tracker;
    }

    public String navigateToArchiveStockHistory() {
        resetDefaults();
        candidateCount = null;
        return "/dataAdmin/archive_stock_history?faces-redirect=true";
    }

    private void resetDefaults() {
        retentionDays = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Retention Days", 730), 730);
        recalculateCutoff();

        batchSize = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Batch Size", 2000), 2000);
        maxBatches = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Max Batches Per Run", 50), 50);
        dryRun = true;
    }

    public void recalculateCutoff() {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DATE, -retentionDays);
        cutoffDate = cal.getTime();
    }

    private static int sanitisePositive(Integer raw, int fallback) {
        return (raw == null || raw <= 0) ? fallback : raw;
    }

    public void preview() {
        if (!validateInputs()) {
            return;
        }
        try {
            candidateCount = archivalService.countOlderThan(cutoffDate);
            JsfUtil.addSuccessMessage(candidateCount + " row(s) eligible for archival before "
                    + cutoffDate);
        } catch (Exception ex) {
            LOGGER.log(Level.SEVERE, "StockHistory archival preview failed", ex);
            JsfUtil.addErrorMessage("Preview failed. Please check server logs for details.");
        }
    }

    // TODO(body: retention_calls_stubbed_member:archiveAsync)
    public void run() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for run — see lower::lir's module docs");
    }

    private boolean validateInputs() {
        if (cutoffDate == null) {
            JsfUtil.addErrorMessage("Cutoff date is required");
            return false;
        }
        if (cutoffDate.after(new Date())) {
            JsfUtil.addErrorMessage("Cutoff date cannot be in the future");
            return false;
        }
        if ((batchSize <= 0) || (batchSize > 50000)) {
            JsfUtil.addErrorMessage("Batch size must be between 1 and 50000");
            return false;
        }
        if ((maxBatches <= 0) || (maxBatches > 1000)) {
            JsfUtil.addErrorMessage("Max batches must be between 1 and 1000");
            return false;
        }
        return true;
    }

    public Date getCutoffDate() {
        return cutoffDate;
    }

    public void setCutoffDate(Date cutoffDate) {
        this.cutoffDate = cutoffDate;
    }

    public int getRetentionDays() {
        return retentionDays;
    }

    public void setRetentionDays(int retentionDays) {
        this.retentionDays = retentionDays;
    }

    public int getBatchSize() {
        return batchSize;
    }

    public void setBatchSize(int batchSize) {
        this.batchSize = batchSize;
    }

    public int getMaxBatches() {
        return maxBatches;
    }

    public void setMaxBatches(int maxBatches) {
        this.maxBatches = maxBatches;
    }

    public boolean isDryRun() {
        return dryRun;
    }

    public void setDryRun(boolean dryRun) {
        this.dryRun = dryRun;
    }

    public ArchiveResult getLastResult() {
        return tracker.getLastResult();
    }

    public StockHistoryArchivalTracker getTracker() {
        return tracker;
    }

    public Long getCandidateCount() {
        return candidateCount;
    }
}
