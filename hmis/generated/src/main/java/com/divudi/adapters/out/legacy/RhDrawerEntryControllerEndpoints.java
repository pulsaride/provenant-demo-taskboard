package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerEntryController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDrawerEntryControllerEndpoints {

    private final ObjectProvider<DrawerEntryController> drawerEntryControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhDrawerEntryControllerEndpoints(ObjectProvider<DrawerEntryController> drawerEntryControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.drawerEntryControllerProvider = drawerEntryControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerEntryController/fromDate")
    public ResponseEntity<Date> apiDrawerentrycontrollerFromdate() {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerEntryController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiDrawerentrycontrollerPaymentmethod() {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerEntryController/listMyDrawerHistory")
    public ResponseEntity<Void> apiDrawerentrycontrollerListmydrawerhistory(@RequestBody DrawerEntryControllerListMyDrawerHistoryRequest body) {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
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
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setPaymentMethod(body.paymentMethod());
        bean.setToDate(dateValueToDate);
        bean.listMyDrawerHistory();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DrawerEntryControllerListMyDrawerHistoryRequest(String fromDate, PaymentMethod paymentMethod, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerEntryController/navigateToCashierDrawerEntry")
    public ResponseEntity<Void> apiDrawerentrycontrollerNavigatetocashierdrawerentry() {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        bean.navigateToCashierDrawerEntry();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerEntryController/navigateToMyDrawerEntry")
    public ResponseEntity<Void> apiDrawerentrycontrollerNavigatetomydrawerentry() {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        bean.navigateToMyDrawerEntry();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerEntryController/toDate")
    public ResponseEntity<Date> apiDrawerentrycontrollerTodate() {
        DrawerEntryController bean = drawerEntryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
