package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.HistoricalRecordType;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.adapters.out.legacy.core.data.StockValueRow;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.HistoricalRecord;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.HistoricalRecordFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.HistoricalRecordService;
import com.divudi.adapters.out.legacy.service.StockService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithReportFilters;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class HistoricalRecordController implements Serializable, ControllerWithReportFilters {

    public HistoricalRecordController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private HistoricalRecordFacade ejbFacade;

    @Autowired
    @Lazy
    HistoricalRecordService historicalRecordService;

    @Autowired
    @Lazy
    StockService stockService;

    private HistoricalRecord current;

    private HistoricalRecord selected;

    private List<HistoricalRecord> items = null;

    private List<HistoricalRecordType> historicalRecordTypes;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private HistoricalRecordType historicalRecordType;

    private AdmissionType admissionType;

    private PaymentScheme paymentScheme;

    private ReportViewType reportViewType;

    private List<ReportViewType> reportViewTypes;

    public String navigateToHistoricalRecordList() {
        recreateModel();
        return "/dataAdmin/historical_record_list?faces-redirect=true";
    }

    public String navigateToHistoricalRecordGenerate() {
        recreateModel();
        return "/dataAdmin/historical_record_generate?faces-redirect=true";
    }

    public List<HistoricalRecordType> getHistoricalRecordTypes() {
        if (historicalRecordTypes == null) {
            historicalRecordTypes = historicalRecordService.fetchHistoricalRecordTypes();
        }
        return historicalRecordTypes;
    }

    public HistoricalRecord findRecord(HistoricalRecordType historicalRecordType, Date recordDate) {
        if ((historicalRecordType == null) || (recordDate == null)) {
            return null;
        }
        return findRecord(historicalRecordType, null, null, null, recordDate);
    }

    public HistoricalRecord findRecord(HistoricalRecordType historicalRecordType, Institution institution, Date recordDate) {
        if ((historicalRecordType == null) || (recordDate == null)) {
            return null;
        }
        return findRecord(historicalRecordType, institution, null, null, recordDate);
    }

    public HistoricalRecord findRecord(HistoricalRecordType historicalRecordType, Institution institution, Department department, Date recordDate) {
        if ((historicalRecordType == null) || (recordDate == null)) {
            return null;
        }
        return findRecord(historicalRecordType, institution, null, department, recordDate);
    }

    public HistoricalRecord findRecord(HistoricalRecordType historicalRecordType, Institution institution, Institution site, Department department, Date recordDate) {
        return historicalRecordService.findRecord(historicalRecordType, institution, site, department, recordDate);
    }

    public void processHistoricalRecordList() {
        items = historicalRecordService.findRecords(historicalRecordType, institution, site, department, fromDate, toDate);
    }

    public String processCreateHistoricalRecord() {
        System.out.println("processCreateHistoricalRecord");
        System.out.println("historicalRecordType = " + historicalRecordType);
        if (historicalRecordType == null) {
            JsfUtil.addErrorMessage("Please select a variable");
            return null;
        }
        selected = handleGeneration(historicalRecordType);
        return navigateToHistoricalRecordList();
    }

    private HistoricalRecord handleGeneration(HistoricalRecordType type) {
        System.out.println("handleGeneration");
        if (type == null) {
            return null;
        }
        switch (type) {
            case PHARMACY_STOCK_VALUE_PURCHASE_RATE:
                return generatePharmacyStockValuePurchaseRate();
            case PHARMACY_STOCK_VALUE_RETAIL_RATE:
                return generatePharmacyStockValueRetailRate();
            case PHARMACY_STOCK_VALUE_COST_RATE:
                return generatePharmacyStockValueCostRate();
            case COLLECTION_CENTRE_BALANCE:
                return generateCollectionCentreBalance();
            case CREDIT_COMPANY_BALANCE:
                return generateCreditCompanyBalance();
            case DRAWER_BALANCE:
                return generateDrawerBalance();
            default:
                return null;
        }
    }

    private HistoricalRecord buildRecord(HistoricalRecordType type) {
        HistoricalRecord hr = new HistoricalRecord();
        hr.setHistoricalRecordType(type);
        hr.setInstitution(institution);
        hr.setSite(site);
        hr.setDepartment(department);
        hr.setRecordDate(new Date());
        hr.setRecordDateTime(new Date());
        hr.setRecordValue(0.0);
        return hr;
    }

    private HistoricalRecord generatePharmacyStockValuePurchaseRate() {
        System.out.println("generatePharmacyStockValuePurchaseRate");
        HistoricalRecord rec = buildRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_PURCHASE_RATE);
        System.out.println("rec = " + rec);
        StockValueRow result = stockService.calculateStockValues(institution, site, department);
        if (result != null) {
            rec.setRecordValue(result.getPurchaseValue());
        }
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    private HistoricalRecord generatePharmacyStockValueRetailRate() {
        HistoricalRecord rec = buildRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_RETAIL_RATE);
        StockValueRow result = stockService.calculateStockValues(institution, site, department);
        if (result != null) {
            rec.setRecordValue(result.getRetailValue());
        }
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    private HistoricalRecord generatePharmacyStockValueCostRate() {
        HistoricalRecord rec = buildRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_COST_RATE);
        StockValueRow result = stockService.calculateStockValues(institution, site, department);
        if (result != null) {
            rec.setRecordValue(result.getCostValue());
        }
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    private HistoricalRecord generateCollectionCentreBalance() {
        HistoricalRecord rec = buildRecord(HistoricalRecordType.COLLECTION_CENTRE_BALANCE);
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    private HistoricalRecord generateCreditCompanyBalance() {
        HistoricalRecord rec = buildRecord(HistoricalRecordType.CREDIT_COMPANY_BALANCE);
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    private HistoricalRecord generateDrawerBalance() {
        HistoricalRecord rec = buildRecord(HistoricalRecordType.DRAWER_BALANCE);
        historicalRecordService.createHistoricalRecord(rec);
        return rec;
    }

    public HistoricalRecord getCurrent() {
        if (current == null) {
            current = new HistoricalRecord();
        }
        return current;
    }

    public void setCurrent(HistoricalRecord current) {
        this.current = current;
    }

    public HistoricalRecord getSelected() {
        return selected;
    }

    public void setSelected(HistoricalRecord selected) {
        this.selected = selected;
    }

    private HistoricalRecordFacade getFacade() {
        return ejbFacade;
    }

    public List<HistoricalRecord> getItems() {
        return items;
    }

    public void recreateModel() {
        items = null;
    }

    public HistoricalRecordFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(HistoricalRecordFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    @Override
    public Date getFromDate() {
        return fromDate;
    }

    @Override
    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    @Override
    public Date getToDate() {
        return toDate;
    }

    @Override
    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    @Override
    public Institution getInstitution() {
        return institution;
    }

    @Override
    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    @Override
    public Institution getSite() {
        return site;
    }

    @Override
    public void setSite(Institution site) {
        this.site = site;
    }

    @Override
    public Department getDepartment() {
        return department;
    }

    @Override
    public void setDepartment(Department department) {
        this.department = department;
    }

    public HistoricalRecordType getHistoricalRecordType() {
        return historicalRecordType;
    }

    public void setHistoricalRecordType(HistoricalRecordType historicalRecordType) {
        this.historicalRecordType = historicalRecordType;
    }

    @Override
    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    @Override
    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    @Override
    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    @Override
    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    @Override
    public ReportViewType getReportViewType() {
        return reportViewType;
    }

    @Override
    public void setReportViewType(ReportViewType reportViewType) {
        this.reportViewType = reportViewType;
    }

    public List<ReportViewType> getReportViewTypes() {
        return reportViewTypes;
    }

    public void setReportViewTypes(List<ReportViewType> reportViewTypes) {
        this.reportViewTypes = reportViewTypes;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class HistoricalRecordConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
