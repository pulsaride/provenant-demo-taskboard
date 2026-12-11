package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Sms;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.inject.Named;
import java.io.Serializable;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.text.DecimalFormat;
import java.util.Calendar;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class PurchaseOrderSmsController implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SessionController sessionController;

    private final SecurityController securityController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private SmsFacade smsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManagerEjb;

    private Bill bill;

    private String smsNumber;

    private String smsMessage;

    private String supplierName;

    public PurchaseOrderSmsController(SessionController sessionController, SecurityController securityController, ConfigOptionApplicationController configOptionApplicationController) {
        this.sessionController = sessionController;
        this.securityController = securityController;
        this.configOptionApplicationController = configOptionApplicationController;
    }

    // TODO(body: retention_calls_stubbed_member:buildMessage)
    public void prepareSmsDialog(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareSmsDialog — see lower::lir's module docs");
    }

    public void sendSms() {
        if (bill == null) {
            JsfUtil.addErrorMessage("No Purchase Order selected");
            return;
        }

        String number = smsNumber != null ? smsNumber.replaceAll("\\s+", "") : "";
        if (number.isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a mobile number");
            return;
        }
        if (!number.matches("\\+?[0-9]{9,15}")) {
            JsfUtil.addErrorMessage("Please enter a valid mobile number");
            return;
        }

        if (smsMessage == null || smsMessage.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a message");
            return;
        }

        Sms sms = new Sms();
        sms.setPending(true);
        sms.setCreatedAt(new Date());
        sms.setCreater(sessionController.getLoggedUser());
        sms.setReceipientNumber(number);
        sms.setSendingMessage(smsMessage);
        sms.setSmsType(MessageType.PurchaseOrderSms);
        sms.setBill(bill);
        sms.setInstitution(sessionController.getInstitution());
        sms.setDepartment(sessionController.getDepartment());
        smsFacade.create(sms);

        boolean success = smsManagerEjb.sendSms(sms);

        sms.setSentSuccessfully(success);
        sms.setPending(!success);
        sms.setSendingFailed(!success);
        if (success) {
            sms.setSentAt(new Date());
        }
        smsFacade.edit(sms);

        if (success) {
            JsfUtil.addSuccessMessage("SMS sent to " + number);
        } else {
            JsfUtil.addErrorMessage("SMS could not be sent. Please check the SMS gateway configuration.");
        }
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String buildPublicLink(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildPublicLink — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildPublicLink)
    private String buildMessage(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildMessage — see lower::lir's module docs");
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public String getSmsNumber() {
        return smsNumber;
    }

    public void setSmsNumber(String smsNumber) {
        this.smsNumber = smsNumber;
    }

    public String getSmsMessage() {
        return smsMessage;
    }

    public void setSmsMessage(String smsMessage) {
        this.smsMessage = smsMessage;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }
}
