package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DealerController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDealerControllerEndpoints {

    private final ObjectProvider<DealerController> dealerControllerProvider;

    public RhDealerControllerEndpoints(ObjectProvider<DealerController> dealerControllerProvider) {
        this.dealerControllerProvider = dealerControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealerController/deletedDealorList")
    public ResponseEntity<Void> apiDealercontrollerDeleteddealorlist() {
        DealerController bean = dealerControllerProvider.getObject();
        bean.deletedDealorList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealerController/delete")
    public ResponseEntity<Void> apiDealercontrollerDelete(@RequestBody DealerControllerDeleteRequest body) {
        DealerController bean = dealerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealerControllerDeleteRequest(String currentAddress, String currentFax, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealerController/saveSelected")
    public ResponseEntity<Void> apiDealercontrollerSaveselected(@RequestBody DealerControllerSaveSelectedRequest body) {
        DealerController bean = dealerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealerControllerSaveSelectedRequest(String currentAddress, String currentFax, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealerController/prepareAdd")
    public ResponseEntity<Void> apiDealercontrollerPrepareadd(@RequestBody DealerControllerPrepareAddRequest body) {
        DealerController bean = dealerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealerControllerPrepareAddRequest(String currentAddress, String currentFax, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealerController/generateCodeForDealor")
    public ResponseEntity<Void> apiDealercontrollerGeneratecodefordealor(@RequestBody DealerControllerGenerateCodeForDealorRequest body) {
        DealerController bean = dealerControllerProvider.getObject();
        bean.getCurrent().setAccountNo(body.currentAccountNo());
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setBankName(body.currentBankName());
        bean.getCurrent().setBranchName(body.currentBranchName());
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setContactPersonName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInactive(body.currentInactive());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setLegalCompany(body.currentLegalCompany());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPaymentCompanyName(body.currentPaymentCompanyName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.getCurrent().setQbSupplierName(body.currentQbSupplierName());
        bean.getCurrent().setWeb(body.currentWeb());
        bean.generateCodeForDealor();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealerControllerGenerateCodeForDealorRequest(String currentAccountNo, String currentAddress, String currentBankName, String currentBranchName, String currentCode, String currentContactPersonName, String currentEmail, String currentFax, boolean currentInactive, String currentInstitutionCode, String currentLegalCompany, String currentMobile, String currentName, String currentPaymentCompanyName, String currentPhone, String currentQbSupplierName, String currentWeb) {}
}
