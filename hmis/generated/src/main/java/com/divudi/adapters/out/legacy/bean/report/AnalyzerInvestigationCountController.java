package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.lab.LaborataryReportController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.dataStructure.AnalyzerInvestigationCountRow;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.Machine;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class AnalyzerInvestigationCountController implements Serializable {

    public AnalyzerInvestigationCountController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private InvestigationFacade investigationFacade;

    @Inject
    private LaborataryReportController laborataryReportController;

    private Date fromDate;

    private Date toDate;

    private Machine machine;

    private List<AnalyzerInvestigationCountRow> items;

    private Long totalCount;

    public void createAnalyzerInvestigationCounts() {
        items = new ArrayList<>();
        totalCount = 0L;

        Map<String, Object> m = new HashMap<>();
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT new com.divudi.core.data.dataStructure.AnalyzerInvestigationCountRow("
                + "ix.id, ix.code, ix.name, d.name, m.name, count(bi)) ");
        jpql.append("FROM BillItem bi ");
        jpql.append("JOIN bi.item ix ");
        jpql.append("LEFT JOIN ix.department d ");
        jpql.append("JOIN ix.machine m ");
        jpql.append("WHERE type(ix) = :ixtype ");
        jpql.append("AND type(bi.bill) = :billClass ");
        jpql.append("AND bi.bill.billType in :bts ");
        jpql.append("AND bi.retired = false ");
        jpql.append("AND bi.bill.retired = false ");
        jpql.append("AND bi.bill.cancelled = false ");
        jpql.append("AND (bi.refunded is null or bi.refunded = false) ");
        jpql.append("AND bi.bill.createdAt between :fd and :td ");

        if (machine != null) {
            jpql.append("AND ix.machine = :mac ");
            m.put("mac", machine);
        }

        jpql.append("GROUP BY ix, m ");
        jpql.append("ORDER BY ix.name");

        m.put("ixtype", Investigation.class);
        m.put("billClass", BilledBill.class);
        m.put("bts", Arrays.asList(BillType.OpdBill, BillType.LabBill, BillType.InwardBill, BillType.CollectingCentreBill));
        m.put("fd", fromDate);
        m.put("td", toDate);

        items = (List<AnalyzerInvestigationCountRow>) (Object) billItemFacade.findLightsByJpqlWithoutCache(jpql.toString(), m, TemporalType.TIMESTAMP);

        for (AnalyzerInvestigationCountRow row : items) {
            if (row.getCount() != null) {
                totalCount += row.getCount();
            }
        }
    }

    public String navigateToBillItemList(Long investigationId) {
        if (investigationId == null) {
            JsfUtil.addErrorMessage("Investigation not found.");
            return null;
        }
        Investigation ix = investigationFacade.find(investigationId);
        if (ix == null) {
            JsfUtil.addErrorMessage("Investigation not found.");
            return null;
        }
        laborataryReportController.resetAllFiltersExceptDateRange();
        laborataryReportController.setFromDate(fromDate);
        laborataryReportController.setToDate(toDate);
        laborataryReportController.setInvestigation(ix);
        laborataryReportController.processLaborataryBillItemReportDto();
        return "/reportLab/bill_item_list?faces-redirect=true";
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadExcel — see lower::lir's module docs");
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Machine getMachine() {
        return machine;
    }

    public void setMachine(Machine machine) {
        this.machine = machine;
    }

    public List<AnalyzerInvestigationCountRow> getItems() {
        return items;
    }

    public void setItems(List<AnalyzerInvestigationCountRow> items) {
        this.items = items;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
