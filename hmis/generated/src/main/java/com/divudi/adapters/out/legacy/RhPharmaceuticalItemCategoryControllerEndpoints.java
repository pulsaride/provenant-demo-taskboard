package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmaceuticalItemCategoryController;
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
public class RhPharmaceuticalItemCategoryControllerEndpoints {

    private final ObjectProvider<PharmaceuticalItemCategoryController> pharmaceuticalItemCategoryControllerProvider;

    public RhPharmaceuticalItemCategoryControllerEndpoints(ObjectProvider<PharmaceuticalItemCategoryController> pharmaceuticalItemCategoryControllerProvider) {
        this.pharmaceuticalItemCategoryControllerProvider = pharmaceuticalItemCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemCategoryController/prepareAdd")
    public ResponseEntity<Void> apiPharmaceuticalitemcategorycontrollerPrepareadd(@RequestBody PharmaceuticalItemCategoryControllerPrepareAddRequest body) {
        PharmaceuticalItemCategoryController bean = pharmaceuticalItemCategoryControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setProfitMargin(body.currentProfitMargin());
        bean.getCurrent().setSaleMargin(body.currentSaleMargin());
        bean.getCurrent().setWholeSaleMargin(body.currentWholeSaleMargin());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemCategoryControllerPrepareAddRequest(String currentCode, String currentDescription, String currentName, double currentProfitMargin, Double currentSaleMargin, Double currentWholeSaleMargin) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemCategoryController/downloadAsExcel")
    public ResponseEntity<Void> apiPharmaceuticalitemcategorycontrollerDownloadasexcel(@RequestBody PharmaceuticalItemCategoryControllerDownloadAsExcelRequest body) {
        PharmaceuticalItemCategoryController bean = pharmaceuticalItemCategoryControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setProfitMargin(body.currentProfitMargin());
        bean.getCurrent().setSaleMargin(body.currentSaleMargin());
        bean.getCurrent().setWholeSaleMargin(body.currentWholeSaleMargin());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemCategoryControllerDownloadAsExcelRequest(String currentCode, String currentDescription, String currentName, double currentProfitMargin, Double currentSaleMargin, Double currentWholeSaleMargin) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmaceuticalItemCategoryController/items")
    public ResponseEntity<List<Map<String, String>>> apiPharmaceuticalitemcategorycontrollerItems() {
        PharmaceuticalItemCategoryController bean = pharmaceuticalItemCategoryControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemCategoryController/saveSelected")
    public ResponseEntity<Void> apiPharmaceuticalitemcategorycontrollerSaveselected(@RequestBody PharmaceuticalItemCategoryControllerSaveSelectedRequest body) {
        PharmaceuticalItemCategoryController bean = pharmaceuticalItemCategoryControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setProfitMargin(body.currentProfitMargin());
        bean.getCurrent().setSaleMargin(body.currentSaleMargin());
        bean.getCurrent().setWholeSaleMargin(body.currentWholeSaleMargin());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemCategoryControllerSaveSelectedRequest(String currentCode, String currentDescription, String currentName, double currentProfitMargin, Double currentSaleMargin, Double currentWholeSaleMargin) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemCategoryController/delete")
    public ResponseEntity<Void> apiPharmaceuticalitemcategorycontrollerDelete(@RequestBody PharmaceuticalItemCategoryControllerDeleteRequest body) {
        PharmaceuticalItemCategoryController bean = pharmaceuticalItemCategoryControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setProfitMargin(body.currentProfitMargin());
        bean.getCurrent().setSaleMargin(body.currentSaleMargin());
        bean.getCurrent().setWholeSaleMargin(body.currentWholeSaleMargin());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemCategoryControllerDeleteRequest(String currentCode, String currentDescription, String currentName, double currentProfitMargin, Double currentSaleMargin, Double currentWholeSaleMargin) {}
}
