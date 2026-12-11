package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.HrmVariablesController;
import com.divudi.core.entity.hr.HrmVariables;
import com.divudi.core.entity.hr.PayeeTaxRange;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhHrmVariablesControllerEndpoints {

    private final ObjectProvider<HrmVariablesController> hrmVariablesControllerProvider;

    public RhHrmVariablesControllerEndpoints(ObjectProvider<HrmVariablesController> hrmVariablesControllerProvider) {
        this.hrmVariablesControllerProvider = hrmVariablesControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrmVariablesController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrmVariablesController/saveSelected")
    public ResponseEntity<Void> apiHrmvariablescontrollerSaveselected(@RequestBody HrmVariablesControllerSaveSelectedRequest body) {
        HrmVariablesController bean = hrmVariablesControllerProvider.getObject();
        bean.getCurrent().setEpfCompanyRate(body.currentEpfCompanyRate());
        bean.getCurrent().setEpfRate(body.currentEpfRate());
        bean.getCurrent().setEtfCompanyRate(body.currentEtfCompanyRate());
        bean.getCurrent().setEtfRate(body.currentEtfRate());
        bean.getCurrentPayeeTaxRange().setFromSalary(body.currentPayeeTaxRangeFromSalary());
        bean.getCurrentPayeeTaxRange().setTaxRate(body.currentPayeeTaxRangeTaxRate());
        bean.getCurrentPayeeTaxRange().setToSalary(body.currentPayeeTaxRangeToSalary());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrmVariablesControllerSaveSelectedRequest(double currentEpfCompanyRate, double currentEpfRate, double currentEtfCompanyRate, double currentEtfRate, double currentPayeeTaxRangeFromSalary, double currentPayeeTaxRangeTaxRate, double currentPayeeTaxRangeToSalary) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrmVariablesController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrmVariablesController/addTaxRange")
    public ResponseEntity<Void> apiHrmvariablescontrollerAddtaxrange(@RequestBody HrmVariablesControllerAddTaxRangeRequest body) {
        HrmVariablesController bean = hrmVariablesControllerProvider.getObject();
        bean.getCurrent().setEpfCompanyRate(body.currentEpfCompanyRate());
        bean.getCurrent().setEpfRate(body.currentEpfRate());
        bean.getCurrent().setEtfCompanyRate(body.currentEtfCompanyRate());
        bean.getCurrent().setEtfRate(body.currentEtfRate());
        bean.getCurrentPayeeTaxRange().setFromSalary(body.currentPayeeTaxRangeFromSalary());
        bean.getCurrentPayeeTaxRange().setTaxRate(body.currentPayeeTaxRangeTaxRate());
        bean.getCurrentPayeeTaxRange().setToSalary(body.currentPayeeTaxRangeToSalary());
        bean.addTaxRange();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrmVariablesControllerAddTaxRangeRequest(double currentEpfCompanyRate, double currentEpfRate, double currentEtfCompanyRate, double currentEtfRate, double currentPayeeTaxRangeFromSalary, double currentPayeeTaxRangeTaxRate, double currentPayeeTaxRangeToSalary) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrmVariablesController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrmVariablesController/currentPayeeTaxRange")
    public ResponseEntity<HrmVariablesControllerCurrentPayeeTaxRangeView> apiHrmvariablescontrollerCurrentpayeetaxrange() {
        HrmVariablesController bean = hrmVariablesControllerProvider.getObject();
        return ResponseEntity.ok(toHrmVariablesControllerCurrentPayeeTaxRangeView(bean.getCurrentPayeeTaxRange()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrmVariablesControllerCurrentPayeeTaxRangeView(double fromSalary, double taxRate, double toSalary) {}

    private static HrmVariablesControllerCurrentPayeeTaxRangeView toHrmVariablesControllerCurrentPayeeTaxRangeView(PayeeTaxRange source) {
        return source == null ? null : new HrmVariablesControllerCurrentPayeeTaxRangeView(source.getFromSalary(), source.getTaxRate(), source.getToSalary());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrmVariablesController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrmVariablesController/current")
    public ResponseEntity<HrmVariablesControllerCurrentView> apiHrmvariablescontrollerCurrent() {
        HrmVariablesController bean = hrmVariablesControllerProvider.getObject();
        return ResponseEntity.ok(toHrmVariablesControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrmVariablesControllerCurrentView(double epfCompanyRate, double epfRate, double etfCompanyRate, double etfRate, List<HrmVariablesControllerCurrentTaxRangesView> taxRanges) {}

    private static HrmVariablesControllerCurrentView toHrmVariablesControllerCurrentView(HrmVariables source) {
        return source == null ? null : new HrmVariablesControllerCurrentView(source.getEpfCompanyRate(), source.getEpfRate(), source.getEtfCompanyRate(), source.getEtfRate(), source.getTaxRanges() == null ? null : source.getTaxRanges().stream().map(item -> toHrmVariablesControllerCurrentTaxRangesView(item)).toList());
    }

    public record HrmVariablesControllerCurrentTaxRangesView(double fromSalary, double taxRate, double toSalary) {}

    private static HrmVariablesControllerCurrentTaxRangesView toHrmVariablesControllerCurrentTaxRangesView(PayeeTaxRange source) {
        return source == null ? null : new HrmVariablesControllerCurrentTaxRangesView(source.getFromSalary(), source.getTaxRate(), source.getToSalary());
    }
}
