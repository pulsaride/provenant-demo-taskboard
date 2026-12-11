package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.StockHistoryArchivalController;
import com.divudi.domain.core.data.dto.ArchiveResult;
import com.divudi.adapters.out.legacy.service.archival.StockHistoryArchivalTracker;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStockHistoryArchivalControllerEndpoints {

    private final ObjectProvider<StockHistoryArchivalController> stockHistoryArchivalControllerProvider;

    public RhStockHistoryArchivalControllerEndpoints(ObjectProvider<StockHistoryArchivalController> stockHistoryArchivalControllerProvider) {
        this.stockHistoryArchivalControllerProvider = stockHistoryArchivalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/maxBatches")
    public ResponseEntity<Integer> apiStockhistoryarchivalcontrollerMaxbatches() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaxBatches());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/cutoffDate")
    public ResponseEntity<Date> apiStockhistoryarchivalcontrollerCutoffdate() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCutoffDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/tracker")
    public ResponseEntity<StockHistoryArchivalControllerTrackerView> apiStockhistoryarchivalcontrollerTracker() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(toStockHistoryArchivalControllerTrackerView(bean.getTracker()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockHistoryArchivalControllerTrackerView(int progressPercent) {}

    private static StockHistoryArchivalControllerTrackerView toStockHistoryArchivalControllerTrackerView(StockHistoryArchivalTracker source) {
        return source == null ? null : new StockHistoryArchivalControllerTrackerView(source.getProgressPercent());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/retentionDays")
    public ResponseEntity<Integer> apiStockhistoryarchivalcontrollerRetentiondays() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRetentionDays());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/stockHistoryArchivalController/navigateToArchiveStockHistory")
    public ResponseEntity<Void> apiStockhistoryarchivalcontrollerNavigatetoarchivestockhistory() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        bean.navigateToArchiveStockHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/lastResult")
    public ResponseEntity<StockHistoryArchivalControllerLastResultView> apiStockhistoryarchivalcontrollerLastresult() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(toStockHistoryArchivalControllerLastResultView(bean.getLastResult()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockHistoryArchivalControllerLastResultView(long archivedCount, int batchesRun, long candidateCount, long durationMillis, String endedAt, String message, String startedAt) {}

    private static StockHistoryArchivalControllerLastResultView toStockHistoryArchivalControllerLastResultView(ArchiveResult source) {
        return source == null ? null : new StockHistoryArchivalControllerLastResultView(source.getArchivedCount(), source.getBatchesRun(), source.getCandidateCount(), source.getDurationMillis(), source.getEndedAt() == null ? "" : String.valueOf(source.getEndedAt()), source.getMessage(), source.getStartedAt() == null ? "" : String.valueOf(source.getStartedAt()));
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/batchSize")
    public ResponseEntity<Integer> apiStockhistoryarchivalcontrollerBatchsize() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBatchSize());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/candidateCount")
    public ResponseEntity<Long> apiStockhistoryarchivalcontrollerCandidatecount() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCandidateCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryArchivalController/dryRun")
    public ResponseEntity<Boolean> apiStockhistoryarchivalcontrollerDryrun() {
        StockHistoryArchivalController bean = stockHistoryArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDryRun());
    }
}
