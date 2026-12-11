package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.dto.ArchiveResult;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.archival.ItemBatchArchivalTracker;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;

// TODO(field: ejb_reference_not_carried: archivalService: target_not_managed)
@Named
@SessionScope
public class ItemBatchArchivalController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(ItemBatchArchivalController.class.getName());

    private final ConfigOptionApplicationController configOptionController;

    private final ItemBatchArchivalTracker tracker;

    private Date cutoffDate;

    private int batchSize;

    private int maxBatches;

    private boolean dryRun;

    private Long candidateCount;

    public ItemBatchArchivalController(ConfigOptionApplicationController configOptionController, ItemBatchArchivalTracker tracker) {
        this.configOptionController = configOptionController;
        this.tracker = tracker;
    }

    public String navigateToArchiveItemBatch() {
        resetDefaults();
        candidateCount = null;
        return "/dataAdmin/archive_item_batch?faces-redirect=true";
    }

    private void resetDefaults() {
        int retentionDays = sanitisePositive(configOptionController.getIntegerValueByKey(
                "ItemBatch Archive - Retention Days", 365), 365);
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DATE, -retentionDays);
        cutoffDate = cal.getTime();

        batchSize = sanitisePositive(configOptionController.getIntegerValueByKey(
                "ItemBatch Archive - Batch Size", 1000), 1000);
        maxBatches = sanitisePositive(configOptionController.getIntegerValueByKey(
                "ItemBatch Archive - Max Batches Per Run", 20), 20);
        dryRun = true;
    }

    private static int sanitisePositive(Integer raw, int fallback) {
        return (raw == null || raw <= 0) ? fallback : raw;
    }

    // TODO(body: retention_calls_stubbed_member:archivalService)
    public void preview() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for preview — see lower::lir's module docs");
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

    public ItemBatchArchivalTracker getTracker() {
        return tracker;
    }

    public Long getCandidateCount() {
        return candidateCount;
    }
}
