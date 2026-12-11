package com.divudi.adapters.out.legacy.core.monitoring;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.io.Serializable;
import java.util.logging.Level;
import java.util.logging.Logger;

@Component
@Transactional(propagation = Propagation.REQUIRED)
public class StockVerificationMetrics implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(StockVerificationMetrics.class.getName());

    // TODO(body: retention_unresolved_type_name)
    public void logSystemInfo(String jobId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logSystemInfo — see lower::lir's module docs");
    }

    public void logDatabaseInfo(String jobId) {
        LOGGER.log(Level.FINE, "[StockVerification-{0}] Database connection monitoring placeholder", jobId);
    }

    public static class PerformanceTimer {
        private long startTime;
        private String operation;
        private String jobId;

        public static PerformanceTimer start(String jobId, String operation) {
            PerformanceTimer timer = new PerformanceTimer();
            timer.jobId = jobId;
            timer.operation = operation;
            timer.startTime = System.currentTimeMillis();

            LOGGER.log(Level.INFO, "[StockVerification-{0}] {1} started",
                      new Object[]{jobId, operation});
            return timer;
        }

        public long logCompletion(int recordCount) {
            long duration = System.currentTimeMillis() - startTime;
            double recordsPerSecond = recordCount > 0 ? recordCount / (duration / 1000.0) : 0;

            LOGGER.log(Level.INFO,
                "[StockVerification-{0}] {1} completed in {2}ms. " +
                "Records: {3}, Rate: {4} records/sec",
                new Object[]{jobId, operation, duration, recordCount,
                           String.format("%.2f", recordsPerSecond)});

            return duration;
        }

        public void logStep(String stepName, int processedSoFar) {
            long elapsed = System.currentTimeMillis() - startTime;
            LOGGER.log(Level.FINE, "[StockVerification-{0}] {1} - {2}: {3} processed in {4}ms",
                      new Object[]{jobId, operation, stepName, processedSoFar, elapsed});
        }

        public long getElapsedTime() {
            return System.currentTimeMillis() - startTime;
        }

        public void logSlowOperation(long thresholdMs, int recordCount) {
            long duration = getElapsedTime();
            if (duration > thresholdMs) {
                LOGGER.log(Level.WARNING,
                    "[StockVerification-{0}] SLOW OPERATION: {1} took {2}ms (threshold: {3}ms) " +
                    "for {4} records",
                    new Object[]{jobId, operation, duration, thresholdMs, recordCount});
            }
        }

        public String getJobId() {
            return jobId;
        }

        public String getOperation() {
            return operation;
        }

        public long getStartTime() {
            return startTime;
        }
    }

    public static class OptimizationMetrics {

        public OptimizationMetrics(String operation) {
            this.operation = operation;
        }
        private long originalDuration;
        private long optimizedDuration;
        private int recordCount;
        private String operation;

        public void setOriginalDuration(long duration) {
            this.originalDuration = duration;
        }

        public void setOptimizedDuration(long duration) {
            this.optimizedDuration = duration;
        }

        public void setRecordCount(int count) {
            this.recordCount = count;
        }

        public void logOptimizationResults(String jobId) {
            if (originalDuration == 0) {
                LOGGER.log(Level.WARNING, "[StockVerification-{0}] Cannot calculate optimization: original duration is 0", jobId);
                return;
            }

            double improvementPercent = ((double)(originalDuration - optimizedDuration) / originalDuration) * 100;
            double originalRate = recordCount > 0 ? recordCount / (originalDuration / 1000.0) : 0;
            double optimizedRate = recordCount > 0 ? recordCount / (optimizedDuration / 1000.0) : 0;
            double throughputGain = optimizedRate - originalRate;

            LOGGER.log(Level.INFO,
                "[StockVerification-{0}] OPTIMIZATION RESULTS for {1}: " +
                "Original: {2}ms ({3} rec/sec), Optimized: {4}ms ({5} rec/sec), " +
                "Improvement: {6}% faster, Throughput gain: +{7} rec/sec",
                new Object[]{jobId, operation, originalDuration,
                           String.format("%.2f", originalRate), optimizedDuration,
                           String.format("%.2f", optimizedRate),
                           String.format("%.2f", improvementPercent),
                           String.format("%.2f", throughputGain)});
        }
    }

    public static class MemoryMetrics {
        private long initialMemory;
        private long peakMemory;
        private String operation;
        private String jobId;

        // TODO(body: retention_unresolved_type_name)
        public static MemoryMetrics start(String jobId, String operation) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for start — see lower::lir's module docs");
        }

        public void sampleMemoryUsage() {
            Runtime runtime = Runtime.getRuntime();
            long currentMemory = runtime.totalMemory() - runtime.freeMemory();
            if (currentMemory > peakMemory) {
                peakMemory = currentMemory;
            }
        }

        public void logMemoryResults(int recordCount) {
            sampleMemoryUsage(); // Final sample

            long memoryGrowth = peakMemory - initialMemory;
            double memoryPerRecord = recordCount > 0 ? (double)memoryGrowth / recordCount : 0;

            LOGGER.log(Level.INFO,
                "[StockVerification-{0}] MEMORY USAGE for {1}: " +
                "Initial: {2} MB, Peak: {3} MB, Growth: {4} MB, " +
                "Memory per record: {5} KB",
                new Object[]{jobId, operation,
                           initialMemory / (1024 * 1024),
                           peakMemory / (1024 * 1024),
                           memoryGrowth / (1024 * 1024),
                           String.format("%.2f", memoryPerRecord / 1024)});
        }
    }
}
