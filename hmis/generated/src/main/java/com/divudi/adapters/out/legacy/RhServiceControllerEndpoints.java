package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ServiceController;
import com.divudi.domain.core.data.SessionNumberType;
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
public class RhServiceControllerEndpoints {

    private final ObjectProvider<ServiceController> serviceControllerProvider;

    public RhServiceControllerEndpoints(ObjectProvider<ServiceController> serviceControllerProvider) {
        this.serviceControllerProvider = serviceControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/selectText")
    public ResponseEntity<String> apiServicecontrollerSelecttext() {
        ServiceController bean = serviceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/downloadServicesAsExcel")
    public ResponseEntity<Void> apiServicecontrollerDownloadservicesasexcel() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.downloadServicesAsExcel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/listDeletedServices")
    public ResponseEntity<Void> apiServicecontrollerListdeletedservices() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.listDeletedServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/navigateToDownloadItems")
    public ResponseEntity<Void> apiServicecontrollerNavigatetodownloaditems() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.navigateToDownloadItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/recreateModel")
    public ResponseEntity<Void> apiServicecontrollerRecreatemodel() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.recreateModel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/selectRetiredText")
    public ResponseEntity<String> apiServicecontrollerSelectretiredtext() {
        ServiceController bean = serviceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectRetiredText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/reportedAs")
    public ResponseEntity<Boolean> apiServicecontrollerReportedas() {
        ServiceController bean = serviceControllerProvider.getObject();
        return ResponseEntity.ok(bean.isReportedAs());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/sessionNumberType")
    public ResponseEntity<List<Map<String, String>>> apiServicecontrollerSessionnumbertype() {
        ServiceController bean = serviceControllerProvider.getObject();
        var optionSource = bean.getSessionNumberType();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/billedAs")
    public ResponseEntity<Boolean> apiServicecontrollerBilledas() {
        ServiceController bean = serviceControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledAs());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/undeleteSelectedServices")
    public ResponseEntity<Void> apiServicecontrollerUndeleteselectedservices() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.undeleteSelectedServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceController/removeSelectedItems")
    public ResponseEntity<Void> apiServicecontrollerRemoveselecteditems() {
        ServiceController bean = serviceControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiServicecontrollerInstitutiondepatrments() {
        ServiceController bean = serviceControllerProvider.getObject();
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
}
