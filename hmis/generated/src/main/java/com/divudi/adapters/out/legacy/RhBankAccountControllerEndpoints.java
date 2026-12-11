package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BankAccountController;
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
public class RhBankAccountControllerEndpoints {

    private final ObjectProvider<BankAccountController> bankAccountControllerProvider;

    public RhBankAccountControllerEndpoints(ObjectProvider<BankAccountController> bankAccountControllerProvider) {
        this.bankAccountControllerProvider = bankAccountControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BankAccountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bankAccountController/completeBankAccount")
    public ResponseEntity<List<Map<String, String>>> apiBankaccountcontrollerCompletebankaccount(@RequestParam(name = "query", required = false) String query) {
        BankAccountController bean = bankAccountControllerProvider.getObject();
        var optionSource = bean.completeBankAccount(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getAccountName());
                optionPair.put("value", BankAccountEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.BankAccountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bankAccountController/manageBankAccounts")
    public ResponseEntity<Void> apiBankaccountcontrollerManagebankaccounts() {
        BankAccountController bean = bankAccountControllerProvider.getObject();
        bean.manageBankAccounts();
        return ResponseEntity.noContent().build();
    }
}
