package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.pharmacy.VmpController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.adapters.out.legacy.core.data.analytics.DailyBillReportBundle;
import com.divudi.adapters.out.legacy.core.data.analytics.DailyBillTypeSummary;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class AnalysisController implements Serializable {

    public AnalysisController() {
    }

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Inject
    private VmpController vmpController;

    private String message;

    private Date fromDate;

    private Date toDate;

    private Item item;

    private List<Item> billedItems;

    private WebUser webUser;

    private Institution institution;

    private Department department;

    private Institution site;

    private DailyBillReportBundle dailyBillReportBundle;

    public String navigateToDailyBillTypeCounts() {
        return "/analytics/performance/dailyBillTypeCounts.xhtml";
    }

    public void processDailyBillTypeCount() {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.addAll(BillTypeAtomic.findAll());
        dailyBillReportBundle = generateDailyBillTypeCounts(btas, fromDate, toDate, institution, department, site);
    }

    private DailyBillReportBundle processQueryResults(List<Object[]> results) {
        DailyBillReportBundle reportBundle = new DailyBillReportBundle();

        Map<Date, DailyBillTypeSummary> summaryMap = new HashMap<>();

        for (Object[] result : results) {
            Date date = (Date) result[0];
            BillTypeAtomic billType = (BillTypeAtomic) result[1];
            Long billCount = (Long) result[2];
            Double totalValue = (Double) result[3];

            // Check if date already exists in map
            if (!summaryMap.containsKey(date)) {
                summaryMap.put(date, new DailyBillTypeSummary(date, 0L, 0.0));
            }

            // Get existing summary
            DailyBillTypeSummary summary = summaryMap.get(date);

            // Add values
            summary.setBillCount(summary.getBillCount() + billCount);
            summary.setTotalValue(summary.getTotalValue() + totalValue);
            summary.addBillTypeCount(billType, billCount);
        }

        // Convert map values to list and set in the bundle
        reportBundle.setBillSummaries(new ArrayList<>(summaryMap.values()));

        return reportBundle;
    }

    public DailyBillReportBundle generateDailyBillTypeCounts(List<BillTypeAtomic> btas, Date paramFromDate, Date paramToDate, Institution paramInstitution, Department paramDepartment, Institution paramSite) {
        DailyBillReportBundle reportBundle = new DailyBillReportBundle();
        Map<String, Object> parameters = new HashMap<>();

        // Modified Query to return both Date & BillTypeAtomic
        String jpql = "SELECT CAST(bill.createdAt AS date), bill.billTypeAtomic, COUNT(bill), SUM(bill.netTotal) "
                + " FROM Bill bill "
                + " WHERE bill.retired = false ";

        if (btas != null && !btas.isEmpty()) {
            jpql += " AND bill.billTypeAtomic IN :btas ";
            parameters.put("btas", btas);
        }

        if (paramFromDate != null) {
            jpql += " AND bill.createdAt >= :fd ";
            parameters.put("fd", paramFromDate);
        }

        if (paramToDate != null) {
            jpql += " AND bill.createdAt <= :td ";
            parameters.put("td", paramToDate);
        }

        if (paramInstitution != null) {
            jpql += " AND bill.department.institution = :ins ";
            parameters.put("ins", paramInstitution);
        }

        if (paramDepartment != null) {
            jpql += " AND bill.department = :dep ";
            parameters.put("dep", paramDepartment);
        }

        if (paramSite != null) {
            jpql += " AND bill.department.site = :site ";
            parameters.put("site", paramSite);
        }

        jpql += " GROUP BY CAST(bill.createdAt AS date), bill.billTypeAtomic "
                + " ORDER BY CAST(bill.createdAt AS date)";

        List<Object[]> results = billFacade.findRawResultsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        // Convert the results into the structured report bundle
        reportBundle = processQueryResults(results);

        return reportBundle;
    }

    public List<DailyBillTypeSummary> getBillTypesByDate(Date date) {
        return getDailyBillReportBundle().getBillSummaries()
                .stream()
                .filter(summary -> summary.getDate().equals(date))
                .collect(Collectors.toList());
    }

    public Long getTotalBillCount() {
        return getDailyBillReportBundle().getBillSummaries()
                .stream()
                .mapToLong(DailyBillTypeSummary::getBillCount)
                .sum();
    }

    public Double getTotalBillValue() {
        return getDailyBillReportBundle().getBillSummaries()
                .stream()
                .mapToDouble(DailyBillTypeSummary::getTotalValue)
                .sum();
    }

    public List<BillTypeAtomic> getUniqueBillTypes() {
        return getDailyBillReportBundle().getBillSummaries()
                .stream()
                .flatMap(summary -> summary.getBillTypeCounts().keySet().stream()) // Get BillTypeAtomic keys
                .distinct()
                .sorted(Comparator.comparing(Enum::name)) // Ensure consistent ordering
                .collect(Collectors.toList());
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExcel — see lower::lir's module docs");
    }

    public void clearPharmacyBillItemSale() {
        fromDate = null;
        toDate = null;
        item = null;
    }

    public List<Item> createBilledItems() {
        String j;
        Map m;
        m = new HashMap();
        j = (("select distinct(bi.item) from BillItem bi " + " where bi.retired=:ret ") + " and bi.bill.retired=:ret ") + " order by bi.item.name";
        m.put("ret", false);
        return getItemFacade().findByJpql(j, m);
    }

    public List<Item> completeBilledItems(String qry) {
        String j;
        Map m;
        m = new HashMap();
        j = ((("select distinct(bi.item) from BillItem bi " + " where bi.retired=:ret ") + " and bi.bill.retired=:ret ") + " and (bi.item.name) like :name ") + " order by bi.item.name";
        m.put("ret", false);
        m.put("name", ("%" + qry.toLowerCase()) + "%");
        return getItemFacade().findByJpql(j, m);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void createPharmacyBillItemSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyBillItemSale — see lower::lir's module docs");
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public VmpController getVmpController() {
        return vmpController;
    }

    public void setVmpController(VmpController vmpController) {
        this.vmpController = vmpController;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public List<Item> getBilledItems() {
        if (billedItems == null) {
            billedItems = createBilledItems();
        }
        return billedItems;
    }

    public void setBilledItems(List<Item> billedItems) {
        this.billedItems = billedItems;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public DailyBillReportBundle getDailyBillReportBundle() {
        if (dailyBillReportBundle == null) {
            dailyBillReportBundle = new DailyBillReportBundle();
        }
        return dailyBillReportBundle;
    }

    public void setDailyBillReportBundle(DailyBillReportBundle dailyBillReportBundle) {
        this.dailyBillReportBundle = dailyBillReportBundle;
    }
}
