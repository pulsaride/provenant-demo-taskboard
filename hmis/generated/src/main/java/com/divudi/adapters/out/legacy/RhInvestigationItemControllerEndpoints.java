package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationItemController;
import com.divudi.domain.core.data.CssVerticalAlign;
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
public class RhInvestigationItemControllerEndpoints {

    private final ObjectProvider<InvestigationItemController> investigationItemControllerProvider;

    public RhInvestigationItemControllerEndpoints(ObjectProvider<InvestigationItemController> investigationItemControllerProvider) {
        this.investigationItemControllerProvider = investigationItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/fontSize")
    public ResponseEntity<Double> apiInvestigationitemcontrollerFontsize() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFontSize());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/fixWidth")
    public ResponseEntity<Double> apiInvestigationitemcontrollerFixwidth() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFixWidth());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationItemController/keyCode")
    public ResponseEntity<Integer> apiInvestigationitemcontrollerKeycode() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getKeyCode());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/fixHeight")
    public ResponseEntity<Double> apiInvestigationitemcontrollerFixheight() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFixHeight());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/cssBorder")
    public ResponseEntity<String> apiInvestigationitemcontrollerCssborder() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCssBorder());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/movePercent")
    public ResponseEntity<Double> apiInvestigationitemcontrollerMovepercent() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMovePercent());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/addingString")
    public ResponseEntity<String> apiInvestigationitemcontrollerAddingstring() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAddingString());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiInvestigationitemcontrollerInstitutiondepatrments() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationItemController/toUploadJsonToCreateAnInvestigation")
    public ResponseEntity<Void> apiInvestigationitemcontrollerTouploadjsontocreateaninvestigation() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        bean.toUploadJsonToCreateAnInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationItemController/newTemplate")
    public ResponseEntity<Void> apiInvestigationitemcontrollerNewtemplate() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        bean.newTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationItemController/makeAllInvestigationsAndItemsToMachIxDetails")
    public ResponseEntity<Void> apiInvestigationitemcontrollerMakeallinvestigationsanditemstomachixdetails() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        bean.makeAllInvestigationsAndItemsToMachIxDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationItemController/convertCssValuesToRiValues")
    public ResponseEntity<Void> apiInvestigationitemcontrollerConvertcssvaluestorivalues() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        bean.convertCssValuesToRiValues();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationItemController/designerPageNumberText")
    public ResponseEntity<String> apiInvestigationitemcontrollerDesignerpagenumbertext() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDesignerPageNumberText());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationItemController/previewBackground")
    public ResponseEntity<Boolean> apiInvestigationitemcontrollerPreviewbackground() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPreviewBackground());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationItemController/designerPageItems")
    public ResponseEntity<List<Integer>> apiInvestigationitemcontrollerDesignerpageitems() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDesignerPageItems());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/fontFamily")
    public ResponseEntity<String> apiInvestigationitemcontrollerFontfamily() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFontFamily());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/customCss")
    public ResponseEntity<String> apiInvestigationitemcontrollerCustomcss() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCustomCss());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationItemController/designerPage")
    public ResponseEntity<Integer> apiInvestigationitemcontrollerDesignerpage() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDesignerPage());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemController/cssVerticalAlign")
    public ResponseEntity<CssVerticalAlign> apiInvestigationitemcontrollerCssverticalalign() {
        InvestigationItemController bean = investigationItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCssVerticalAlign());
    }
}
