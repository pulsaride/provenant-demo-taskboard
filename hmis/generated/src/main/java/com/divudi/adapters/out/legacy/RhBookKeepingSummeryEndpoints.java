package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.BookKeepingSummery;
import com.divudi.adapters.out.legacy.bean.report.BookKeepingSummery.BookKeepingSummeryRow;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.CategoryDayEndReportDto;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBookKeepingSummeryEndpoints {

    private final ObjectProvider<BookKeepingSummery> bookKeepingSummeryProvider;

    public RhBookKeepingSummeryEndpoints(ObjectProvider<BookKeepingSummery> bookKeepingSummeryProvider) {
        this.bookKeepingSummeryProvider = bookKeepingSummeryProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdCreditDtoList")
    public ResponseEntity<List<BookKeepingSummeryOpdCreditDtoListView>> apiBookkeepingsummeryOpdcreditdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getOpdCreditDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryOpdCreditDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryOpdCreditDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryOpdCreditDtoListView toBookKeepingSummeryOpdCreditDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryOpdCreditDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/opdRegentTotalByPayMethod")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdregenttotalbypaymethod() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdRegentTotalByPayMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/grantTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryGranttotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/withOutPro")
    public ResponseEntity<Boolean> apiBookkeepingsummeryWithoutpro() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.isWithOutPro());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdHospitalTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdhospitaltotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/collectingCentrePaymentTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryCollectingcentrepaymenttotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCollectingCentrePaymentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/fromDate")
    public ResponseEntity<Date> apiBookkeepingsummeryFromdate() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/bookKeepingSummeryRowsCredit")
    public ResponseEntity<List<BookKeepingSummeryBookKeepingSummeryRowsCreditView>> apiBookkeepingsummeryBookkeepingsummeryrowscredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<BookKeepingSummeryRow> legacyItems = bean.getBookKeepingSummeryRowsCredit();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryBookKeepingSummeryRowsCreditView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryBookKeepingSummeryRowsCreditView(@JsonInclude(JsonInclude.Include.NON_NULL) Long catCount, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean catRow, @JsonInclude(JsonInclude.Include.NON_NULL) String categoryName, @JsonInclude(JsonInclude.Include.NON_NULL) Double hosFee, @JsonInclude(JsonInclude.Include.NON_NULL) String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double proFee, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean totalRow) {}

    private static BookKeepingSummeryBookKeepingSummeryRowsCreditView toBookKeepingSummeryBookKeepingSummeryRowsCreditView(BookKeepingSummeryRow source) {
        return source == null ? null : new BookKeepingSummeryBookKeepingSummeryRowsCreditView(null, null, null, null, null, null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/outSideFeeTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryOutsidefeetotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOutSideFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/vatTableOpdCash")
    public ResponseEntity<List<BookKeepingSummeryVatTableOpdCashView>> apiBookkeepingsummeryVattableopdcash() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<String1Value2> legacyItems = bean.getVatTableOpdCash();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryVatTableOpdCashView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryVatTableOpdCashView(String string, double value1) {}

    private static BookKeepingSummeryVatTableOpdCashView toBookKeepingSummeryVatTableOpdCashView(String1Value2 source) {
        return source == null ? null : new BookKeepingSummeryVatTableOpdCashView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/opdRegentTotalWithCredit")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdregenttotalwithcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdRegentTotalWithCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdStaffTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdstafftotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdStaffTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/bookKeepingSummeryRowsInward")
    public ResponseEntity<List<BookKeepingSummeryBookKeepingSummeryRowsInwardView>> apiBookkeepingsummeryBookkeepingsummeryrowsinward() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<BookKeepingSummeryRow> legacyItems = bean.getBookKeepingSummeryRowsInward();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryBookKeepingSummeryRowsInwardView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryBookKeepingSummeryRowsInwardView(long catCount, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean catRow, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double reagentFee, double total, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean totalRow) {}

    private static BookKeepingSummeryBookKeepingSummeryRowsInwardView toBookKeepingSummeryBookKeepingSummeryRowsInwardView(BookKeepingSummeryRow source) {
        return source == null ? null : new BookKeepingSummeryBookKeepingSummeryRowsInwardView(source.getCatCount(), null, source.getItemName(), null, source.getTotal(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdHospitalTotalCredit")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdhospitaltotalcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdHospitalTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/pharmacyWholeSalesDtoList")
    public ResponseEntity<List<BookKeepingSummeryPharmacyWholeSalesDtoListView>> apiBookkeepingsummeryPharmacywholesalesdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getPharmacyWholeSalesDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryPharmacyWholeSalesDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryPharmacyWholeSalesDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryPharmacyWholeSalesDtoListView toBookKeepingSummeryPharmacyWholeSalesDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryPharmacyWholeSalesDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/creditCompanyTotalPharmacy")
    public ResponseEntity<Double> apiBookkeepingsummeryCreditcompanytotalpharmacy() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyTotalPharmacy());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/pharmacyWholeSaleTotalCredit")
    public ResponseEntity<Double> apiBookkeepingsummeryPharmacywholesaletotalcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyWholeSaleTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/pharmacySalesDtoList")
    public ResponseEntity<List<BookKeepingSummeryPharmacySalesDtoListView>> apiBookkeepingsummeryPharmacysalesdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getPharmacySalesDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryPharmacySalesDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryPharmacySalesDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryPharmacySalesDtoListView toBookKeepingSummeryPharmacySalesDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryPharmacySalesDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/channelTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryChanneltotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getChannelTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/bookKeepingSummeryRows")
    public ResponseEntity<List<BookKeepingSummeryBookKeepingSummeryRowsView>> apiBookkeepingsummeryBookkeepingsummeryrows() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<BookKeepingSummeryRow> legacyItems = bean.getBookKeepingSummeryRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryBookKeepingSummeryRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryBookKeepingSummeryRowsView(long catCount, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean catRow, @JsonInclude(JsonInclude.Include.NON_NULL) String categoryName, @JsonInclude(JsonInclude.Include.NON_NULL) Double hosFee, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double proFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double reagentFee, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean totalRow) {}

    private static BookKeepingSummeryBookKeepingSummeryRowsView toBookKeepingSummeryBookKeepingSummeryRowsView(BookKeepingSummeryRow source) {
        return source == null ? null : new BookKeepingSummeryBookKeepingSummeryRowsView(source.getCatCount(), null, null, null, source.getItemName(), null, null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/inwardCollectionsDtoList")
    public ResponseEntity<List<BookKeepingSummeryInwardCollectionsDtoListView>> apiBookkeepingsummeryInwardcollectionsdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getInwardCollectionsDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryInwardCollectionsDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryInwardCollectionsDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryInwardCollectionsDtoListView toBookKeepingSummeryInwardCollectionsDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryInwardCollectionsDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/creditCompanyTotalInward")
    public ResponseEntity<Double> apiBookkeepingsummeryCreditcompanytotalinward() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyTotalInward());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/finalValues")
    public ResponseEntity<List<BookKeepingSummeryFinalValuesView>> apiBookkeepingsummeryFinalvalues() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<String1Value2> legacyItems = bean.getFinalValues();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryFinalValuesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryFinalValuesView(String string, double value1) {}

    private static BookKeepingSummeryFinalValuesView toBookKeepingSummeryFinalValuesView(String1Value2 source) {
        return source == null ? null : new BookKeepingSummeryFinalValuesView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/creditCompanyTotalPharmacyOld")
    public ResponseEntity<Double> apiBookkeepingsummeryCreditcompanytotalpharmacyold() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyTotalPharmacyOld());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/grandDtoTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryGranddtototal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getGrandDtoTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/totalRegentFee")
    public ResponseEntity<Double> apiBookkeepingsummeryTotalregentfee() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRegentFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/pharmacyWholeSaleTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryPharmacywholesaletotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyWholeSaleTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/countTotals")
    public ResponseEntity<Long> apiBookkeepingsummeryCounttotals() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCountTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdStaffTotalCredit")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdstafftotalcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdStaffTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/inwardPaymentTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryInwardpaymenttotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getInwardPaymentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/opdCashDtoList")
    public ResponseEntity<List<BookKeepingSummeryOpdCashDtoListView>> apiBookkeepingsummeryOpdcashdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getOpdCashDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryOpdCashDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryOpdCashDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryOpdCashDtoListView toBookKeepingSummeryOpdCashDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryOpdCashDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/pharmacyTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryPharmacytotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/collections2Hos")
    public ResponseEntity<List<BookKeepingSummeryCollections2HosView>> apiBookkeepingsummeryCollections2hos() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<String1Value2> legacyItems = bean.getCollections2Hos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryCollections2HosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryCollections2HosView(String string, double value1) {}

    private static BookKeepingSummeryCollections2HosView toBookKeepingSummeryCollections2HosView(String1Value2 source) {
        return source == null ? null : new BookKeepingSummeryCollections2HosView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/bksr")
    public ResponseEntity<BookKeepingSummeryBksrView> apiBookkeepingsummeryBksr() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(toBookKeepingSummeryBksrView(bean.getBksr()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryBksrView(double hosFee, double proFee, double reagentFee) {}

    private static BookKeepingSummeryBksrView toBookKeepingSummeryBksrView(BookKeepingSummeryRow source) {
        return source == null ? null : new BookKeepingSummeryBksrView(source.getHosFee(), source.getProFee(), source.getReagentFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/channelBillsDtoList")
    public ResponseEntity<List<BookKeepingSummeryChannelBillsDtoListView>> apiBookkeepingsummeryChannelbillsdtolist() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<CategoryDayEndReportDto> legacyItems = bean.getChannelBillsDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryChannelBillsDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryChannelBillsDtoListView(long billCount, String categoryName, double totalValue) {}

    private static BookKeepingSummeryChannelBillsDtoListView toBookKeepingSummeryChannelBillsDtoListView(CategoryDayEndReportDto source) {
        return source == null ? null : new BookKeepingSummeryChannelBillsDtoListView(source.getBillCount(), source.getCategoryName(), source.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/agentPaymentTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryAgentpaymenttotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getAgentPaymentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBookkeepingsummeryPaymentmethod() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/vatTableOpdCredit")
    public ResponseEntity<List<BookKeepingSummeryVatTableOpdCreditView>> apiBookkeepingsummeryVattableopdcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        List<String1Value2> legacyItems = bean.getVatTableOpdCredit();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookKeepingSummeryVatTableOpdCreditView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookKeepingSummeryVatTableOpdCreditView(String string, double value1) {}

    private static BookKeepingSummeryVatTableOpdCreditView toBookKeepingSummeryVatTableOpdCreditView(String1Value2 source) {
        return source == null ? null : new BookKeepingSummeryVatTableOpdCreditView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/creditCompanyTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryCreditcompanytotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/opdRegentTotal")
    public ResponseEntity<Double> apiBookkeepingsummeryOpdregenttotal() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getOpdRegentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookKeepingSummery/pharmacyTotalCredit")
    public ResponseEntity<Double> apiBookkeepingsummeryPharmacytotalcredit() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/toDate")
    public ResponseEntity<Date> apiBookkeepingsummeryTodate() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.BookKeepingSummery (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookKeepingSummery/byDate")
    public ResponseEntity<Boolean> apiBookkeepingsummeryBydate() {
        BookKeepingSummery bean = bookKeepingSummeryProvider.getObject();
        return ResponseEntity.ok(bean.isByDate());
    }
}
