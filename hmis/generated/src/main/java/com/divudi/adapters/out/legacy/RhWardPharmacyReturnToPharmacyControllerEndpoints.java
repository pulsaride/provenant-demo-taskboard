package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.WardPharmacyReturnToPharmacyController;
import com.divudi.core.entity.Bill;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWardPharmacyReturnToPharmacyControllerEndpoints {

    private final ObjectProvider<WardPharmacyReturnToPharmacyController> wardPharmacyReturnToPharmacyControllerProvider;

    public RhWardPharmacyReturnToPharmacyControllerEndpoints(ObjectProvider<WardPharmacyReturnToPharmacyController> wardPharmacyReturnToPharmacyControllerProvider) {
        this.wardPharmacyReturnToPharmacyControllerProvider = wardPharmacyReturnToPharmacyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyReturnToPharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wardPharmacyReturnToPharmacyController/selectedReceiveBill")
    public ResponseEntity<WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView> apiWardpharmacyreturntopharmacycontrollerSelectedreceivebill() {
        WardPharmacyReturnToPharmacyController bean = wardPharmacyReturnToPharmacyControllerProvider.getObject();
        return ResponseEntity.ok(toWardPharmacyReturnToPharmacyControllerSelectedReceiveBillView(bean.getSelectedReceiveBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView(String deptId) {}

    private static WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView toWardPharmacyReturnToPharmacyControllerSelectedReceiveBillView(Bill source) {
        return source == null ? null : new WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView(source.getDeptId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyReturnToPharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyReturnToPharmacyController/navigateToReturnAllPatients")
    public ResponseEntity<Void> apiWardpharmacyreturntopharmacycontrollerNavigatetoreturnallpatients() {
        WardPharmacyReturnToPharmacyController bean = wardPharmacyReturnToPharmacyControllerProvider.getObject();
        bean.navigateToReturnAllPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyReturnToPharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wardPharmacyReturnToPharmacyController/pharmacies")
    public ResponseEntity<List<Map<String, String>>> apiWardpharmacyreturntopharmacycontrollerPharmacies() {
        WardPharmacyReturnToPharmacyController bean = wardPharmacyReturnToPharmacyControllerProvider.getObject();
        var optionSource = bean.getPharmacies();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyReturnToPharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wardPharmacyReturnToPharmacyController/comment")
    public ResponseEntity<String> apiWardpharmacyreturntopharmacycontrollerComment() {
        WardPharmacyReturnToPharmacyController bean = wardPharmacyReturnToPharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
