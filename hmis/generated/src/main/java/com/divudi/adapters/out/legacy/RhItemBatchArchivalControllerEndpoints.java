package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ItemBatchArchivalController;
import com.divudi.domain.core.data.dto.ArchiveResult;
import com.divudi.adapters.out.legacy.service.archival.ItemBatchArchivalTracker;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhItemBatchArchivalControllerEndpoints {

    private final ObjectProvider<ItemBatchArchivalController> itemBatchArchivalControllerProvider;

    public RhItemBatchArchivalControllerEndpoints(ObjectProvider<ItemBatchArchivalController> itemBatchArchivalControllerProvider) {
        this.itemBatchArchivalControllerProvider = itemBatchArchivalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemBatchArchivalController/navigateToArchiveItemBatch")
    public ResponseEntity<Void> apiItembatcharchivalcontrollerNavigatetoarchiveitembatch() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        bean.navigateToArchiveItemBatch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/maxBatches")
    public ResponseEntity<Integer> apiItembatcharchivalcontrollerMaxbatches() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaxBatches());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/candidateCount")
    public ResponseEntity<Long> apiItembatcharchivalcontrollerCandidatecount() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCandidateCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/lastResult")
    public ResponseEntity<ItemBatchArchivalControllerLastResultView> apiItembatcharchivalcontrollerLastresult() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(toItemBatchArchivalControllerLastResultView(bean.getLastResult()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemBatchArchivalControllerLastResultView(long archivedCount, int batchesRun, long candidateCount, long durationMillis, String endedAt, String message, String startedAt) {}

    private static ItemBatchArchivalControllerLastResultView toItemBatchArchivalControllerLastResultView(ArchiveResult source) {
        return source == null ? null : new ItemBatchArchivalControllerLastResultView(source.getArchivedCount(), source.getBatchesRun(), source.getCandidateCount(), source.getDurationMillis(), source.getEndedAt() == null ? "" : String.valueOf(source.getEndedAt()), source.getMessage(), source.getStartedAt() == null ? "" : String.valueOf(source.getStartedAt()));
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/batchSize")
    public ResponseEntity<Integer> apiItembatcharchivalcontrollerBatchsize() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBatchSize());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/tracker")
    public ResponseEntity<ItemBatchArchivalControllerTrackerView> apiItembatcharchivalcontrollerTracker() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(toItemBatchArchivalControllerTrackerView(bean.getTracker()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemBatchArchivalControllerTrackerView(int progressPercent) {}

    private static ItemBatchArchivalControllerTrackerView toItemBatchArchivalControllerTrackerView(ItemBatchArchivalTracker source) {
        return source == null ? null : new ItemBatchArchivalControllerTrackerView(source.getProgressPercent());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/cutoffDate")
    public ResponseEntity<Date> apiItembatcharchivalcontrollerCutoffdate() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCutoffDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemBatchArchivalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemBatchArchivalController/dryRun")
    public ResponseEntity<Boolean> apiItembatcharchivalcontrollerDryrun() {
        ItemBatchArchivalController bean = itemBatchArchivalControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDryRun());
    }
}
