package com.divudi.adapters.out.legacy.bean.collectingCentre;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.data.reports.CollectionCenterReport;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.itextpdf.text.BaseColor;
import com.itextpdf.text.Document;
import com.itextpdf.text.Element;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class CollectingCentreSelfReportController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final List<BillTypeAtomic> RECEIPT_BILL_TYPES = Arrays.asList(
            BillTypeAtomic.CC_PAYMENT_MADE_BILL,
            BillTypeAtomic.CC_PAYMENT_MADE_CANCELLATION_BILL,
            BillTypeAtomic.CC_PAYMENT_RECEIVED_BILL,
            BillTypeAtomic.CC_PAYMENT_CANCELLATION_BILL);

    @Autowired
    @Lazy
    private BillFacade billFacade;

    private final SessionController sessionController;

    private final CollectingCentreSelfCommonController collectingCentreSelfCommonController;

    private final ReportTimerController reportTimerController;

    private final PharmacyController pharmacyController;

    private Date fromDate;

    private Date toDate;

    private ReportTemplateRowBundle receiptBundle;

    private Institution receiptCollectingCentre;

    public CollectingCentreSelfReportController(SessionController sessionController, CollectingCentreSelfCommonController collectingCentreSelfCommonController, ReportTimerController reportTimerController, PharmacyController pharmacyController) {
        this.sessionController = sessionController;
        this.collectingCentreSelfCommonController = collectingCentreSelfCommonController;
        this.reportTimerController = reportTimerController;
        this.pharmacyController = pharmacyController;
    }

    public boolean isCanOpenReports() {
        return collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfReports);
    }

    public boolean isCanOpenReceiptReport() {
        return isCanOpenReports() && collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfReceiptReport);
    }

    private Privileges missingReceiptReportPrivilege() {
        return isCanOpenReports() ? Privileges.CcSelfReceiptReport : Privileges.CcSelfReports;
    }

    public String navigateToReports() {
        if (!isCanOpenReports()) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfReports);
        }
        return "/collecting_centre/cc_self_reports?faces-redirect=true";
    }

    public String navigateToReceiptReport() {
        if (!isCanOpenReceiptReport()) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(missingReceiptReportPrivilege());
        }
        fromDate = CommonFunctions.getStartOfMonth();
        toDate = CommonFunctions.getEndOfDay();
        clearReceiptBundle();
        return "/collecting_centre/cc_self_receipt_report?faces-redirect=true";
    }

    public String navigateBackToReceiptReport() {
        if (!isCanOpenReceiptReport()) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(missingReceiptReportPrivilege());
        }
        return "/collecting_centre/cc_self_receipt_report?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:processReceiptReport)
    public String navigateToReceiptReportPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiptReportPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void processReceiptReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processReceiptReport — see lower::lir's module docs");
    }

    private void clearReceiptBundle() {
        receiptBundle = null;
        receiptCollectingCentre = null;
    }

    private boolean isReceiptBundleForCurrentCentre() {
        Institution current = sessionController.getInstitution();
        return (((receiptCollectingCentre != null) && (current != null)) && (receiptCollectingCentre.getId() != null)) && receiptCollectingCentre.getId().equals(current.getId());
    }

    public Map<String, Object> getReceiptReportFilters() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();
        filters.put("From Date", fromDate == null ? "-" : sdf.format(fromDate));
        filters.put("To Date", toDate == null ? "-" : sdf.format(toDate));
        Institution collectingCentre = sessionController.getInstitution();
        filters.put("Collecting Centre", collectingCentre == null ? "-" : collectingCentre.getCode() + " - " + collectingCentre.getName());
        return filters;
    }

    // TODO(body: retention_calls_stubbed_member:addMetaDataToExcelSheet)
    public void postProcessReceiptReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessReceiptReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportReceiptReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportReceiptReportToPdf — see lower::lir's module docs");
    }

    private PdfPCell textCell(String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text == null || text.isEmpty() ? "-" : text, font));
        cell.setPadding(2f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_LEFT);
        return cell;
    }

    private PdfPCell numCell(double value, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(String.format("%,.2f", value), font));
        cell.setPadding(2f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        return cell;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public ReportTemplateRowBundle getReceiptBundle() {
        if (receiptBundle == null) {
            return null;
        }
        if (!isReceiptBundleForCurrentCentre() || !isCanOpenReceiptReport()) {
            clearReceiptBundle();
            return null;
        }
        return receiptBundle;
    }
}
