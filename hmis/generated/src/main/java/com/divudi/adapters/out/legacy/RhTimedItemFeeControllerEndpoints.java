package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.TimedItemFeeController;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.inward.TimedItemDurationUnit;
import com.divudi.core.entity.inward.TimedItemFee;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTimedItemFeeControllerEndpoints {

    private final ObjectProvider<TimedItemFeeController> timedItemFeeControllerProvider;
    private final ApplicationGates gates;

    public RhTimedItemFeeControllerEndpoints(ObjectProvider<TimedItemFeeController> timedItemFeeControllerProvider, ApplicationGates gates) {
        this.timedItemFeeControllerProvider = timedItemFeeControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemFeeController/charges")
    public ResponseEntity<List<TimedItemFeeControllerChargesView>> apiTimeditemfeecontrollerCharges() {
        TimedItemFeeController bean = timedItemFeeControllerProvider.getObject();
        List<TimedItemFee> legacyItems = bean.getCharges();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toTimedItemFeeControllerChargesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TimedItemFeeControllerChargesView(double durationHours, TimedItemDurationUnit durationUnit, double fee, double ffee, String name, boolean oneTime, double overShootHours, boolean repeating, int sortOrder) {}

    private static TimedItemFeeControllerChargesView toTimedItemFeeControllerChargesView(TimedItemFee source) {
        return source == null ? null : new TimedItemFeeControllerChargesView(source.getDurationHours(), source.getDurationUnit(), source.getFee(), source.getFfee(), source.getName(), source.isOneTime(), source.getOverShootHours(), source.isRepeating(), source.getSortOrder());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemFeeController/durationUnits")
    public ResponseEntity<List<Map<String, String>>> apiTimeditemfeecontrollerDurationunits() {
        TimedItemFeeController bean = timedItemFeeControllerProvider.getObject();
        var optionSource = bean.getDurationUnits();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemFeeController/currentFee")
    public ResponseEntity<TimedItemFeeControllerCurrentFeeView> apiTimeditemfeecontrollerCurrentfee() {
        TimedItemFeeController bean = timedItemFeeControllerProvider.getObject();
        return ResponseEntity.ok(toTimedItemFeeControllerCurrentFeeView(bean.getCurrentFee(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TimedItemFeeControllerCurrentFeeView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean booleanValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double durationHours, @JsonInclude(JsonInclude.Include.NON_NULL) TimedItemDurationUnit durationUnit, @JsonInclude(JsonInclude.Include.NON_NULL) Double fee, @JsonInclude(JsonInclude.Include.NON_NULL) FeeType feeType, @JsonInclude(JsonInclude.Include.NON_NULL) Double ffee, @JsonInclude(JsonInclude.Include.NON_NULL) String name, @JsonInclude(JsonInclude.Include.NON_NULL) Double overShootHours, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean repeating, @JsonInclude(JsonInclude.Include.NON_NULL) Integer sortOrder) {}

    private static TimedItemFeeControllerCurrentFeeView toTimedItemFeeControllerCurrentFeeView(TimedItemFee source, ApplicationGates gates) {
        return source == null ? null : new TimedItemFeeControllerCurrentFeeView(gates.g184() ? (source.isBooleanValue()) : null, gates.g396() ? (source.getDurationHours()) : null, gates.g184() ? (source.getDurationUnit()) : null, gates.g184() ? (source.getFee()) : null, gates.g184() ? (source.getFeeType()) : null, gates.g184() ? (source.getFfee()) : null, gates.g184() ? (source.getName()) : null, gates.g396() ? (source.getOverShootHours()) : null, gates.g184() ? (source.isRepeating()) : null, gates.g184() ? (source.getSortOrder()) : null);
    }
}
