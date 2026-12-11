package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinic.ClinicScheduleController;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.lab.ItemForItem;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClinicScheduleControllerEndpoints {

    private final ObjectProvider<ClinicScheduleController> clinicScheduleControllerProvider;

    public RhClinicScheduleControllerEndpoints(ObjectProvider<ClinicScheduleController> clinicScheduleControllerProvider) {
        this.clinicScheduleControllerProvider = clinicScheduleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinic.ClinicScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicScheduleController/navigateToChannelScheduleManagement")
    public ResponseEntity<Void> apiClinicschedulecontrollerNavigatetochannelschedulemanagement() {
        ClinicScheduleController bean = clinicScheduleControllerProvider.getObject();
        bean.navigateToChannelScheduleManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinic.ClinicScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicScheduleController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiClinicschedulecontrollerInstitutiondepatrments() {
        ClinicScheduleController bean = clinicScheduleControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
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

    // delegates to the retained backing bean com.divudi.bean.clinic.ClinicScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicScheduleController/additionalItemsAddedForCurrentSession")
    public ResponseEntity<List<ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView>> apiClinicschedulecontrollerAdditionalitemsaddedforcurrentsession() {
        ClinicScheduleController bean = clinicScheduleControllerProvider.getObject();
        List<ItemForItem> legacyItems = bean.getAdditionalItemsAddedForCurrentSession();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView(ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView childItem, Long id) {}

    private static ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView toClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView(ItemForItem source) {
        return source == null ? null : new ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView(source.getChildItem() == null ? null : toClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView(source.getChildItem()), source.getId());
    }

    public record ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView(String name) {}

    private static ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView toClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView(Item source) {
        return source == null ? null : new ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinic.ClinicScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clinicScheduleController/departments")
    public ResponseEntity<List<Map<String, String>>> apiClinicschedulecontrollerDepartments() {
        ClinicScheduleController bean = clinicScheduleControllerProvider.getObject();
        var optionSource = bean.getDepartments();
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

    // delegates to the retained backing bean com.divudi.bean.clinic.ClinicScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicScheduleController/navigateToClinicSchedule")
    public ResponseEntity<Void> apiClinicschedulecontrollerNavigatetoclinicschedule() {
        ClinicScheduleController bean = clinicScheduleControllerProvider.getObject();
        bean.navigateToClinicSchedule();
        return ResponseEntity.noContent().build();
    }
}
