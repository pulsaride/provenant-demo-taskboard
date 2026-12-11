package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.ServiceSummery;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.StaffWelfarePaymentBreakdownDTO;
import com.divudi.adapters.out.legacy.core.data.dto.StaffWelfarePaymentBreakdownSummaryDTO;
import com.divudi.core.data.dto.StaffWelfarePaymentDTO;
import com.divudi.adapters.out.legacy.core.data.dto.StaffWelfareSummaryDTO;
import com.divudi.adapters.out.legacy.core.data.table.String1Value5;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhServiceSummeryEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<ItemController> itemControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<ServiceSummery> serviceSummeryProvider;

    public RhServiceSummeryEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<ItemController> itemControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<ServiceSummery> serviceSummeryProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.itemControllerProvider = itemControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.serviceSummeryProvider = serviceSummeryProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/proFeeTotalR")
    public ResponseEntity<Double> apiServicesummeryProfeetotalr() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getProFeeTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/reagentFeeTotalGT")
    public ResponseEntity<Double> apiServicesummeryReagentfeetotalgt() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getReagentFeeTotalGT());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/fromDate")
    public ResponseEntity<Date> apiServicesummeryFromdate() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/reagentFeeTotalR")
    public ResponseEntity<Double> apiServicesummeryReagentfeetotalr() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getReagentFeeTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/proFeeTotalGT")
    public ResponseEntity<Double> apiServicesummeryProfeetotalgt() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getProFeeTotalGT());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/reagentFeeTotalC")
    public ResponseEntity<Double> apiServicesummeryReagentfeetotalc() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getReagentFeeTotalC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeTotalC")
    public ResponseEntity<Double> apiServicesummeryHosfeetotalc() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeTotalC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeTotal")
    public ResponseEntity<Double> apiServicesummeryHosfeetotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/staffWelfarePayments")
    public ResponseEntity<List<ServiceSummeryStaffWelfarePaymentsView>> apiServicesummeryStaffwelfarepayments() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<StaffWelfarePaymentDTO> legacyItems = bean.getStaffWelfarePayments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryStaffWelfarePaymentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryStaffWelfarePaymentsView(String billDeptId, String createdAt, double discountValue, double grossAmount, Double paidValue, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean pharmacyBill, String staffEpfNo, String staffNameWithTitle) {}

    private static ServiceSummeryStaffWelfarePaymentsView toServiceSummeryStaffWelfarePaymentsView(StaffWelfarePaymentDTO source) {
        return source == null ? null : new ServiceSummeryStaffWelfarePaymentsView(source.getBillDeptId(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDiscountValue(), source.getGrossAmount(), source.getPaidValue(), null, source.getStaffEpfNo(), source.getStaffNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/onlyInwardBills")
    public ResponseEntity<Boolean> apiServicesummeryOnlyinwardbills() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyInwardBills());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/outSideFeeTotoalR")
    public ResponseEntity<Double> apiServicesummeryOutsidefeetotoalr() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOutSideFeeTotoalR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/paymentMethod")
    public ResponseEntity<PaymentMethod> apiServicesummeryPaymentmethod() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/outSideFeeTotoal")
    public ResponseEntity<Double> apiServicesummeryOutsidefeetotoal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOutSideFeeTotoal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceSummery/createServiceSummeryLabNew")
    public ResponseEntity<Void> apiServicesummeryCreateservicesummerylabnew(@RequestBody ServiceSummeryCreateServiceSummeryLabNewRequest body) {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        var convertedService = ItemEntityConverter.asObject(body.service(), itemControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setPaymentMethod(body.paymentMethod());
        bean.setService(convertedService);
        bean.setToDate(dateValueToDate);
        bean.createServiceSummeryLabNew();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceSummeryCreateServiceSummeryLabNewRequest(String department, String fromDate, PaymentMethod paymentMethod, String service, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/toDate")
    public ResponseEntity<Date> apiServicesummeryTodate() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/string1Value5")
    public ResponseEntity<List<ServiceSummeryString1Value5View>> apiServicesummeryString1value5() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<String1Value5> legacyItems = bean.getString1Value5();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryString1Value5View(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryString1Value5View(String string, double value1, double value2, double value3, double value4) {}

    private static ServiceSummeryString1Value5View toServiceSummeryString1Value5View(String1Value5 source) {
        return source == null ? null : new ServiceSummeryString1Value5View(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/staffWelfarePaymentBreakdown")
    public ResponseEntity<List<ServiceSummeryStaffWelfarePaymentBreakdownView>> apiServicesummeryStaffwelfarepaymentbreakdown() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<StaffWelfarePaymentBreakdownDTO> legacyItems = bean.getStaffWelfarePaymentBreakdown();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryStaffWelfarePaymentBreakdownView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryStaffWelfarePaymentBreakdownView(String billDeptId, Double paidValue, String paymentMethodLabel, String staffEpfNo, String staffNameWithTitle) {}

    private static ServiceSummeryStaffWelfarePaymentBreakdownView toServiceSummeryStaffWelfarePaymentBreakdownView(StaffWelfarePaymentBreakdownDTO source) {
        return source == null ? null : new ServiceSummeryStaffWelfarePaymentBreakdownView(source.getBillDeptId(), source.getPaidValue(), source.getPaymentMethodLabel(), source.getStaffEpfNo(), source.getStaffNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/vatFeeTotal")
    public ResponseEntity<Double> apiServicesummeryVatfeetotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getVatFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/proFeeTotalC")
    public ResponseEntity<Double> apiServicesummeryProfeetotalc() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getProFeeTotalC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/reagentFeeTotal")
    public ResponseEntity<Double> apiServicesummeryReagentfeetotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getReagentFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/outSideFeeTotoalGT")
    public ResponseEntity<Double> apiServicesummeryOutsidefeetotoalgt() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOutSideFeeTotoalGT());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/netTotalBill")
    public ResponseEntity<Double> apiServicesummeryNettotalbill() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalBill());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/credit")
    public ResponseEntity<Boolean> apiServicesummeryCredit() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.isCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/staffWelfareSummary")
    public ResponseEntity<List<ServiceSummeryStaffWelfareSummaryView>> apiServicesummeryStaffwelfaresummary() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<StaffWelfareSummaryDTO> legacyItems = bean.getStaffWelfareSummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryStaffWelfareSummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryStaffWelfareSummaryView(String staffEpfNo, String staffNameWithTitle, Double totalDiscount, Double totalGrossAmount, Double totalPaidValue) {}

    private static ServiceSummeryStaffWelfareSummaryView toServiceSummeryStaffWelfareSummaryView(StaffWelfareSummaryDTO source) {
        return source == null ? null : new ServiceSummeryStaffWelfareSummaryView(source.getStaffEpfNo(), source.getStaffNameWithTitle(), source.getTotalDiscount(), source.getTotalGrossAmount(), source.getTotalPaidValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/staffs")
    public ResponseEntity<List<ServiceSummeryStaffsView>> apiServicesummeryStaffs() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<Staff> legacyItems = bean.getStaffs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryStaffsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryStaffsView(double annualWelfareQualified, double annualWelfareUtilized, String epfNo, ServiceSummeryStaffsPersonView person) {}

    private static ServiceSummeryStaffsView toServiceSummeryStaffsView(Staff source) {
        return source == null ? null : new ServiceSummeryStaffsView(source.getAnnualWelfareQualified(), source.getAnnualWelfareUtilized(), source.getEpfNo(), source.getPerson() == null ? null : toServiceSummeryStaffsPersonView(source.getPerson()));
    }

    public record ServiceSummeryStaffsPersonView(String nameWithTitle) {}

    private static ServiceSummeryStaffsPersonView toServiceSummeryStaffsPersonView(Person source) {
        return source == null ? null : new ServiceSummeryStaffsPersonView(source.getNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/totalBill")
    public ResponseEntity<Double> apiServicesummeryTotalbill() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBill());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeDisTotal")
    public ResponseEntity<Double> apiServicesummeryHosfeedistotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeDisTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/discountBill")
    public ResponseEntity<Double> apiServicesummeryDiscountbill() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountBill());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeTotalGT")
    public ResponseEntity<Double> apiServicesummeryHosfeetotalgt() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeTotalGT());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeMarginTotal")
    public ResponseEntity<Double> apiServicesummeryHosfeemargintotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeMarginTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/outSideFeeTotoalC")
    public ResponseEntity<Double> apiServicesummeryOutsidefeetotoalc() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOutSideFeeTotoalC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/proFeeTotal")
    public ResponseEntity<Double> apiServicesummeryProfeetotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getProFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeTotalR")
    public ResponseEntity<Double> apiServicesummeryHosfeetotalr() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/value")
    public ResponseEntity<Double> apiServicesummeryValue() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/billItems")
    public ResponseEntity<List<ServiceSummeryBillItemsView>> apiServicesummeryBillitems() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<BillItem> legacyItems = bean.getBillItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryBillItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryBillItemsView(String createdAt, String deptId, ServiceSummeryBillItemsItemView item, double netValue) {}

    private static ServiceSummeryBillItemsView toServiceSummeryBillItemsView(BillItem source) {
        return source == null ? null : new ServiceSummeryBillItemsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getItem() == null ? null : toServiceSummeryBillItemsItemView(source.getItem()), source.getNetValue());
    }

    public record ServiceSummeryBillItemsItemView(String name) {}

    private static ServiceSummeryBillItemsItemView toServiceSummeryBillItemsItemView(Item source) {
        return source == null ? null : new ServiceSummeryBillItemsItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/hosFeeGrossValueTotal")
    public ResponseEntity<Double> apiServicesummeryHosfeegrossvaluetotal() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getHosFeeGrossValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ServiceSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSummery/staffWelfarePaymentBreakdownSummary")
    public ResponseEntity<List<ServiceSummeryStaffWelfarePaymentBreakdownSummaryView>> apiServicesummeryStaffwelfarepaymentbreakdownsummary() {
        ServiceSummery bean = serviceSummeryProvider.getObject();
        List<StaffWelfarePaymentBreakdownSummaryDTO> legacyItems = bean.getStaffWelfarePaymentBreakdownSummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toServiceSummeryStaffWelfarePaymentBreakdownSummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ServiceSummeryStaffWelfarePaymentBreakdownSummaryView(String staffEpfNo, String staffNameWithTitle, Double totalPaidValue) {}

    private static ServiceSummeryStaffWelfarePaymentBreakdownSummaryView toServiceSummeryStaffWelfarePaymentBreakdownSummaryView(StaffWelfarePaymentBreakdownSummaryDTO source) {
        return source == null ? null : new ServiceSummeryStaffWelfarePaymentBreakdownSummaryView(source.getStaffEpfNo(), source.getStaffNameWithTitle(), source.getTotalPaidValue());
    }
}
