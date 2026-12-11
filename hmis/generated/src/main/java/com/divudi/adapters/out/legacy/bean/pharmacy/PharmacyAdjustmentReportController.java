package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.StockCorrectionRow;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.itextpdf.text.Document;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PharmacyAdjustmentReportController implements Serializable {

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private List<StockCorrectionRow> stockCorrectionRows;

    public void createAdjustmentReport() {
        stockCorrectionRows = new ArrayList<>();
        try {
            List<BillType> billTypes = Arrays.asList(
                    BillType.PharmacyAdjustmentSaleRate,
                    BillType.PharmacyAdjustmentPurchaseRate,
                    BillType.PharmacyAdjustmentWholeSaleRate,
                    BillType.PharmacyAdjustmentCostRate
            );

            StringBuilder jpql = new StringBuilder("SELECT sh FROM StockHistory sh "
                    + "WHERE sh.retired = false "
                    + "AND sh.createdAt BETWEEN :fd AND :td "
                    + "AND (sh.itemBatch.item.departmentType IS NULL OR sh.itemBatch.item.departmentType = :depty) "
                    + "AND sh.pbItem.billItem.bill.billType IN :doctype");

            Map<String, Object> params = new HashMap<>();
            params.put("fd", fromDate);
            params.put("td", toDate);
            params.put("depty", DepartmentType.Pharmacy);
            params.put("doctype", billTypes);

            if (institution != null) {
                jpql.append(" AND sh.institution = :ins");
                params.put("ins", institution);
            }
            if (site != null) {
                jpql.append(" AND sh.department.site = :sit");
                params.put("sit", site);
            }
            if (department != null) {
                jpql.append(" AND sh.department = :dep");
                params.put("dep", department);
            }

            List<StockHistory> histories = stockHistoryFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
            if (histories != null) {
                for (StockHistory sh : histories) {
                    if (sh.getPbItem() == null || sh.getItemBatch() == null || sh.getItemBatch().getItem() == null) {
                        continue;
                    }
                    StockCorrectionRow row = new StockCorrectionRow();
                    row.setItemName(sh.getItemBatch().getItem().getName());
                    row.setQty(sh.getPbItem().getStock().getStock());
                    row.setOldRate(sh.getPbItem().getBeforeAdjustmentValue());
                    row.setOldValue(sh.getPbItem().getStock().getStock() * sh.getPbItem().getBeforeAdjustmentValue());
                    row.setNewRate(sh.getPbItem().getAfterAdjustmentValue());
                    row.setNewValue(sh.getPbItem().getStock().getStock() * sh.getPbItem().getAfterAdjustmentValue());
                    row.setVariance(row.getNewValue() - row.getOldValue());
                    stockCorrectionRows.add(row);
                }
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage(e, "Error generating adjustment report");
        }
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportToPdf — see lower::lir's module docs");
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

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<StockCorrectionRow> getStockCorrectionRows() {
        return stockCorrectionRows;
    }

    public void setStockCorrectionRows(List<StockCorrectionRow> stockCorrectionRows) {
        this.stockCorrectionRows = stockCorrectionRows;
    }
}
