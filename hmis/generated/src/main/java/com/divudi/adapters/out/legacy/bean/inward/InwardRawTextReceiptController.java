package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Payment;
import com.divudi.adapters.out.legacy.core.util.InwardReceiptTextRenderer;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.nio.charset.Charset;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@RequestScope
public class InwardRawTextReceiptController implements Serializable {

    private static final long serialVersionUID = 1L;

    public static final String KEY_RAW_TEXT_PAPER = "Inward Payment Bill Raw Text Paper";

    public static final String KEY_PREPRINTED = "Inward Raw Text Receipt Preprinted Stationery";

    public static final String KEY_TOP_MARGIN = "Inward Raw Text Receipt Top Margin Lines";

    public static final String KEY_EMIT_ESCP = "Inward Raw Text Receipt Emit ESC/P Codes";

    public static final String KEY_LINE_WIDTH = "Inward Raw Text Receipt Line Width";

    public static final String KEY_SHOW_ADMISSION_TYPE = "Inward Raw Text Receipt - Show Admission Type";

    public static final String KEY_SHOW_PATIENT_ADDRESS = "Inward Raw Text Receipt - Show Patient Address";

    public static final String KEY_SHOW_PATIENT_PHONE = "Inward Raw Text Receipt - Show Patient Phone";

    private static final long DEFAULT_TOP_MARGIN = 8L;

    private static final String PRINT_AGENT_DIR = "/WEB-INF/print-agent/";

    @Inject
    private SessionController sessionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private WebUserController webUserController;

    @Autowired
    @Lazy
    private BillService billService;

    private boolean rawTextPaper;

    private boolean preprintedStationery;

    private Long topMarginLines;

    private Long lineWidth;

    private boolean showAdmissionType;

    private boolean showPatientAddress;

    private boolean showPatientPhone;

    @PostConstruct
    public void init() {
        Department dept = sessionController.getDepartment();
        rawTextPaper = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_RAW_TEXT_PAPER, dept, false);
        preprintedStationery = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_PREPRINTED, dept, false);
        topMarginLines = longValue(KEY_TOP_MARGIN, dept, DEFAULT_TOP_MARGIN);
        lineWidth = longValue(KEY_LINE_WIDTH, dept, InwardReceiptTextRenderer.WIDTH);
        showAdmissionType = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_SHOW_ADMISSION_TYPE, dept, true);
        showPatientAddress = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_ADDRESS, dept, true);
        showPatientPhone = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_PHONE, dept, true);
    }

    public String renderReceipt(Bill bill, BillTypeAtomic headingType, boolean duplicate, Department layoutDept, boolean forPrinter) {
        boolean preprinted = configOptionApplicationController
                .getBooleanValueByKeyForDepartment(KEY_PREPRINTED, layoutDept, false);
        int topMargin = longValue(KEY_TOP_MARGIN, layoutDept, DEFAULT_TOP_MARGIN).intValue();
        boolean emitEscP = forPrinter && configOptionApplicationController
                .getBooleanValueByKey(KEY_EMIT_ESCP, true);
        int width = InwardReceiptTextRenderer.clampWidth(
                longValue(KEY_LINE_WIDTH, layoutDept, InwardReceiptTextRenderer.WIDTH));
        boolean admissionType = configOptionApplicationController
                .getBooleanValueByKeyForDepartment(KEY_SHOW_ADMISSION_TYPE, layoutDept, true);
        boolean patientAddress = configOptionApplicationController
                .getBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_ADDRESS, layoutDept, true);
        boolean patientPhone = configOptionApplicationController
                .getBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_PHONE, layoutDept, true);

        List<Payment> multiplePayments = bill.getPaymentMethod() == PaymentMethod.MultiplePaymentMethods
                ? billService.fetchBillPayments(bill) : null;
        return InwardReceiptTextRenderer.render(bill,
                InwardReceiptTextRenderer.headingFor(headingType),
                duplicate, preprinted, topMargin, emitEscP, multiplePayments,
                admissionType, patientAddress, patientPhone, width);
    }

    public String previewText(Bill bill, BillTypeAtomic headingType, boolean duplicate, Department layoutDept) {
        if ((bill == null) || (bill.getId() == null)) {
            return "";
        }
        return renderReceipt(bill, headingType, duplicate, layoutDept, false);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void streamReceipt(Bill bill, BillTypeAtomic headingType, boolean duplicate, Department layoutDept, String fileNamePrefix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamReceipt — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void streamPrintAgentZip() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamPrintAgentZip — see lower::lir's module docs");
    }

    public void saveSettings() {
        if (!webUserController.hasPrivilege("ChangeReceiptPrintingPaperTypes")) {
            JsfUtil.addErrorMessage("You are not authorised to change print settings.");
            return;
        }
        Department dept = sessionController.getDepartment();
        if (dept == null) {
            JsfUtil.addErrorMessage("Select a department first.");
            return;
        }
        long margin = topMarginLines == null ? DEFAULT_TOP_MARGIN : Math.max(0L, Math.min(40L, topMarginLines));
        long width = InwardReceiptTextRenderer.clampWidth(
                lineWidth == null ? InwardReceiptTextRenderer.WIDTH : lineWidth);
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_RAW_TEXT_PAPER, dept, rawTextPaper);
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_PREPRINTED, dept, preprintedStationery);
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_TOP_MARGIN, dept, margin);
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_LINE_WIDTH, dept, width);
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_SHOW_ADMISSION_TYPE, dept, showAdmissionType);
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_ADDRESS, dept, showPatientAddress);
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_SHOW_PATIENT_PHONE, dept, showPatientPhone);
        JsfUtil.addSuccessMessage("Raw text print settings saved for " + dept.getName());
    }

    private Long longValue(String key, Department dept, long def) {
        Long v = configOptionApplicationController.getLongValueByKeyForDepartment(key, dept, def);
        return v == null ? def : v;
    }

    public boolean isRawTextPaper() {
        return rawTextPaper;
    }

    public void setRawTextPaper(boolean rawTextPaper) {
        this.rawTextPaper = rawTextPaper;
    }

    public boolean isPreprintedStationery() {
        return preprintedStationery;
    }

    public void setPreprintedStationery(boolean preprintedStationery) {
        this.preprintedStationery = preprintedStationery;
    }

    public Long getTopMarginLines() {
        return topMarginLines;
    }

    public void setTopMarginLines(Long topMarginLines) {
        this.topMarginLines = topMarginLines;
    }

    public Long getLineWidth() {
        return lineWidth;
    }

    public void setLineWidth(Long lineWidth) {
        this.lineWidth = lineWidth;
    }

    public boolean isShowAdmissionType() {
        return showAdmissionType;
    }

    public void setShowAdmissionType(boolean showAdmissionType) {
        this.showAdmissionType = showAdmissionType;
    }

    public boolean isShowPatientAddress() {
        return showPatientAddress;
    }

    public void setShowPatientAddress(boolean showPatientAddress) {
        this.showPatientAddress = showPatientAddress;
    }

    public boolean isShowPatientPhone() {
        return showPatientPhone;
    }

    public void setShowPatientPhone(boolean showPatientPhone) {
        this.showPatientPhone = showPatientPhone;
    }
}
