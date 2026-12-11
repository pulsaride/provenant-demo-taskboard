package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.dto.BillListReportDTO;
import com.divudi.core.data.dto.OpdSaleSummaryDTO;
import com.divudi.core.data.dto.PharmacyAdjustmentBillItemDTO;
import com.divudi.core.data.dto.PharmacyCashierPreBillSearchDTO;
import com.divudi.core.data.dto.PharmacyItemPurchaseDTO;
import com.divudi.core.data.dto.PharmacyPreBillSearchDTO;
import com.divudi.core.data.dto.PharmacyTransferRequestIssueDTO;
import com.divudi.core.data.dto.PharmacyTransferRequestListDTO;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.math.BigDecimal;
import java.util.Date;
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
public class RhSearchControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SearchController> searchControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhSearchControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SearchController> searchControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.searchControllerProvider = searchControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToReportDoctorPaymentOpdByBill")
    public ResponseEntity<Void> apiSearchcontrollerNavigattoreportdoctorpaymentopdbybill() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToReportDoctorPaymentOpdByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/listPharmaceuticalBillItems")
    public ResponseEntity<Void> apiSearchcontrollerListpharmaceuticalbillitems() {
        SearchController bean = searchControllerProvider.getObject();
        bean.listPharmaceuticalBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/amountTotal")
    public ResponseEntity<Double> apiSearchcontrollerAmounttotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAmountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/bookingType")
    public ResponseEntity<String> apiSearchcontrollerBookingtype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBookingType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToIssueForRequestListToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoissueforrequestlisttofinalize() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToIssueForRequestListToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillPaymentList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobillpaymentlist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillPaymentList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billType")
    public ResponseEntity<BillType> apiSearchcontrollerBilltype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/grossTotal")
    public ResponseEntity<Double> apiSearchcontrollerGrosstotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrossTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billListReportDtos")
    public ResponseEntity<List<SearchControllerBillListReportDtosView>> apiSearchcontrollerBilllistreportdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getBillListReportDtos();
        boolean g933 = gates.g933();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerBillListReportDtosView(legacyItem, g933)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerBillListReportDtosView(String billClass, @JsonInclude(JsonInclude.Include.NON_NULL) Long billId, String billNumber, String billTypeAtomic, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, String createdAt, String createdUserName, BigDecimal discount, BigDecimal netTotal, String patientName, String paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean retired, BigDecimal total) {}

    private static SearchControllerBillListReportDtosView toSearchControllerBillListReportDtosView(BillListReportDTO source, boolean g933) {
        return source == null ? null : new SearchControllerBillListReportDtosView(source.getBillClass(), g933 ? (source.getBillId()) : null, source.getBillNumber(), source.getBillTypeAtomic(), null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatedUserName(), source.getDiscount(), source.getNetTotal(), source.getPatientName(), source.getPaymentMethod(), null, null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/withProfessionalFee")
    public ResponseEntity<Boolean> apiSearchcontrollerWithprofessionalfee() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToAddToStockBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoaddtostockbilllist(@RequestBody SearchControllerNavigateToAddToStockBillListRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.navigateToAddToStockBillList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerNavigateToAddToStockBillListRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createDueFeeTableInwardAll")
    public ResponseEntity<Void> apiSearchcontrollerCreateduefeetableinwardall(@RequestBody SearchControllerCreateDueFeeTableInwardAllRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createDueFeeTableInwardAll();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateDueFeeTableInwardAllRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/fillAllBills")
    public ResponseEntity<Void> apiSearchcontrollerFillallbills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.fillAllBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToAllCashierHandovers")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoallcashierhandovers() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToAllCashierHandovers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createStorePayment")
    public ResponseEntity<Void> apiSearchcontrollerCreatestorepayment(@RequestBody SearchControllerCreateStorePaymentRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStorePayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateStorePaymentRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/createOpdPreTable")
    public ResponseEntity<Void> apiSearchcontrollerCreateopdpretable() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createOpdPreTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToFinancialTransactionSummaryByUsers")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetofinancialtransactionsummarybyusers() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToFinancialTransactionSummaryByUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billSearchItemName")
    public ResponseEntity<String> apiSearchcontrollerBillsearchitemname() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillSearchItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigattocashiersummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListCashBookEntryInstitutionSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistcashbookentryinstitutionsummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListCashBookEntryInstitutionSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/netTotal")
    public ResponseEntity<Double> apiSearchcontrollerNettotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/discountTotal")
    public ResponseEntity<Double> apiSearchcontrollerDiscounttotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/toSearchBills")
    public ResponseEntity<Void> apiSearchcontrollerTosearchbills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.toSearchBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDueSearch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoduesearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDueSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/cashierPreBillSearchDtos")
    public ResponseEntity<List<SearchControllerCashierPreBillSearchDtosView>> apiSearchcontrollerCashierprebillsearchdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyCashierPreBillSearchDTO> legacyItems = bean.getCashierPreBillSearchDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerCashierPreBillSearchDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerCashierPreBillSearchDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatorName, String createdAt, String creatorName, String departmentName, String deptId, Double discount, Long id, Double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) String patientName, PaymentMethod paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) String paymentSchemeName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean referenceBillCancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String referenceBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String referenceBillCreatorName, @JsonInclude(JsonInclude.Include.NON_NULL) String referenceBillDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) Long referenceBillId, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean referenceBillRefunded, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, @JsonInclude(JsonInclude.Include.NON_NULL) String refundedBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String refundedBillCreatorName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean retired, @JsonInclude(JsonInclude.Include.NON_NULL) String retiredAt, @JsonInclude(JsonInclude.Include.NON_NULL) String toDepartmentName, @JsonInclude(JsonInclude.Include.NON_NULL) String toInstitutionName, @JsonInclude(JsonInclude.Include.NON_NULL) String toStaffName, Double total) {}

    private static SearchControllerCashierPreBillSearchDtosView toSearchControllerCashierPreBillSearchDtosView(PharmacyCashierPreBillSearchDTO source) {
        return source == null ? null : new SearchControllerCashierPreBillSearchDtosView(null, null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatorName(), source.getDepartmentName(), source.getDeptId(), source.getDiscount(), source.getId(), source.getNetTotal(), null, source.getPaymentMethod(), null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/searchPharmacyBillsByBillType")
    public ResponseEntity<Void> apiSearchcontrollerSearchpharmacybillsbybilltype(@RequestBody SearchControllerSearchPharmacyBillsByBillTypeRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = enumControllerBean.getPharmacyBillTypesForBillSearch();
            if (body.billType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setBillType(body.billType());
        bean.setFromDate(dateValueFromDate);
        bean.setMaxResult(body.maxResult());
        bean.setToDate(dateValueToDate);
        bean.searchPharmacyBillsByBillType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerSearchPharmacyBillsByBillTypeRequest(BillType billType, String fromDate, int maxResult, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/makeNull")
    public ResponseEntity<Void> apiSearchcontrollerMakenull() {
        SearchController bean = searchControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToCancelPurchaseOrder")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetocancelpurchaseorder() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToCancelPurchaseOrder();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/methodType")
    public ResponseEntity<String> apiSearchcontrollerMethodtype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMethodType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/searchOpdBatchBillsSettledOrNotSettled")
    public ResponseEntity<Void> apiSearchcontrollerSearchopdbatchbillssettledornotsettled() {
        SearchController bean = searchControllerProvider.getObject();
        bean.searchOpdBatchBillsSettledOrNotSettled();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/patients")
    public ResponseEntity<List<SearchControllerPatientsView>> apiSearchcontrollerPatients() {
        SearchController bean = searchControllerProvider.getObject();
        List<Patient> legacyItems = bean.getPatients();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerPatientsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerPatientsView(String age, SearchControllerPatientsPersonView person) {}

    private static SearchControllerPatientsView toSearchControllerPatientsView(Patient source) {
        return source == null ? null : new SearchControllerPatientsView(source.getAge(), source.getPerson() == null ? null : toSearchControllerPatientsPersonView(source.getPerson()));
    }

    public record SearchControllerPatientsPersonView(String address, String nameWithTitle, String phone, Sex sex) {}

    private static SearchControllerPatientsPersonView toSearchControllerPatientsPersonView(Person source) {
        return source == null ? null : new SearchControllerPatientsPersonView(source.getAddress(), source.getNameWithTitle(), source.getPhone(), source.getSex());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/departments")
    public ResponseEntity<List<Map<String, String>>> apiSearchcontrollerDepartments() {
        SearchController bean = searchControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/searchOpdBatchBillsSettledAtCashier")
    public ResponseEntity<Void> apiSearchcontrollerSearchopdbatchbillssettledatcashier() {
        SearchController bean = searchControllerProvider.getObject();
        bean.searchOpdBatchBillsSettledAtCashier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/slipTotal")
    public ResponseEntity<Double> apiSearchcontrollerSliptotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSlipTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/selectedOpdPackageBillSelector")
    public ResponseEntity<String> apiSearchcontrollerSelectedopdpackagebillselector() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedOpdPackageBillSelector());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/appointmentToDate")
    public ResponseEntity<Date> apiSearchcontrollerAppointmenttodate() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppointmentToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillItemList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobillitemlist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/createTableByBillType")
    public ResponseEntity<Void> apiSearchcontrollerCreatetablebybilltype(@RequestBody SearchControllerCreateTableByBillTypeRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setMaxResult(body.maxResult());
        bean.setToDate(dateValueToDate);
        bean.createTableByBillType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateTableByBillTypeRequest(String fromDate, int maxResult, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPurchaseOrderFinalize")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopurchaseorderfinalize() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPurchaseOrderFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/chequeTotal")
    public ResponseEntity<Double> apiSearchcontrollerChequetotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChequeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/totalPaying")
    public ResponseEntity<Double> apiSearchcontrollerTotalpaying() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaying());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/addToStock")
    public ResponseEntity<Void> apiSearchcontrollerAddtostock(@RequestBody SearchControllerAddToStockRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.addToStock();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerAddToStockRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToFinancialTransactionSummaryPaymentMethod")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetofinancialtransactionsummarypaymentmethod() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToFinancialTransactionSummaryPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/startBillId")
    public ResponseEntity<Long> apiSearchcontrollerStartbillid() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStartBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToStaffCreditBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetostaffcreditbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToStaffCreditBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToWhtReport")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetowhtreport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToWhtReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createOpdBillSearch")
    public ResponseEntity<Void> apiSearchcontrollerCreateopdbillsearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createOpdBillSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/mrnNo")
    public ResponseEntity<String> apiSearchcontrollerMrnno() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMrnNo());
    }

    // TODO(endpoint: served_getter_not_emitted: /api/searchController/pharmacyAdjustmentTypeSelectItems -> com.divudi.bean.common.SearchController.getPharmacyAdjustmentTypeSelectItems)
    @GetMapping("/api/searchController/pharmacyAdjustmentTypeSelectItems")
    public ResponseEntity<?> apiSearchcontrollerPharmacyadjustmenttypeselectitems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter not emitted for /api/searchController/pharmacyAdjustmentTypeSelectItems (served_getter_not_emitted)");
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billClassType")
    public ResponseEntity<BillClassType> apiSearchcontrollerBillclasstype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillClassType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/uniqueSmsText")
    public ResponseEntity<String> apiSearchcontrollerUniquesmstext() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUniqueSmsText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillFeeList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobillfeelist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/maxDate")
    public ResponseEntity<Date> apiSearchcontrollerMaxdate() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaxDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToShiftStartAndEnd")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoshiftstartandend() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToShiftStartAndEnd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/reportType")
    public ResponseEntity<String> apiSearchcontrollerReporttype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/processAllFinancialTransactionalBillListBySingleUserByIds")
    public ResponseEntity<Void> apiSearchcontrollerProcessallfinancialtransactionalbilllistbysingleuserbyids(@RequestBody SearchControllerProcessAllFinancialTransactionalBillListBySingleUserByIdsRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        bean.setEndBillId(body.endBillId());
        bean.setStartBillId(body.startBillId());
        bean.processAllFinancialTransactionalBillListBySingleUserByIds();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerProcessAllFinancialTransactionalBillListBySingleUserByIdsRequest(Long endBillId, Long startBillId) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOpdPaymentBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoopdpaymentbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOpdPaymentBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/searchType")
    public ResponseEntity<String> apiSearchcontrollerSearchtype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToReceiveListToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoreceivelisttofinalize() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToReceiveListToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToReportDoctorPaymentOpd")
    public ResponseEntity<Void> apiSearchcontrollerNavigattoreportdoctorpaymentopd() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToReportDoctorPaymentOpd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/visitType")
    public ResponseEntity<String> apiSearchcontrollerVisittype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToPharmacyAdjustmentBillItemSearch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopharmacyadjustmentbillitemsearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPharmacyAdjustmentBillItemSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToRequestListAndRefresh")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetorequestlistandrefresh() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToRequestListAndRefresh();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/doneTotal")
    public ResponseEntity<Double> apiSearchcontrollerDonetotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoneTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToGeneralCreditBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetogeneralcreditbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToGeneralCreditBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPatientAcceptPayment")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopatientacceptpayment() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPatientAcceptPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListBillsWithErrors")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistbillswitherrors() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListBillsWithErrors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOpdPaymentBillFeeList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoopdpaymentbillfeelist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOpdPaymentBillFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToGrnListToApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetogrnlisttoapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToGrnListToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToReturnBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoreturnbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToReturnBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToProfessionalFees")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoprofessionalfees() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToProfessionalFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToPettyCashCancelBillApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopettycashcancelbillapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPettyCashCancelBillApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billSearchItemCode")
    public ResponseEntity<String> apiSearchcontrollerBillsearchitemcode() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillSearchItemCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListCashBookEntrySiteSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistcashbookentrysitesummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListCashBookEntrySiteSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createDisposalIssueTableToApprove")
    public ResponseEntity<Void> apiSearchcontrollerCreatedisposalissuetabletoapprove(@RequestBody SearchControllerCreateDisposalIssueTableToApproveRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createDisposalIssueTableToApprove();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateDisposalIssueTableToApproveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createTableByKeywordForPharmacyDisposalIssue")
    public ResponseEntity<Void> apiSearchcontrollerCreatetablebykeywordforpharmacydisposalissue(@RequestBody SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createTableByKeywordForPharmacyDisposalIssue();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/maxResult")
    public ResponseEntity<Integer> apiSearchcontrollerMaxresult() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaxResult());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createPettyCashToApproveTable")
    public ResponseEntity<Void> apiSearchcontrollerCreatepettycashtoapprovetable(@RequestBody SearchControllerCreatePettyCashToApproveTableRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createPettyCashToApproveTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreatePettyCashToApproveTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToFinancialTransactionSummaryByUserPayment")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetofinancialtransactionsummarybyuserpayment() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToFinancialTransactionSummaryByUserPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToChannelIncomeReport")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetochannelincomereport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToChannelIncomeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToAllFinancialTransactionSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoallfinancialtransactionsummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToAllFinancialTransactionSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToInpatientDirectIssuesByBill")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoinpatientdirectissuesbybill() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToInpatientDirectIssuesByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToChannellingPaymentBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetochannellingpaymentbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToChannellingPaymentBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiSearchcontrollerPaymentmethod() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToLabAnalytics")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolabanalytics() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDueAgeCreditCompany")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetodueagecreditcompany() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDueAgeCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/cardTotal")
    public ResponseEntity<Double> apiSearchcontrollerCardtotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCardTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/fillUserPatientReportWeb")
    public ResponseEntity<Void> apiSearchcontrollerFilluserpatientreportweb() {
        SearchController bean = searchControllerProvider.getObject();
        bean.fillUserPatientReportWeb();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToMyProfessionalPayments")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetomyprofessionalpayments() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToMyProfessionalPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillTypeList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobilltypelist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillTypeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createDueFeeTableAll")
    public ResponseEntity<Void> apiSearchcontrollerCreateduefeetableall(@RequestBody SearchControllerCreateDueFeeTableAllRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createDueFeeTableAll();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateDueFeeTableAllRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToProfessionalPayments")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoprofessionalpayments() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToProfessionalPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createPettyApproveTable")
    public ResponseEntity<Void> apiSearchcontrollerCreatepettyapprovetable(@RequestBody SearchControllerCreatePettyApproveTableRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createPettyApproveTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreatePettyApproveTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createDisposalIssueTableToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerCreatedisposalissuetabletofinalize(@RequestBody SearchControllerCreateDisposalIssueTableToFinalizeRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createDisposalIssueTableToFinalize();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateDisposalIssueTableToFinalizeRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/makeListNull2")
    public ResponseEntity<Void> apiSearchcontrollerMakelistnull2() {
        SearchController bean = searchControllerProvider.getObject();
        bean.makeListNull2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToopdSearchProfessionalPaymentDue1")
    public ResponseEntity<Void> apiSearchcontrollerNavigattoopdsearchprofessionalpaymentdue1() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToopdSearchProfessionalPaymentDue1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/searchApprovedReportsWithCancelledOrReturnedBills")
    public ResponseEntity<Void> apiSearchcontrollerSearchapprovedreportswithcancelledorreturnedbills(@RequestBody SearchControllerSearchApprovedReportsWithCancelledOrReturnedBillsRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.searchApprovedReportsWithCancelledOrReturnedBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerSearchApprovedReportsWithCancelledOrReturnedBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/showLoggedDepartmentOnly")
    public ResponseEntity<Boolean> apiSearchcontrollerShowloggeddepartmentonly() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowLoggedDepartmentOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/endBillId")
    public ResponseEntity<Long> apiSearchcontrollerEndbillid() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEndBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/netTotalValue")
    public ResponseEntity<Double> apiSearchcontrollerNettotalvalue() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/settleBillByBarcode")
    public ResponseEntity<Void> apiSearchcontrollerSettlebillbybarcode(@RequestBody Long body) {
        SearchController bean = searchControllerProvider.getObject();
        bean.setBarcodeIdLong(body);
        bean.settleBillByBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListAllDrawers")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistalldrawers() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListAllDrawers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/settledBillType")
    public ResponseEntity<String> apiSearchcontrollerSettledbilltype() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSettledBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDueAgeDetail")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetodueagedetail() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDueAgeDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToCreditInvoiceDispatch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetocreditinvoicedispatch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToCreditInvoiceDispatch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/toDate")
    public ResponseEntity<Date> apiSearchcontrollerTodate() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createTableByKeywordForPharmacyDisposalIssue();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/resetAllFiltersExceptDateRange")
    public ResponseEntity<Void> apiSearchcontrollerResetallfiltersexceptdaterange() {
        SearchController bean = searchControllerProvider.getObject();
        bean.resetAllFiltersExceptDateRange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToReturnReceivedGoods")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoreturnreceivedgoods() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToReturnReceivedGoods();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToBillCountList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetobillcountlist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToBillCountList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToSendSms")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetosendsms() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToSendSms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/fromDate")
    public ResponseEntity<Date> apiSearchcontrollerFromdate() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createTableByKeywordForPharmacyDisposalIssue();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListCashBookEntryDepartmentSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistcashbookentrydepartmentsummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListCashBookEntryDepartmentSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToPharmacyBillSearch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopharmacybillsearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPharmacyBillSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/listBillItems")
    public ResponseEntity<Void> apiSearchcontrollerListbillitems() {
        SearchController bean = searchControllerProvider.getObject();
        bean.listBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToPettyCashBillApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopettycashbillapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPettyCashBillApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createChannelDueBillFeeByAgent")
    public ResponseEntity<Void> apiSearchcontrollerCreatechannelduebillfeebyagent(@RequestBody SearchControllerCreateChannelDueBillFeeByAgentRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createChannelDueBillFeeByAgent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateChannelDueBillFeeByAgentRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToFinancialTransactionSummaryByDepartment")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetofinancialtransactionsummarybydepartment() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToFinancialTransactionSummaryByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/listnerBillTypeChange")
    public ResponseEntity<Void> apiSearchcontrollerListnerbilltypechange() {
        SearchController bean = searchControllerProvider.getObject();
        bean.listnerBillTypeChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPackageReport")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopackagereport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPackageReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/toListAllBills")
    public ResponseEntity<Void> apiSearchcontrollerTolistallbills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.toListAllBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/total")
    public ResponseEntity<Double> apiSearchcontrollerTotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPatientReportSearch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopatientreportsearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPatientReportSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToFailedSmsList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetofailedsmslist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToFailedSmsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/clearBillList")
    public ResponseEntity<Void> apiSearchcontrollerClearbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.clearBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/paymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiSearchcontrollerPaymentmethods() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/fillPatientLabreportTable")
    public ResponseEntity<Void> apiSearchcontrollerFillpatientlabreporttable(@RequestBody SearchControllerFillPatientLabreportTableRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillPatientLabreportTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerFillPatientLabreportTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToApproveRequests")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoapproverequests() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToApproveRequests();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/listPatientInvestigations")
    public ResponseEntity<Void> apiSearchcontrollerListpatientinvestigations() {
        SearchController bean = searchControllerProvider.getObject();
        bean.listPatientInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/toListAllPayments")
    public ResponseEntity<Void> apiSearchcontrollerTolistallpayments() {
        SearchController bean = searchControllerProvider.getObject();
        bean.toListAllPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPharmaceuticalBillItemList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopharmaceuticalbillitemlist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPharmaceuticalBillItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToUserFinancialTransactionSummaryByBill")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetouserfinancialtransactionsummarybybill() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToUserFinancialTransactionSummaryByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToReceiveListToApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoreceivelisttoapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToReceiveListToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPaymentSettlement")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopaymentsettlement() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPaymentSettlement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListOtherInstitutionBills")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistotherinstitutionbills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListOtherInstitutionBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createCreditBillsWithPharmacyBill")
    public ResponseEntity<Void> apiSearchcontrollerCreatecreditbillswithpharmacybill(@RequestBody SearchControllerCreateCreditBillsWithPharmacyBillRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createCreditBillsWithPharmacyBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateCreditBillsWithPharmacyBillRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/transferRequestDtos")
    public ResponseEntity<List<SearchControllerTransferRequestDtosView>> apiSearchcontrollerTransferrequestdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyTransferRequestListDTO> legacyItems = bean.getTransferRequestDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerTransferRequestDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerTransferRequestDtosView(Long billId, Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancellerName, String createdAt, String creatorName, String deptId, String fromDepartmentName, Boolean fullyIssued, List<SearchControllerTransferRequestDtosIssuedBillsView> issuedBills) {}

    private static SearchControllerTransferRequestDtosView toSearchControllerTransferRequestDtosView(PharmacyTransferRequestListDTO source) {
        return source == null ? null : new SearchControllerTransferRequestDtosView(source.getBillId(), source.getCancelled(), null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatorName(), source.getDeptId(), source.getFromDepartmentName(), source.getFullyIssued(), source.getIssuedBills() == null ? null : source.getIssuedBills().stream().map(item -> toSearchControllerTransferRequestDtosIssuedBillsView(item)).toList());
    }

    public record SearchControllerTransferRequestDtosIssuedBillsView(Long billId, Boolean cancelled, String deptId) {}

    private static SearchControllerTransferRequestDtosIssuedBillsView toSearchControllerTransferRequestDtosIssuedBillsView(PharmacyTransferRequestIssueDTO source) {
        return source == null ? null : new SearchControllerTransferRequestDtosIssuedBillsView(source.getBillId(), source.getCancelled(), source.getDeptId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPharmacyBillSearchByItem")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopharmacybillsearchbyitem() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPharmacyBillSearchByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createPharmacyPrescriptionBillTable")
    public ResponseEntity<Void> apiSearchcontrollerCreatepharmacyprescriptionbilltable(@RequestBody SearchControllerCreatePharmacyPrescriptionBillTableRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createPharmacyPrescriptionBillTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreatePharmacyPrescriptionBillTableRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOptimizedItemizedSaleSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetooptimizeditemizedsalesummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOptimizedItemizedSaleSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createIssueForRequestTableToApprove")
    public ResponseEntity<Void> apiSearchcontrollerCreateissueforrequesttabletoapprove(@RequestBody SearchControllerCreateIssueForRequestTableToApproveRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createIssueForRequestTableToApprove();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateIssueForRequestTableToApproveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOpdSummaryByItem")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoopdsummarybyitem() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOpdSummaryByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToLabReportSearch")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolabreportsearch() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToLabReportSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/allCashierCollectionExcludedLabels")
    public ResponseEntity<String> apiSearchcontrollerAllcashiercollectionexcludedlabels() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllCashierCollectionExcludedLabels());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/currentBillId")
    public ResponseEntity<Long> apiSearchcontrollerCurrentbillid() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListSingleUserBills")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistsingleuserbills(@RequestBody SearchControllerNavigateToListSingleUserBillsRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        bean.setEndBillId(body.endBillId());
        bean.setStartBillId(body.startBillId());
        bean.navigateToListSingleUserBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerNavigateToListSingleUserBillsRequest(Long endBillId, Long startBillId) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/appointmentFromDate")
    public ResponseEntity<Date> apiSearchcontrollerAppointmentfromdate() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppointmentFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToTransferRequestFinalize")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetotransferrequestfinalize() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToTransferRequestFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDueSearchCreditCompany")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoduesearchcreditcompany() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDueSearchCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToAnalytics")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoanalytics() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/dateBasis")
    public ResponseEntity<String> apiSearchcontrollerDatebasis() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToItemizedSaleSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoitemizedsalesummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToItemizedSaleSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/cancelIssueToUnitBills")
    public ResponseEntity<Void> apiSearchcontrollerCancelissuetounitbills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.cancelIssueToUnitBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/disposalIssueBillDtos")
    public ResponseEntity<List<SearchControllerDisposalIssueBillDtosView>> apiSearchcontrollerDisposalissuebilldtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyItemPurchaseDTO> legacyItems = bean.getDisposalIssueBillDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerDisposalIssueBillDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerDisposalIssueBillDtosView(String billCreatedAt, String billDepartmentName, String billDeptId, String billFromInstitutionName, Long billId, Double billNetTotal, Boolean cancelled, Boolean refunded) {}

    private static SearchControllerDisposalIssueBillDtosView toSearchControllerDisposalIssueBillDtosView(PharmacyItemPurchaseDTO source) {
        return source == null ? null : new SearchControllerDisposalIssueBillDtosView(source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getBillDepartmentName(), source.getBillDeptId(), source.getBillFromInstitutionName(), source.getBillId(), source.getBillNetTotal(), source.getCancelled(), source.getRefunded());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/fillUserPatientReportMobile")
    public ResponseEntity<Void> apiSearchcontrollerFilluserpatientreportmobile() {
        SearchController bean = searchControllerProvider.getObject();
        bean.fillUserPatientReportMobile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/inwardBillSearchMaxResults")
    public ResponseEntity<Integer> apiSearchcontrollerInwardbillsearchmaxresults() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInwardBillSearchMaxResults());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToMyDepartmentAllCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetomydepartmentallcashiersummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToMyDepartmentAllCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/generateMyCashierDetailed")
    public ResponseEntity<Void> apiSearchcontrollerGeneratemycashierdetailed(@RequestBody SearchControllerGenerateMyCashierDetailedRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.generateMyCashierDetailed();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerGenerateMyCashierDetailedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToCashierDetails")
    public ResponseEntity<Void> apiSearchcontrollerNavigattocashierdetails() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToCashierDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/generateAllCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerGenerateallcashiersummary(@RequestBody SearchControllerGenerateAllCashierSummaryRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.generateAllCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerGenerateAllCashierSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createReceiveTableToApprove")
    public ResponseEntity<Void> apiSearchcontrollerCreatereceivetabletoapprove(@RequestBody SearchControllerCreateReceiveTableToApproveRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createReceiveTableToApprove();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateReceiveTableToApproveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/discount")
    public ResponseEntity<Double> apiSearchcontrollerDiscount() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToIncomeBreakdownByCategoryOpd")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoincomebreakdownbycategoryopd() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToIncomeBreakdownByCategoryOpd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/totalOfOtherPayments")
    public ResponseEntity<Double> apiSearchcontrollerTotalofotherpayments() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOfOtherPayments());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/searchOpdBatchBillsToSettleAtCashier")
    public ResponseEntity<Void> apiSearchcontrollerSearchopdbatchbillstosettleatcashier() {
        SearchController bean = searchControllerProvider.getObject();
        bean.searchOpdBatchBillsToSettleAtCashier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToTransferRequestApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetotransferrequestapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToTransferRequestApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/billTypeAtomic")
    public ResponseEntity<BillTypeAtomic> apiSearchcontrollerBilltypeatomic() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypeAtomic());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/totalBillCount")
    public ResponseEntity<Double> apiSearchcontrollerTotalbillcount() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBillCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/generateMyCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerGeneratemycashiersummary(@RequestBody SearchControllerGenerateMyCashierSummaryRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.generateMyCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerGenerateMyCashierSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/pharmacyAdjustmentBillItemDtos")
    public ResponseEntity<List<SearchControllerPharmacyAdjustmentBillItemDtosView>> apiSearchcontrollerPharmacyadjustmentbillitemdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyAdjustmentBillItemDTO> legacyItems = bean.getPharmacyAdjustmentBillItemDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerPharmacyAdjustmentBillItemDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerPharmacyAdjustmentBillItemDtosView(String billCreatedAt, String billDeptId, Long billId, BillTypeAtomic billTypeAtomic, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledAt, String itemCode, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean referenceBillCancelled, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean referenceBillRefunded, @JsonInclude(JsonInclude.Include.NON_NULL) String refundedAt) {}

    private static SearchControllerPharmacyAdjustmentBillItemDtosView toSearchControllerPharmacyAdjustmentBillItemDtosView(PharmacyAdjustmentBillItemDTO source) {
        return source == null ? null : new SearchControllerPharmacyAdjustmentBillItemDtosView(source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getBillDeptId(), source.getBillId(), source.getBillTypeAtomic(), null, source.getItemCode(), source.getItemName(), null, null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/preBillSearchDtos")
    public ResponseEntity<List<SearchControllerPreBillSearchDtosView>> apiSearchcontrollerPrebillsearchdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyPreBillSearchDTO> legacyItems = bean.getPreBillSearchDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerPreBillSearchDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerPreBillSearchDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) BillTypeAtomic billTypeAtomic, Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatorName, String createdAt, String creatorName, String deptId, Long id, Double netTotal, String patientName, PaymentMethod paymentMethod, Long referenceBillId) {}

    private static SearchControllerPreBillSearchDtosView toSearchControllerPreBillSearchDtosView(PharmacyPreBillSearchDTO source) {
        return source == null ? null : new SearchControllerPreBillSearchDtosView(null, source.getCancelled(), null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatorName(), source.getDeptId(), source.getId(), source.getNetTotal(), source.getPatientName(), source.getPaymentMethod(), source.getReferenceBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToProfessionalPaymentBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoprofessionalpaymentbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToProfessionalPaymentBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/processAllFinancialTransactionalSummarybySingleUserByIds")
    public ResponseEntity<Void> apiSearchcontrollerProcessallfinancialtransactionalsummarybysingleuserbyids(@RequestBody SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        bean.setEndBillId(body.endBillId());
        bean.setStartBillId(body.startBillId());
        bean.processAllFinancialTransactionalSummarybySingleUserByIds();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest(Long endBillId, Long startBillId) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToDepartmentRevenueReport")
    public ResponseEntity<Void> apiSearchcontrollerNavigattodepartmentrevenuereport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToDepartmentRevenueReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToProfessionalFeePayments")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoprofessionalfeepayments() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToProfessionalFeePayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOpdBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoopdbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOpdBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToAllCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigattoallcashiersummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToAllCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToCancellationBillList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetocancellationbilllist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToCancellationBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToShiftEndCash")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoshiftendcash() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToShiftEndCash();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createStorePaharmacyPayment")
    public ResponseEntity<Void> apiSearchcontrollerCreatestorepaharmacypayment(@RequestBody SearchControllerCreateStorePaharmacyPaymentRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStorePaharmacyPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateStorePaharmacyPaymentRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPatientInvestigationList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopatientinvestigationlist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPatientInvestigationList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/cashTotal")
    public ResponseEntity<Double> apiSearchcontrollerCashtotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/selectAllPharmacyAdjustmentTypes")
    public ResponseEntity<Void> apiSearchcontrollerSelectallpharmacyadjustmenttypes() {
        SearchController bean = searchControllerProvider.getObject();
        bean.selectAllPharmacyAdjustmentTypes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createWholePreBillsNotPaid")
    public ResponseEntity<Void> apiSearchcontrollerCreatewholeprebillsnotpaid() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createWholePreBillsNotPaid();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/dueTotal")
    public ResponseEntity<Double> apiSearchcontrollerDuetotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToChannellingPaymentBillFeeList")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetochannellingpaymentbillfeelist() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToChannellingPaymentBillFeeList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/clearPharmacyAdjustmentTypes")
    public ResponseEntity<Void> apiSearchcontrollerClearpharmacyadjustmenttypes() {
        SearchController bean = searchControllerProvider.getObject();
        bean.clearPharmacyAdjustmentTypes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListPurchaseOrdersToReceiveDto")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistpurchaseorderstoreceivedto() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListPurchaseOrdersToReceiveDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createIssueForRequestTableToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerCreateissueforrequesttabletofinalize(@RequestBody SearchControllerCreateIssueForRequestTableToFinalizeRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createIssueForRequestTableToFinalize();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateIssueForRequestTableToFinalizeRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToAllFinancialTransactionSummaryCashier")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoallfinancialtransactionsummarycashier() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToAllFinancialTransactionSummaryCashier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/opdSaleSummaryDtos")
    public ResponseEntity<List<SearchControllerOpdSaleSummaryDtosView>> apiSearchcontrollerOpdsalesummarydtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<OpdSaleSummaryDTO> legacyItems = bean.getOpdSaleSummaryDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerOpdSaleSummaryDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerOpdSaleSummaryDtosView(String bhtNo, Long billItemId, String billedDate, @JsonInclude(JsonInclude.Include.NON_NULL) Long categoryId, String categoryName, Double discountAmount, Double grossAmount, Double hospitalFee, Long itemCount, Long itemId, String itemName, Double netTotal, String patientName, Double professionalFee, Double serviceCharge, String staffName) {}

    private static SearchControllerOpdSaleSummaryDtosView toSearchControllerOpdSaleSummaryDtosView(OpdSaleSummaryDTO source) {
        return source == null ? null : new SearchControllerOpdSaleSummaryDtosView(source.getBhtNo(), source.getBillItemId(), source.getBilledDate() == null ? "" : String.valueOf(source.getBilledDate()), null, source.getCategoryName(), source.getDiscountAmount(), source.getGrossAmount(), source.getHospitalFee(), source.getItemCount(), source.getItemId(), source.getItemName(), source.getNetTotal(), source.getPatientName(), source.getProfessionalFee(), source.getServiceCharge(), source.getStaffName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/opdPackageBillSelector")
    public ResponseEntity<List<String>> apiSearchcontrollerOpdpackagebillselector() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOpdPackageBillSelector());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToItemizedSaleReportOpd")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoitemizedsalereportopd() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToItemizedSaleReportOpd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDailyReturn")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetodailyreturn() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDailyReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/smsText")
    public ResponseEntity<String> apiSearchcontrollerSmstext() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/searchController/filterChannelBillsByBilledDate")
    public ResponseEntity<Boolean> apiSearchcontrollerFilterchannelbillsbybilleddate() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFilterChannelBillsByBilledDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createPharmacyPayment")
    public ResponseEntity<Void> apiSearchcontrollerCreatepharmacypayment(@RequestBody SearchControllerCreatePharmacyPaymentRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createPharmacyPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreatePharmacyPaymentRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/disposalIssueBillItemDtos")
    public ResponseEntity<List<SearchControllerDisposalIssueBillItemDtosView>> apiSearchcontrollerDisposalissuebillitemdtos() {
        SearchController bean = searchControllerProvider.getObject();
        List<PharmacyItemPurchaseDTO> legacyItems = bean.getDisposalIssueBillItemDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSearchControllerDisposalIssueBillItemDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SearchControllerDisposalIssueBillItemDtosView(String billCreatedAt, String billDeptId, String billFromInstitutionName, Long billId, String itemCode, String itemName, Double itemValue, Double qty) {}

    private static SearchControllerDisposalIssueBillItemDtosView toSearchControllerDisposalIssueBillItemDtosView(PharmacyItemPurchaseDTO source) {
        return source == null ? null : new SearchControllerDisposalIssueBillItemDtosView(source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getBillDeptId(), source.getBillFromInstitutionName(), source.getBillId(), source.getItemCode(), source.getItemName(), source.getItemValue(), source.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToStaffWelfareBills")
    public ResponseEntity<Void> apiSearchcontrollerNavigattostaffwelfarebills() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToStaffWelfareBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/allCashierCollectionIncludedLabels")
    public ResponseEntity<String> apiSearchcontrollerAllcashiercollectionincludedlabels() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllCashierCollectionIncludedLabels());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToIssueForRequestListToApprove")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoissueforrequestlisttoapprove() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToIssueForRequestListToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/selectedPharmacyAdjustmentTypes")
    public ResponseEntity<List<BillTypeAtomic>> apiSearchcontrollerSelectedpharmacyadjustmenttypes() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedPharmacyAdjustmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/barcodeIdLong")
    public ResponseEntity<Long> apiSearchcontrollerBarcodeidlong() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBarcodeIdLong());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/createTableByBillTypeAllDepartment")
    public ResponseEntity<Void> apiSearchcontrollerCreatetablebybilltypealldepartment(@RequestBody SearchControllerCreateTableByBillTypeAllDepartmentRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setMaxResult(body.maxResult());
        bean.setToDate(dateValueToDate);
        bean.createTableByBillTypeAllDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateTableByBillTypeAllDepartmentRequest(String fromDate, int maxResult, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createReceiveTableToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerCreatereceivetabletofinalize(@RequestBody SearchControllerCreateReceiveTableToFinalizeRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createReceiveTableToFinalize();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreateReceiveTableToFinalizeRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigatToTotalCashierSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigattototalcashiersummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigatToTotalCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/createPreBillsNotPaid")
    public ResponseEntity<Void> apiSearchcontrollerCreateprebillsnotpaid(@RequestBody SearchControllerCreatePreBillsNotPaidRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createPreBillsNotPaid();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerCreatePreBillsNotPaidRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToListCashBookEntry")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetolistcashbookentry() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToListCashBookEntry();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToOpdSaleReport")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetoopdsalereport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToOpdSaleReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToGrnListToFinalize")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetogrnlisttofinalize() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToGrnListToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/staffTotal")
    public ResponseEntity<Double> apiSearchcontrollerStafftotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToPatientLabReports")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopatientlabreports() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPatientLabReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/makeListNull")
    public ResponseEntity<Void> apiSearchcontrollerMakelistnull() {
        SearchController bean = searchControllerProvider.getObject();
        bean.makeListNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/searchController/navigateToPharmacyReturnWithoutReceipt")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetopharmacyreturnwithoutreceipt() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToPharmacyReturnWithoutReceipt();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/hosTotal")
    public ResponseEntity<Double> apiSearchcontrollerHostotal() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHosTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/reportSettledPharmacyBills")
    public ResponseEntity<Void> apiSearchcontrollerReportsettledpharmacybills(@RequestBody SearchControllerReportSettledPharmacyBillsRequest body) {
        SearchController bean = searchControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.reportSettledPharmacyBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SearchControllerReportSettledPharmacyBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToDueAge")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetodueage() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToDueAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/navigateToCombinedItemizedServiceSummary")
    public ResponseEntity<Void> apiSearchcontrollerNavigatetocombineditemizedservicesummary() {
        SearchController bean = searchControllerProvider.getObject();
        bean.navigateToCombinedItemizedServiceSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/searchController/filterChannelBillsByAppointmentDate")
    public ResponseEntity<Boolean> apiSearchcontrollerFilterchannelbillsbyappointmentdate() {
        SearchController bean = searchControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFilterChannelBillsByAppointmentDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/listBillFees")
    public ResponseEntity<Void> apiSearchcontrollerListbillfees() {
        SearchController bean = searchControllerProvider.getObject();
        bean.listBillFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/searchController/createIssuePharmacyReport")
    public ResponseEntity<Void> apiSearchcontrollerCreateissuepharmacyreport() {
        SearchController bean = searchControllerProvider.getObject();
        bean.createIssuePharmacyReport();
        return ResponseEntity.noContent().build();
    }
}
