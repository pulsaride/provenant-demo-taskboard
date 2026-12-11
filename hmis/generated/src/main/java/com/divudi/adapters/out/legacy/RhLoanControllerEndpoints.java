package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.LoanController;
import com.divudi.domain.core.data.hr.InterestCalculationType;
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
public class RhLoanControllerEndpoints {

    private final ObjectProvider<LoanController> loanControllerProvider;

    public RhLoanControllerEndpoints(ObjectProvider<LoanController> loanControllerProvider) {
        this.loanControllerProvider = loanControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.LoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loanController/delete")
    public ResponseEntity<Void> apiLoancontrollerDelete(@RequestBody LoanControllerDeleteRequest body) {
        LoanController bean = loanControllerProvider.getObject();
        {
            var allowedOptions = bean.getInterestCalculationTypes();
            if (body.currentInterestCalculationType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentInterestCalculationType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFixedDeduction(body.currentFixedDeduction());
        bean.getCurrent().setInterestCalculationType(body.currentInterestCalculationType());
        bean.getCurrent().setInterestRate(body.currentInterestRate());
        bean.getCurrent().setLoanValue(body.currentLoanValue());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LoanControllerDeleteRequest(double currentFixedDeduction, InterestCalculationType currentInterestCalculationType, double currentInterestRate, double currentLoanValue, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.LoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/loanController/interestCalculationTypes")
    public ResponseEntity<List<Map<String, String>>> apiLoancontrollerInterestcalculationtypes() {
        LoanController bean = loanControllerProvider.getObject();
        var optionSource = bean.getInterestCalculationTypes();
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

    // delegates to the retained backing bean com.divudi.bean.hr.LoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loanController/saveSelected")
    public ResponseEntity<Void> apiLoancontrollerSaveselected(@RequestBody LoanControllerSaveSelectedRequest body) {
        LoanController bean = loanControllerProvider.getObject();
        {
            var allowedOptions = bean.getInterestCalculationTypes();
            if (body.currentInterestCalculationType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentInterestCalculationType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFixedDeduction(body.currentFixedDeduction());
        bean.getCurrent().setInterestCalculationType(body.currentInterestCalculationType());
        bean.getCurrent().setInterestRate(body.currentInterestRate());
        bean.getCurrent().setLoanValue(body.currentLoanValue());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LoanControllerSaveSelectedRequest(double currentFixedDeduction, InterestCalculationType currentInterestCalculationType, double currentInterestRate, double currentLoanValue, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.LoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loanController/prepareAdd")
    public ResponseEntity<Void> apiLoancontrollerPrepareadd(@RequestBody LoanControllerPrepareAddRequest body) {
        LoanController bean = loanControllerProvider.getObject();
        {
            var allowedOptions = bean.getInterestCalculationTypes();
            if (body.currentInterestCalculationType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentInterestCalculationType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFixedDeduction(body.currentFixedDeduction());
        bean.getCurrent().setInterestCalculationType(body.currentInterestCalculationType());
        bean.getCurrent().setInterestRate(body.currentInterestRate());
        bean.getCurrent().setLoanValue(body.currentLoanValue());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LoanControllerPrepareAddRequest(double currentFixedDeduction, InterestCalculationType currentInterestCalculationType, double currentInterestRate, double currentLoanValue, String currentName) {}
}
