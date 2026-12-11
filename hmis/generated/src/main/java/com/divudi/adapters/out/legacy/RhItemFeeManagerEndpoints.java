package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.ItemFeeManager;
import com.divudi.core.data.dto.CollectingCentreItemFeeCountDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import java.io.IOException;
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
public class RhItemFeeManagerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<ItemFeeManager> itemFeeManagerProvider;
    private final ApplicationGates gates;

    public RhItemFeeManagerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<ItemFeeManager> itemFeeManagerProvider, ApplicationGates gates) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.itemFeeManagerProvider = itemFeeManagerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateItemViseFeeList")
    public ResponseEntity<Void> apiItemfeemanagerNavigateitemvisefeelist() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateItemViseFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToInstitutionItemFeeUpload")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetoinstitutionitemfeeupload() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToInstitutionItemFeeUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadCollectingCentreFeeList")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadcollectingcentrefeelist() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadCollectingCentreFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadToAddDepartmentFeesByItemCode")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadtoadddepartmentfeesbyitemcode() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadToAddDepartmentFeesByItemCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadFeeListItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadfeelistitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadFeeListItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/updateFeesForCcFees")
    public ResponseEntity<Void> apiItemfeemanagerUpdatefeesforccfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.updateFeesForCcFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/assignFeeListToSelectedCentres")
    public ResponseEntity<Void> apiItemfeemanagerAssignfeelisttoselectedcentres(@RequestBody ItemFeeManagerAssignFeeListToSelectedCentresRequest body) {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedFeeListForAssignment = CategoryEntityConverter.asObject(body.selectedFeeListForAssignment(), categoryControllerBean);
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedSelectedFeeListForAssignment != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedFeeListForAssignment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setGlobalFilterValue(body.globalFilterValue());
        bean.setSelectedFeeListForAssignment(convertedSelectedFeeListForAssignment);
        bean.assignFeeListToSelectedCentres();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemFeeManagerAssignFeeListToSelectedCentresRequest(String globalFilterValue, String selectedFeeListForAssignment) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeManager/globalFilterValue")
    public ResponseEntity<String> apiItemfeemanagerGlobalfiltervalue() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        return ResponseEntity.ok(bean.getGlobalFilterValue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToAssignFeeListsToCollectingCentres")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetoassignfeeliststocollectingcentres() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToAssignFeeListsToCollectingCentres();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeManager/totalItemFeeForForeigners")
    public ResponseEntity<Double> apiItemfeemanagerTotalitemfeeforforeigners() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalItemFeeForForeigners());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadAndReplaceListFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadandreplacelistfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadAndReplaceListFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToRetireAllCollectingCentreItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetoretireallcollectingcentreitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToRetireAllCollectingCentreItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToDownloadBaseItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetodownloadbaseitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToDownloadBaseItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToForSiteItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetoforsiteitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToForSiteItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeManager/collectingCentreItemFeeCounts")
    public ResponseEntity<List<ItemFeeManagerCollectingCentreItemFeeCountsView>> apiItemfeemanagerCollectingcentreitemfeecounts() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        List<CollectingCentreItemFeeCountDTO> legacyItems = bean.getCollectingCentreItemFeeCounts();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemFeeManagerCollectingCentreItemFeeCountsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemFeeManagerCollectingCentreItemFeeCountsView(Long activeItemFeesCount, String institutionCode, String institutionName) {}

    private static ItemFeeManagerCollectingCentreItemFeeCountsView toItemFeeManagerCollectingCentreItemFeeCountsView(CollectingCentreItemFeeCountDTO source) {
        return source == null ? null : new ItemFeeManagerCollectingCentreItemFeeCountsView(source.getActiveItemFeesCount(), source.getInstitutionCode(), source.getInstitutionName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeManager/totalActiveCollectingCentreItemFeesCount")
    public ResponseEntity<Long> apiItemfeemanagerTotalactivecollectingcentreitemfeescount() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalActiveCollectingCentreItemFeesCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/toManageItemFees")
    public ResponseEntity<Void> apiItemfeemanagerTomanageitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.toManageItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadToAddCcFeesByItemCode")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadtoaddccfeesbyitemcode() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadToAddCcFeesByItemCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemFeeManager/departments")
    public ResponseEntity<List<Map<String, String>>> apiItemfeemanagerDepartments() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToForDepartmentItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetofordepartmentitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToForDepartmentItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadAndReplaceItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadandreplaceitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadAndReplaceItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToDownloadItemFeesForSites")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetodownloaditemfeesforsites() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToDownloadItemFeesForSites();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/loadCollectingCentresForFeeAssignment")
    public ResponseEntity<Void> apiItemfeemanagerLoadcollectingcentresforfeeassignment(@RequestBody ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest body) {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedFeeListForAssignment = gates.g52() ? CategoryEntityConverter.asObject(body.selectedFeeListForAssignment(), categoryControllerBean) : null;
        if (gates.g52()) {
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedSelectedFeeListForAssignment != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedFeeListForAssignment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.setGlobalFilterValue(body.globalFilterValue());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1511();
        boolean gateAgain6 = gates.g4();
        if (gates.g52() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5 && gateAgain6) { bean.setSelectedFeeListForAssignment(convertedSelectedFeeListForAssignment); }
        bean.loadCollectingCentresForFeeAssignment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest(String globalFilterValue, String selectedFeeListForAssignment) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/downloadBaseItemFeesAsExcel")
    public ResponseEntity<Void> apiItemfeemanagerDownloadbaseitemfeesasexcel() throws IOException {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.downloadBaseItemFeesAsExcel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToCollectingCentreItemFeeList")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetocollectingcentreitemfeelist() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToCollectingCentreItemFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/loadCollectingCentreItemFeeCounts")
    public ResponseEntity<Void> apiItemfeemanagerLoadcollectingcentreitemfeecounts() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.loadCollectingCentreItemFeeCounts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToFeeListFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetofeelistfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToFeeListFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToDownloadItemFeesForLists")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetodownloaditemfeesforlists() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToDownloadItemFeesForLists();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToDownloadItemFeesForCollectingCentres")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetodownloaditemfeesforcollectingcentres() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToDownloadItemFeesForCollectingCentres();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeManager/totalItemFee")
    public ResponseEntity<Double> apiItemfeemanagerTotalitemfee() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalItemFee());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/onFeeListChange")
    public ResponseEntity<Void> apiItemfeemanagerOnfeelistchange(@RequestBody ItemFeeManagerOnFeeListChangeRequest body) {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedFeeListType = CategoryEntityConverter.asObject(body.feeListType(), categoryControllerBean);
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedFeeListType != null && (allowedOptions == null || !allowedOptions.contains(convertedFeeListType))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFeeListType(convertedFeeListType);
        bean.onFeeListChange();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemFeeManagerOnFeeListChangeRequest(String feeListType) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadChangedItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadchangeditemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadChangedItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadToReplaceSiteFeesByItemCode")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadtoreplacesitefeesbyitemcode() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadToReplaceSiteFeesByItemCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/fillBaseItemFees")
    public ResponseEntity<Void> apiItemfeemanagerFillbaseitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.fillBaseItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateItemFeeValueList")
    public ResponseEntity<Void> apiItemfeemanagerNavigateitemfeevaluelist() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateItemFeeValueList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateItemFeeList")
    public ResponseEntity<Void> apiItemfeemanagerNavigateitemfeelist() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateItemFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/retireAllCollectingCentreItemFees")
    public ResponseEntity<Void> apiItemfeemanagerRetireallcollectingcentreitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.retireAllCollectingCentreItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemFeeManager/navigateToItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetoitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/fillFeeListItemFees")
    public ResponseEntity<Void> apiItemfeemanagerFillfeelistitemfees(@RequestBody ItemFeeManagerFillFeeListItemFeesRequest body) {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedFeeListType = CategoryEntityConverter.asObject(body.feeListType(), categoryControllerBean);
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedFeeListType != null && (allowedOptions == null || !allowedOptions.contains(convertedFeeListType))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFeeListType(convertedFeeListType);
        bean.fillFeeListItemFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemFeeManagerFillFeeListItemFeesRequest(String feeListType) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToUploadToAddSiteFeesByItemCode")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetouploadtoaddsitefeesbyitemcode() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToUploadToAddSiteFeesByItemCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemFeeManager/navigateToCollectingCentreItemFees")
    public ResponseEntity<Void> apiItemfeemanagerNavigatetocollectingcentreitemfees() {
        ItemFeeManager bean = itemFeeManagerProvider.getObject();
        bean.navigateToCollectingCentreItemFees();
        return ResponseEntity.noContent().build();
    }
}
