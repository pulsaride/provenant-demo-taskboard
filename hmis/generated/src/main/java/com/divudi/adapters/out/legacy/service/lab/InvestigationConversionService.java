package com.divudi.adapters.out.legacy.service.lab;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InvestigationConversionService {

    private static final Logger LOGGER = Logger.getLogger(InvestigationConversionService.class.getName());

    @Autowired
    @Lazy
    private InvestigationConversionTx investigationConversionTx;

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public ConversionResult convertInvestigationsToServices(List<Long> investigationIds) {
        if (investigationIds == null || investigationIds.isEmpty()) {
            return new ConversionResult(0, 0, 0);
        }

        int successCount = 0;
        int skippedCount = 0;
        int failureCount = 0;

        for (Long investigationId : investigationIds) {
            try {
                if (investigationConversionTx.convertToService(investigationId)) {
                    successCount++;
                } else {
                    skippedCount++;
                    LOGGER.log(Level.WARNING, "Skipped conversion: no investigation with id {0}", investigationId);
                }
            } catch (Exception e) {
                LOGGER.log(Level.SEVERE, "Failed to convert investigation " + investigationId + " to a service", e);
                failureCount++;
            }
        }

        return new ConversionResult(successCount, skippedCount, failureCount);
    }

    public static class ConversionResult {

        public ConversionResult(int successCount, int skippedCount, int failureCount) {
            this.successCount = successCount;
            this.skippedCount = skippedCount;
            this.failureCount = failureCount;
        }
        private final int successCount;
        private final int skippedCount;
        private final int failureCount;

        public int getSuccessCount() {
            return successCount;
        }

        public int getSkippedCount() {
            return skippedCount;
        }

        public int getFailureCount() {
            return failureCount;
        }

        public boolean isCompletelySuccessful() {
            return failureCount == 0;
        }

        public boolean hasSkipped() {
            return skippedCount > 0;
        }
    }
}
