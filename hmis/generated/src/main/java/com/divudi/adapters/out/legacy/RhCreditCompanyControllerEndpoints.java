package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.CreditCompanyController;
import com.divudi.bean.common.InstitutionController;
import com.divudi.core.data.InstitutionType;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCreditCompanyControllerEndpoints {

    private final ObjectProvider<CreditCompanyController> creditCompanyControllerProvider;
    private final ObjectProvider<InstitutionController> institutionControllerProvider;

    public RhCreditCompanyControllerEndpoints(ObjectProvider<CreditCompanyController> creditCompanyControllerProvider, ObjectProvider<InstitutionController> institutionControllerProvider) {
        this.creditCompanyControllerProvider = creditCompanyControllerProvider;
        this.institutionControllerProvider = institutionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyController/fillCreditCompany")
    public ResponseEntity<Void> apiCreditcompanycontrollerFillcreditcompany() {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        bean.fillCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/creditCompanyController/prepareAdd")
    public ResponseEntity<Void> apiCreditcompanycontrollerPrepareadd(@RequestBody CreditCompanyControllerPrepareAddRequest body) {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInwardDiscount(body.currentInwardDiscount());
        bean.getCurrent().setLabBillDiscount(body.currentLabBillDiscount());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOpdBillDiscount(body.currentOpdBillDiscount());
        bean.getCurrent().setPharmacyDiscount(body.currentPharmacyDiscount());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CreditCompanyControllerPrepareAddRequest(String currentAddress, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, double currentInwardDiscount, double currentLabBillDiscount, String currentMobile, String currentName, double currentOpdBillDiscount, double currentPharmacyDiscount) {}

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyController/institutionType")
    public ResponseEntity<InstitutionType> apiCreditcompanycontrollerInstitutiontype() {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInstitutionType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyController/fillInstitutions")
    public ResponseEntity<Void> apiCreditcompanycontrollerFillinstitutions(@RequestBody InstitutionType body) {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        InstitutionController institutionControllerBean = institutionControllerProvider.getObject();
        {
            var allowedOptions = institutionControllerBean.getInstitutionTypes();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setInstitutionType(body);
        bean.fillInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyController/delete")
    public ResponseEntity<Void> apiCreditcompanycontrollerDelete(@RequestBody CreditCompanyControllerDeleteRequest body) {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInwardDiscount(body.currentInwardDiscount());
        bean.getCurrent().setLabBillDiscount(body.currentLabBillDiscount());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOpdBillDiscount(body.currentOpdBillDiscount());
        bean.getCurrent().setPharmacyDiscount(body.currentPharmacyDiscount());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CreditCompanyControllerDeleteRequest(String currentAddress, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, double currentInwardDiscount, double currentLabBillDiscount, String currentMobile, String currentName, double currentOpdBillDiscount, double currentPharmacyDiscount) {}

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyController/saveSelected")
    public ResponseEntity<Void> apiCreditcompanycontrollerSaveselected(@RequestBody CreditCompanyControllerSaveSelectedRequest body) {
        CreditCompanyController bean = creditCompanyControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInwardDiscount(body.currentInwardDiscount());
        bean.getCurrent().setLabBillDiscount(body.currentLabBillDiscount());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOpdBillDiscount(body.currentOpdBillDiscount());
        bean.getCurrent().setPharmacyDiscount(body.currentPharmacyDiscount());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CreditCompanyControllerSaveSelectedRequest(String currentAddress, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, double currentInwardDiscount, double currentLabBillDiscount, String currentMobile, String currentName, double currentOpdBillDiscount, double currentPharmacyDiscount) {}
}
