package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.BookingControllerViewScopeMonth;
import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.PaperType;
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
public class RhBookingControllerViewScopeMonthEndpoints {

    private final ObjectProvider<BookingControllerViewScopeMonth> bookingControllerViewScopeMonthProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhBookingControllerViewScopeMonthEndpoints(ObjectProvider<BookingControllerViewScopeMonth> bookingControllerViewScopeMonthProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.bookingControllerViewScopeMonthProvider = bookingControllerViewScopeMonthProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/feeNetTotalForSelectedBill")
    public ResponseEntity<Double> apiBookingcontrollerviewscopemonthFeenettotalforselectedbill(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        return ResponseEntity.ok(bean.getFeeNetTotalForSelectedBill());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/itemsAvailableToAddToBooking")
    public ResponseEntity<List<Map<String, String>>> apiBookingcontrollerviewscopemonthItemsavailabletoaddtobooking(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        var optionSource = bean.getItemsAvailableToAddToBooking();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/markAsForeigner")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthMarkasforeigner(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        bean.markAsForeigner();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/feeDiscountForSelectedBill")
    public ResponseEntity<Double> apiBookingcontrollerviewscopemonthFeediscountforselectedbill(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        return ResponseEntity.ok(bean.getFeeDiscountForSelectedBill());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/bookingControllerViewScopeMonth/navigateToChannelBookingFromMenuByMonth")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthNavigatetochannelbookingfrommenubymonth() {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        bean.navigateToChannelBookingFromMenuByMonth();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/markAsForeignerWithBillUpdate")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthMarkasforeignerwithbillupdate() {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        bean.markAsForeignerWithBillUpdate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/listAndFilterSessionInstances")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthListandfiltersessioninstances(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate, @RequestBody BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest body) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        bean.setSessionInstanceFilter(body.sessionInstanceFilter());
        bean.listAndFilterSessionInstances();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest(String sessionInstanceFilter) {}

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/navigateBackToBookingsFromBillSession")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthNavigatebacktobookingsfrombillsession(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate, @RequestBody BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest body) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.departmentPreferenceChannelBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.departmentPreferenceChannelBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getDepartmentPreference().setChannelBillPaperType(body.departmentPreferenceChannelBillPaperType());
        bean.navigateBackToBookingsFromBillSession();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest(PaperType departmentPreferenceChannelBillPaperType) {}

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/feeTotalForSelectedBill")
    public ResponseEntity<Double> apiBookingcontrollerviewscopemonthFeetotalforselectedbill(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        return ResponseEntity.ok(bean.getFeeTotalForSelectedBill());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/markAsLocalWithBillUpdate")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthMarkaslocalwithbillupdate() {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        bean.markAsLocalWithBillUpdate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingControllerViewScopeMonth/markAsLocal")
    public ResponseEntity<Void> apiBookingcontrollerviewscopemonthMarkaslocal(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        bean.markAsLocal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/refundableTotal")
    public ResponseEntity<Double> apiBookingcontrollerviewscopemonthRefundabletotal() {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        return ResponseEntity.ok(bean.getRefundableTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingControllerViewScopeMonth (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingControllerViewScopeMonth/reservedBookingNumbers")
    public ResponseEntity<List<Integer>> apiBookingcontrollerviewscopemonthReservedbookingnumbers(@RequestParam(name = "fromDate", required = false) Date fromDate, @RequestParam(name = "toDate", required = false) Date toDate) {
        ConversationRuntime.ensureViewConversation();
        BookingControllerViewScopeMonth bean = bookingControllerViewScopeMonthProvider.getObject();
        if (fromDate != null) { bean.setFromDate(fromDate); }
        if (toDate != null) { bean.setToDate(toDate); }
        return ResponseEntity.ok(bean.getReservedBookingNumbers());
    }
}
