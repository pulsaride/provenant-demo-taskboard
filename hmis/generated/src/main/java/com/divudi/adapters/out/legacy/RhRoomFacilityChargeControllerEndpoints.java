package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomFacilityChargeController;
import com.divudi.domain.core.data.inward.TimedItemDurationUnit;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomFacilityChargeControllerEndpoints {

    private final ObjectProvider<RoomFacilityChargeController> roomFacilityChargeControllerProvider;

    public RhRoomFacilityChargeControllerEndpoints(ObjectProvider<RoomFacilityChargeController> roomFacilityChargeControllerProvider) {
        this.roomFacilityChargeControllerProvider = roomFacilityChargeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/roomFacilityCharges")
    public ResponseEntity<List<RoomFacilityChargeControllerRoomFacilityChargesView>> apiRoomfacilitychargecontrollerRoomfacilitycharges() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        List<RoomFacilityCharge> legacyItems = bean.getRoomFacilityCharges();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRoomFacilityChargeControllerRoomFacilityChargesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RoomFacilityChargeControllerRoomFacilityChargesView(double adminstrationCharge, RoomFacilityChargeControllerRoomFacilityChargesDepartmentView department, Double linenCharge, Double maintananceCharge, double medicalCareCharge, Double moCharge, String name, Double nursingCharge, Double roomCharge) {}

    private static RoomFacilityChargeControllerRoomFacilityChargesView toRoomFacilityChargeControllerRoomFacilityChargesView(RoomFacilityCharge source) {
        return source == null ? null : new RoomFacilityChargeControllerRoomFacilityChargesView(source.getAdminstrationCharge(), source.getDepartment() == null ? null : toRoomFacilityChargeControllerRoomFacilityChargesDepartmentView(source.getDepartment()), source.getLinenCharge(), source.getMaintananceCharge(), source.getMedicalCareCharge(), source.getMoCharge(), source.getName(), source.getNursingCharge(), source.getRoomCharge());
    }

    public record RoomFacilityChargeControllerRoomFacilityChargesDepartmentView(String name) {}

    private static RoomFacilityChargeControllerRoomFacilityChargesDepartmentView toRoomFacilityChargeControllerRoomFacilityChargesDepartmentView(Department source) {
        return source == null ? null : new RoomFacilityChargeControllerRoomFacilityChargesDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/nursingCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerNursingcharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNursingCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/roomCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerRoomcharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRoomCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/durationUnits")
    public ResponseEntity<List<Map<String, String>>> apiRoomfacilitychargecontrollerDurationunits() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/roomFacilityChargeController/completeRoom")
    public ResponseEntity<List<Map<String, String>>> apiRoomfacilitychargecontrollerCompleteroom(@RequestParam(name = "query", required = false) String query) {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        var optionSource = bean.completeRoom(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", RoomFacilityChargeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/maintananceCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerMaintanancecharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaintananceCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/linenCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerLinencharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLinenCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/medicalCareCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerMedicalcarecharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMedicalCareCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/moCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerMocharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMoCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/roomFacilityChargeController/completeRoomChargeAll")
    public ResponseEntity<List<Map<String, String>>> apiRoomfacilitychargecontrollerCompleteroomchargeall(@RequestParam(name = "query", required = false) String query) {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        var optionSource = bean.completeRoomChargeAll(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", RoomFacilityChargeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomFacilityChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomFacilityChargeController/adminstrationCharge")
    public ResponseEntity<Double> apiRoomfacilitychargecontrollerAdminstrationcharge() {
        RoomFacilityChargeController bean = roomFacilityChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdminstrationCharge());
    }
}
