package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationItemDynamicLabelController;
import com.divudi.domain.core.data.Sex;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationItemDynamicLabelControllerEndpoints {

    private final ObjectProvider<InvestigationItemDynamicLabelController> investigationItemDynamicLabelControllerProvider;

    public RhInvestigationItemDynamicLabelControllerEndpoints(ObjectProvider<InvestigationItemDynamicLabelController> investigationItemDynamicLabelControllerProvider) {
        this.investigationItemDynamicLabelControllerProvider = investigationItemDynamicLabelControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/toAge")
    public ResponseEntity<Long> apiInvestigationitemdynamiclabelcontrollerToage() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToAge());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/fromAgeUnit")
    public ResponseEntity<String> apiInvestigationitemdynamiclabelcontrollerFromageunit() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromAgeUnit());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/sex")
    public ResponseEntity<Sex> apiInvestigationitemdynamiclabelcontrollerSex() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSex());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/toAgeUnit")
    public ResponseEntity<String> apiInvestigationitemdynamiclabelcontrollerToageunit() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToAgeUnit());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/fromAge")
    public ResponseEntity<Long> apiInvestigationitemdynamiclabelcontrollerFromage() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromAge());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationItemDynamicLabelController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationItemDynamicLabelController/flagMessage")
    public ResponseEntity<String> apiInvestigationitemdynamiclabelcontrollerFlagmessage() {
        InvestigationItemDynamicLabelController bean = investigationItemDynamicLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFlagMessage());
    }
}
