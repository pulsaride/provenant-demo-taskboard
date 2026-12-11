package com.divudi.adapters.out.legacy.bean.opd;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.OpdBillTextRenderer;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.nio.charset.Charset;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class OpdRawTextBillController implements Serializable {

    private static final long serialVersionUID = 1L;

    public static final String KEY_TOP_MARGIN = "OPD Raw Text Bill Top Margin Lines";

    public static final String KEY_LEFT_MARGIN = "OPD Raw Text Bill Left Margin Columns";

    public static final String KEY_RIGHT_BORDER = "OPD Raw Text Bill Right Border Column";

    public static final String KEY_CPI = "OPD Raw Text Bill Characters Per Inch";

    public static final String KEY_FORM_LENGTH = "OPD Raw Text Bill Form Length Lines";

    public static final String KEY_EMIT_ESCP = "OPD Raw Text Bill Emit ESC/P Codes";

    private static final String KEY_PRINT_NAME = "Show the print name of the items on the 5x5 Custum 3 bill.";

    private static final long DEFAULT_TOP_MARGIN = 8L;

    private static final long DEFAULT_LEFT_MARGIN = 0L;

    private static final long DEFAULT_RIGHT_BORDER = 50L;

    private static final long DEFAULT_CPI = 12L;

    private static final long DEFAULT_FORM_LENGTH = 0L;

    private final SessionController sessionController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final WebUserController webUserController;

    @Autowired
    @Lazy
    private BillService billService;

    private Long topMarginLines;

    private Long leftMarginColumns;

    private Long rightBorderColumn;

    private Long charactersPerInch;

    private Long formLengthLines;

    private boolean emitEscP;

    public OpdRawTextBillController(SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.webUserController = webUserController;
    }

    @PostConstruct
    public void init() {
        Department dept = sessionController.getDepartment();
        topMarginLines = longValue(KEY_TOP_MARGIN, dept, DEFAULT_TOP_MARGIN);
        leftMarginColumns = longValue(KEY_LEFT_MARGIN, dept, DEFAULT_LEFT_MARGIN);
        rightBorderColumn = longValue(KEY_RIGHT_BORDER, dept, DEFAULT_RIGHT_BORDER);
        charactersPerInch = longValue(KEY_CPI, dept, DEFAULT_CPI);
        formLengthLines = longValue(KEY_FORM_LENGTH, dept, DEFAULT_FORM_LENGTH);
        emitEscP = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_EMIT_ESCP, dept, true);
    }

    // TODO(body: retention_calls_stubbed_member:stream)
    public void streamBills(List<Bill> bills, boolean duplicate, int copies) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:streamBills)
    public void streamBills(List<Bill> bills, boolean duplicate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:stream)
    public void streamBill(Bill bill, boolean duplicate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamBill — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    private void stream(List<Bill> bills, boolean duplicate, Bill first) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for stream — see lower::lir's module docs");
    }

    public OpdBillTextRenderer.Layout currentLayout() {
        return new OpdBillTextRenderer.Layout().setTopMarginLines(intValue(topMarginLines, DEFAULT_TOP_MARGIN)).setLeftMarginColumns(intValue(leftMarginColumns, DEFAULT_LEFT_MARGIN)).setRightBorderColumn(intValue(rightBorderColumn, DEFAULT_RIGHT_BORDER)).setCharactersPerInch(intValue(charactersPerInch, DEFAULT_CPI)).setFormLengthLines(intValue(formLengthLines, DEFAULT_FORM_LENGTH)).setEmitEscP(emitEscP);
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
        OpdBillTextRenderer.Layout l = currentLayout();
        if (l.printableWidth() < OpdBillTextRenderer.MIN_BODY_WIDTH) {
            JsfUtil.addErrorMessage("Right border column must be at least "
                    + OpdBillTextRenderer.MIN_BODY_WIDTH + " columns beyond the left margin.");
            return;
        }
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_TOP_MARGIN, dept, (long) l.getTopMarginLines());
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_LEFT_MARGIN, dept, (long) l.getLeftMarginColumns());
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_RIGHT_BORDER, dept, (long) l.getRightBorderColumn());
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_CPI, dept, (long) l.getCharactersPerInch());
        configOptionApplicationController.setLongValueByKeyForDepartment(KEY_FORM_LENGTH, dept, (long) l.getFormLengthLines());
        configOptionApplicationController.setBooleanValueByKeyForDepartment(KEY_EMIT_ESCP, dept, emitEscP);
        JsfUtil.addSuccessMessage("Raw text print settings saved for " + dept.getName());
    }

    private String formatPrintedAt(Date d) {
        String pattern = null;
        if (sessionController.getApplicationPreference() != null) {
            pattern = sessionController.getApplicationPreference().getLongDateTimeFormat();
        }
        SimpleDateFormat f;
        try {
            f = new SimpleDateFormat(pattern == null || pattern.trim().isEmpty()
                    ? "yyyy-MM-dd hh:mm a" : pattern, Locale.ENGLISH);
        } catch (IllegalArgumentException e) {
            f = new SimpleDateFormat("yyyy-MM-dd hh:mm a", Locale.ENGLISH);
        }
        f.setTimeZone(TimeZone.getTimeZone("Asia/Colombo"));
        return f.format(d);
    }

    private Long longValue(String key, Department dept, long def) {
        Long v = configOptionApplicationController.getLongValueByKeyForDepartment(key, dept, def);
        return v == null ? def : v;
    }

    private static int intValue(Long v, long def) {
        return (int) (v == null ? def : v);
    }

    public Long getTopMarginLines() {
        return topMarginLines;
    }

    public void setTopMarginLines(Long topMarginLines) {
        this.topMarginLines = topMarginLines;
    }

    public Long getLeftMarginColumns() {
        return leftMarginColumns;
    }

    public void setLeftMarginColumns(Long leftMarginColumns) {
        this.leftMarginColumns = leftMarginColumns;
    }

    public Long getRightBorderColumn() {
        return rightBorderColumn;
    }

    public void setRightBorderColumn(Long rightBorderColumn) {
        this.rightBorderColumn = rightBorderColumn;
    }

    public Long getCharactersPerInch() {
        return charactersPerInch;
    }

    public void setCharactersPerInch(Long charactersPerInch) {
        this.charactersPerInch = charactersPerInch;
    }

    public Long getFormLengthLines() {
        return formLengthLines;
    }

    public void setFormLengthLines(Long formLengthLines) {
        this.formLengthLines = formLengthLines;
    }

    public boolean isEmitEscP() {
        return emitEscP;
    }

    public void setEmitEscP(boolean emitEscP) {
        this.emitEscP = emitEscP;
    }
}
