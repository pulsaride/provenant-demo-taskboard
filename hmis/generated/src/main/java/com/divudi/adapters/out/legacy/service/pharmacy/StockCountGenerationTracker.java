package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Bill;
import java.io.Serializable;
import java.util.Date;
import java.util.concurrent.ConcurrentHashMap;

@Component
@Transactional(propagation = Propagation.REQUIRED)
public class StockCountGenerationTracker implements Serializable {

    private static final long serialVersionUID = 1L;

    private final ConcurrentHashMap<String, Progress> jobs = new ConcurrentHashMap<>();

    public void start(String jobId, int totalItems, String status) {
        Progress p = new Progress();
        p.totalItems = Math.max(totalItems, 0);
        p.processedItems = 0;
        p.status = status;
        p.completed = false;
        p.failed = false;
        p.startedAt = new Date();
        jobs.put(jobId, p);
    }

    public void updateProgress(String jobId, int processed, String status) {
        Progress p = jobs.get(jobId);
        if (p == null) return;
        p.processedItems = processed;
        if (status != null) {
            p.status = status;
        }
    }

    public void complete(String jobId, Bill generatedBill) {
        Progress p = jobs.get(jobId);
        if (p == null) return;
        p.completed = true;
        p.finishedAt = new Date();
        p.generatedBill = generatedBill; // Store the in-memory bill (NOT persisted)
        p.status = "Stock count bill generated successfully";
    }

    public void fail(String jobId, String errorMessage) {
        Progress p = jobs.get(jobId);
        if (p == null) return;
        p.failed = true;
        p.finishedAt = new Date();
        p.status = "Failed";
        p.errorMessage = errorMessage;
    }

    public Progress get(String jobId) {
        return jobs.get(jobId);
    }

    public void remove(String jobId) {
        jobs.remove(jobId);
    }

    public static class Progress implements Serializable {
        private static final long serialVersionUID = 1L;
        public int totalItems;
        public int processedItems;
        public String status;
        public boolean completed;
        public boolean failed;
        public String errorMessage;
        public Date startedAt;
        public Date finishedAt;
        public Long billId;
        public Bill generatedBill;

        public int getTotalItems() {
            return totalItems;
        }

        public int getProcessedItems() {
            return processedItems;
        }

        public String getStatus() {
            return status;
        }

        public boolean isCompleted() {
            return completed;
        }

        public boolean isFailed() {
            return failed;
        }

        public String getErrorMessage() {
            return errorMessage;
        }

        public Date getStartedAt() {
            return startedAt;
        }

        public Date getFinishedAt() {
            return finishedAt;
        }

        public Long getBillId() {
            return billId;
        }

        public Bill getGeneratedBill() {
            return generatedBill;
        }
    }
}
