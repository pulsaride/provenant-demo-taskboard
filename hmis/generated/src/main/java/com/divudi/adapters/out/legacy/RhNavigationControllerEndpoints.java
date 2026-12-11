package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.NavigationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhNavigationControllerEndpoints {

    private final ObjectProvider<NavigationController> navigationControllerProvider;

    public RhNavigationControllerEndpoints(ObjectProvider<NavigationController> navigationControllerProvider) {
        this.navigationControllerProvider = navigationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToInstitutionBulkDelete")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoinstitutionbulkdelete() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToInstitutionBulkDelete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToDepartmentBulkDelete")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetodepartmentbulkdelete() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToDepartmentBulkDelete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentMethodAllowed")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentmethodallowed() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentMethodAllowed();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountforCreditCompanyItems")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountforcreditcompanyitems() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountforCreditCompanyItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountOpdByDepartment")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountopdbydepartment() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountOpdByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountOpdByItem")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountopdbyitem() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountOpdByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountPharmacyByCategory")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountpharmacybycategory() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountPharmacyByCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToManageBanks")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomanagebanks() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToManageBanks();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToReportInward")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoreportinward() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToReportInward();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToInstitutionBranch")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoinstitutionbranch() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToInstitutionBranch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountOpdBtCategory")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountopdbtcategory() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountOpdBtCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentMethodDiscountOpdByCategory")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentmethoddiscountopdbycategory() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentMethodDiscountOpdByCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToAdminDoctorConsultant")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoadmindoctorconsultant() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToAdminDoctorConsultant();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToBankingBranch")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetobankingbranch() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToBankingBranch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipPaymentMethodAllowed")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershippaymentmethodallowed() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipPaymentMethodAllowed();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/navigationController/navigateToCollectingCenter")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetocollectingcenter() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToCollectingCenter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipSchemeDiscountChannelingByDepartment")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershipschemediscountchannelingbydepartment() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipSchemeDiscountChannelingByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToDoctorSpecilaity")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetodoctorspecilaity() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToDoctorSpecilaity();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToArea")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoarea() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToArea();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToAdminUserStaff")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoadminuserstaff() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToAdminUserStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentMethodDiscountOpdByDepartment")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentmethoddiscountopdbydepartment() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentMethodDiscountOpdByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentMethodDiscountOpdByItem")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentmethoddiscountopdbyitem() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentMethodDiscountOpdByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPersonInstitution")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopersoninstitution() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPersonInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToCreditCompanyUpload")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetocreditcompanyupload() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToCreditCompanyUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountforCreditCompany")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountforcreditcompany() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountforCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountOpdBySite")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountopdbysite() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountOpdBySite();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipSchemeDiscountOpdByDepartment")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershipschemediscountopdbydepartment() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipSchemeDiscountOpdByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToListBanks")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetolistbanks() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToListBanks();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToAdminDoctorSpeciality")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoadmindoctorspeciality() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToAdminDoctorSpeciality();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToManageSite")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomanagesite() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToManageSite();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToPaymentSchemeDiscountChannel")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetopaymentschemediscountchannel() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToPaymentSchemeDiscountChannel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToManageInstitution")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomanageinstitution() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToManageInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToListBankAccounts")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetolistbankaccounts() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToListBankAccounts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/navigationController/navigateToHome")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetohome() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToHome();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToReportOpd")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoreportopd() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToReportOpd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipSchemeDiscountInward")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershipschemediscountinward() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipSchemeDiscountInward();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToStaffList")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetostafflist() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToStaffList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToStaffSignature")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetostaffsignature() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToStaffSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipSchemeDiscountPharmacyByCategory")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershipschemediscountpharmacybycategory() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipSchemeDiscountPharmacyByCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToMembershipSchemeDiscountOpdByCategory")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomembershipschemediscountopdbycategory() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToMembershipSchemeDiscountOpdByCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToManageDepartment")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomanagedepartment() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToManageDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToManageDepartmentAll")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetomanagedepartmentall() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToManageDepartmentAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToStaffBulkDelete")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetostaffbulkdelete() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToStaffBulkDelete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/navigationController/navigateToAdminStaffSignature")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetoadminstaffsignature() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToAdminStaffSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.NavigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/navigationController/navigateToCreditCompany")
    public ResponseEntity<Void> apiNavigationcontrollerNavigatetocreditcompany() {
        NavigationController bean = navigationControllerProvider.getObject();
        bean.navigateToCreditCompany();
        return ResponseEntity.noContent().build();
    }
}
