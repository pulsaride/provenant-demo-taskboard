package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.hr.PaysheetComponentSystemController;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPaysheetComponentSystemControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<PaysheetComponentSystemController> paysheetComponentSystemControllerProvider;

    public RhPaysheetComponentSystemControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<PaysheetComponentSystemController> paysheetComponentSystemControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.paysheetComponentSystemControllerProvider = paysheetComponentSystemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.PaysheetComponentSystemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paysheetComponentSystemController/prepareAdd")
    public ResponseEntity<Void> apiPaysheetcomponentsystemcontrollerPrepareadd(@RequestBody PaysheetComponentSystemControllerPrepareAddRequest body) {
        PaysheetComponentSystemController bean = paysheetComponentSystemControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaysheetComponentTypesSystemDefinded();
            if (body.currentComponentType() != null && (allowedOptions == null || !allowedOptions.contains(body.currentComponentType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setComponentType(body.currentComponentType());
        bean.getCurrent().setIncludeForAllowance(body.currentIncludeForAllowance());
        bean.getCurrent().setIncludedForEpf(body.currentIncludedForEpf());
        bean.getCurrent().setIncludedForEtf(body.currentIncludedForEtf());
        bean.getCurrent().setIncludedForNoPay(body.currentIncludedForNoPay());
        bean.getCurrent().setIncludedForOt(body.currentIncludedForOt());
        bean.getCurrent().setIncludedForPayTax(body.currentIncludedForPayTax());
        bean.getCurrent().setIncludedForPh(body.currentIncludedForPh());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOrderNo(body.currentOrderNo());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaysheetComponentSystemControllerPrepareAddRequest(PaysheetComponentType currentComponentType, boolean currentIncludeForAllowance, boolean currentIncludedForEpf, boolean currentIncludedForEtf, boolean currentIncludedForNoPay, boolean currentIncludedForOt, boolean currentIncludedForPayTax, boolean currentIncludedForPh, String currentName, int currentOrderNo) {}
}
