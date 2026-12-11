package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DosageFormController;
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
public class RhDosageFormControllerEndpoints {

    private final ObjectProvider<DosageFormController> dosageFormControllerProvider;

    public RhDosageFormControllerEndpoints(ObjectProvider<DosageFormController> dosageFormControllerProvider) {
        this.dosageFormControllerProvider = dosageFormControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DosageFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dosageFormController/downloadAsExcel")
    public ResponseEntity<Void> apiDosageformcontrollerDownloadasexcel(@RequestBody DosageFormControllerDownloadAsExcelRequest body) {
        DosageFormController bean = dosageFormControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DosageFormControllerDownloadAsExcelRequest(String currentCode, String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DosageFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dosageFormController/items")
    public ResponseEntity<List<Map<String, String>>> apiDosageformcontrollerItems() {
        DosageFormController bean = dosageFormControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DosageFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dosageFormController/saveSelected")
    public ResponseEntity<Void> apiDosageformcontrollerSaveselected(@RequestBody DosageFormControllerSaveSelectedRequest body) {
        DosageFormController bean = dosageFormControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DosageFormControllerSaveSelectedRequest(String currentCode, String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DosageFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dosageFormController/prepareAdd")
    public ResponseEntity<Void> apiDosageformcontrollerPrepareadd(@RequestBody DosageFormControllerPrepareAddRequest body) {
        DosageFormController bean = dosageFormControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DosageFormControllerPrepareAddRequest(String currentCode, String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DosageFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dosageFormController/delete")
    public ResponseEntity<Void> apiDosageformcontrollerDelete(@RequestBody DosageFormControllerDeleteRequest body) {
        DosageFormController bean = dosageFormControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DosageFormControllerDeleteRequest(String currentCode, String currentDescription, String currentName) {}
}
