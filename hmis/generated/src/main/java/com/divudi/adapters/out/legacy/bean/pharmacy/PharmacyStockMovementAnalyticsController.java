package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.dto.StockMovementTimelineDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TimeZone;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: chart1: LineChartModel)
// TODO(field: ui_component_library_type_not_emitted: chart2: LineChartModel)
// TODO(field: ui_component_library_type_not_emitted: chart3: LineChartModel)
// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class PharmacyStockMovementAnalyticsController implements Serializable {

    public PharmacyStockMovementAnalyticsController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Inject
    private SessionController sessionController;

    private Date fromDate;

    private Date toDate;

    private Item item;

    private String batchNumberFilter;

    private Long itemBatchIdFilter;

    private String scopeType1 = "department";

    private String scopeType2 = "department";

    private String scopeType3 = "staff";

    private Department department1;

    private Department department2;

    private Department department3;

    private Staff staff1;

    private Staff staff2;

    private Staff staff3;

    private String metric = "qty";

    private List<BillMarker> markers1;

    private List<BillMarker> markers2;

    private List<BillMarker> markers3;

    private String scopeLabel1;

    private String scopeLabel2;

    private String scopeLabel3;

    private boolean processed;

    private static final String[] COLOR_PALETTE = {
        "rgb(54, 162, 235)",
        "rgb(255, 99, 132)",
        "rgb(255, 159, 64)",
        "rgb(75, 192, 192)",
        "rgb(153, 102, 255)",
        "rgb(255, 205, 86)",
        "rgb(201, 203, 207)",
        "rgb(255, 99, 71)",
        "rgb(144, 238, 144)",
        "rgb(173, 216, 230)"
    };

    private static final String TOTAL_LINE_COLOR = "rgb(0, 0, 0)";

    private static final String TOOLTIP_DATE_TIME_FORMAT = "yyyy-MM-dd HH:mm:ss";

    private static final String TOOLTIP_DATE_FORMAT = "yyyy-MM-dd";

    private static final TimeZone COLOMBO_TIME_ZONE = TimeZone.getTimeZone("Asia/Colombo");
    // TODO(methods_dropped_legacy_signature: buildChart, getChart1, getChart2, getChart3)

    public List<Department> completeAllDepartments(String qry) {
        if ((qry == null) || qry.trim().isEmpty()) {
            return new ArrayList<>();
        }
        Map<String, Object> m = new HashMap<>();
        m.put("q", ("%" + qry.trim().toLowerCase()) + "%");
        String jpql = (("select c from Department c " + " where c.retired=false ") + " and (lower(c.name) like :q or lower(c.institution.name) like :q) ") + " order by c.name";
        return departmentFacade.findByJpql(jpql, m, 100);
    }

    // TODO(body: body_reaches_dropped_member:chart1)
    public String navigateToStockMovementTimeline() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToStockMovementTimeline — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:chart1)
    public void process() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for process — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:process)
    public void applyBatchFilter(Long itemBatchId, String batchNo) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyBatchFilter — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:process)
    public void clearBatchFilter() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearBatchFilter — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildChart)
    private ScopeResult buildScope(String scopeType, Department dep, Staff stf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildScope — see lower::lir's module docs");
    }

    private List<StockMovementTimelineDTO> findTimelineRows(Department dep, Staff stf, boolean staffScope) {
        Map<String, Object> m = new HashMap<>();
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("i", item);

        StringBuilder jpql = new StringBuilder();
        jpql.append("select new com.divudi.core.data.dto.StockMovementTimelineDTO(")
                .append("s.id, s.createdAt, ")
                .append("ib.id, ib.batchNo, ")
                .append("s.stockQty, s.stockPurchaseValue, s.stockSaleValue, ")
                .append("s.itemStock, s.itemStockValueAtPurchaseRate, s.itemStockValueAtSaleRate, ")
                .append("bill.id, bill.deptId, bill.billDate, bill.billTypeAtomic, ")
                .append("fromDept.name, toDept.name, porterPerson.name, ")
                .append("pbi.qty, pbi.freeQty, bifd.quantityByUnits) ")
                .append("from StockHistory s ")
                .append("left join s.itemBatch ib ")
                .append("left join s.pbItem pbi ")
                .append("left join pbi.billItem bi ")
                .append("left join bi.bill bill ")
                .append("left join bill.fromDepartment fromDept ")
                .append("left join bill.toDepartment toDept ")
                .append("left join bill.toStaff porter ")
                .append("left join porter.person porterPerson ")
                .append("left join bi.billItemFinanceDetails bifd ")
                .append("where s.retired=false ")
                .append("and s.item=:i ")
                // Only transaction rows carry a PharmaceuticalBillItem. Excluding
                // snapshot rows (no pbItem) keeps this a true transaction timeline
                // and guards the primitive pbi.qty/freeQty constructor args against
                // nulls from the left join.
                .append("and s.pbItem is not null ")
                .append("and s.createdAt between :fd and :td ");

        if (itemBatchIdFilter != null) {
            jpql.append("and ib.id=:itemBatchId ");
            m.put("itemBatchId", itemBatchIdFilter);
        } else if (batchNumberFilter != null && !batchNumberFilter.trim().isEmpty()) {
            jpql.append("and lower(ib.batchNo)=:batchNo ");
            m.put("batchNo", batchNumberFilter.trim().toLowerCase());
        }

        if (staffScope) {
            if (stf == null) {
                return new ArrayList<>();
            }
            jpql.append("and s.staff=:stf ");
            m.put("stf", stf);
        } else {
            // Department scope: exclude staff-stock history rows so the
            // department line is not contaminated by staff movements.
            jpql.append("and s.staff is null ");
            if (dep == null) {
                return new ArrayList<>();
            }
            jpql.append("and s.department=:dep ");
            m.put("dep", dep);
        }

        jpql.append("order by s.createdAt");
        return (List<StockMovementTimelineDTO>) (List<?>) stockHistoryFacade.findLightsByJpql(
                jpql.toString(), m, TemporalType.TIMESTAMP);
    }

    // buildChart() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    private List<BillMarker> buildMarkers(List<StockMovementTimelineDTO> rows) {
        List<BillMarker> list = new ArrayList<>();
        for (StockMovementTimelineDTO r : rows) {
            if (r.getMovementAt() == null) {
                continue;
            }
            BillMarker bm = new BillMarker();
            bm.setStockHistoryId(r.getStockHistoryId());
            bm.setMovementAt(r.getMovementAt());
            bm.setItemBatchId(r.getItemBatchId());
            bm.setBatchNo(r.getBatchNo());
            bm.setBatchLabel(batchLabel(r));
            bm.setStockQty(r.getStockQty());
            bm.setItemStock(r.getItemStock());
            bm.setPbiQty(r.getPbiQty());
            bm.setPbiFreeQty(r.getPbiFreeQty());
            bm.setBifdQty(r.getBifdQty() == null ? null : r.getBifdQty().doubleValue());
            bm.setBillId(r.getBillId());
            bm.setDeptBillNo(r.getDeptBillNo());
            bm.setBillType(r.getBillType());
            bm.setBillTypeAtomic(r.getBillTypeAtomicName());
            bm.setBillDate(r.getBillDate());
            bm.setFromDepartmentName(r.getFromDepartmentName());
            bm.setToDepartmentName(r.getToDepartmentName());
            bm.setPorterName(r.getPorterName());
            list.add(bm);
        }
        return list;
    }

    private Object batchMetricValue(StockMovementTimelineDTO r) {
        switch (metric) {
            case "purchaseValue":
                return r.getStockPurchaseValue();
            case "saleValue":
                return r.getStockSaleValue();
            case "qty":
            default:
                return r.getStockQty();
        }
    }

    private Object totalMetricValue(StockMovementTimelineDTO r) {
        switch (metric) {
            case "purchaseValue":
                return r.getItemStockValueAtPurchaseRate();
            case "saleValue":
                return r.getItemStockValueAtSaleRate();
            case "qty":
            default:
                return r.getItemStock();
        }
    }

    private String metricTitle() {
        switch (metric) {
            case "purchaseValue":
                return "Stock Value (Purchase Rate) over Time";
            case "saleValue":
                return "Stock Value (Sale Rate) over Time";
            case "qty":
            default:
                return "Stock Quantity over Time";
        }
    }

    private String batchLabel(StockMovementTimelineDTO r) {
        if (r.getBatchNo() != null && !r.getBatchNo().trim().isEmpty()) {
            return r.getBatchNo();
        }
        if (r.getItemBatchId() != null) {
            return "Batch #" + r.getItemBatchId();
        }
        return "No Batch";
    }

    private List<Object> newNullList(int size) {
        List<Object> list = new ArrayList<>(size);
        for (int i = 0; i < size; i++) {
            list.add(null);
        }
        return list;
    }

    private boolean scopeHasSelection(String scopeType, Department dep, Staff stf) {
        return "staff".equals(scopeType) ? stf != null : dep != null;
    }

    private String buildTooltipDataJson(List<BillMarker> markers) {
        if (markers == null || markers.isEmpty()) {
            return "[]";
        }
        SimpleDateFormat dateTimeFormat = new SimpleDateFormat(TOOLTIP_DATE_TIME_FORMAT);
        SimpleDateFormat dateFormat = new SimpleDateFormat(TOOLTIP_DATE_FORMAT);
        dateTimeFormat.setTimeZone(COLOMBO_TIME_ZONE);
        dateFormat.setTimeZone(COLOMBO_TIME_ZONE);
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < markers.size(); i++) {
            BillMarker m = markers.get(i);
            if (i > 0) {
                sb.append(',');
            }
            sb.append('{');
            appendJsonField(sb, "movementAt", m.getMovementAt() == null ? null : dateTimeFormat.format(m.getMovementAt()), true);
            appendJsonField(sb, "billNo", m.getDeptBillNo(), false);
            appendJsonField(sb, "billDate", m.getBillDate() == null ? null : dateFormat.format(m.getBillDate()), false);
            appendJsonField(sb, "billTypeAtomic", m.getBillTypeAtomic(), false);
            appendJsonField(sb, "fromDepartment", m.getFromDepartmentName(), false);
            appendJsonField(sb, "toDepartment", m.getToDepartmentName(), false);
            appendJsonField(sb, "porter", m.getPorterName(), false);
            appendJsonField(sb, "batch", m.getBatchLabel(), false);
            appendJsonField(sb, "batchStock", String.valueOf(m.getStockQty()), false);
            appendJsonField(sb, "itemStock", m.getItemStock() == null ? null : String.valueOf(m.getItemStock()), false);
            sb.append('}');
        }
        sb.append(']');
        return sb.toString();
    }

    private void appendJsonField(StringBuilder sb, String name, String value, boolean first) {
        if (!first) {
            sb.append(',');
        }
        appendJsonString(sb, name);
        sb.append(':');
        appendJsonString(sb, value);
    }

    private void appendJsonString(StringBuilder sb, String value) {
        if (value == null || value.trim().isEmpty()) {
            sb.append("\"\"");
            return;
        }
        sb.append('"');
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            switch (c) {
                case '"':
                    sb.append("\\\"");
                    break;
                case '\\':
                    sb.append("\\\\");
                    break;
                case '\b':
                    sb.append("\\b");
                    break;
                case '\f':
                    sb.append("\\f");
                    break;
                case '\n':
                    sb.append("\\n");
                    break;
                case '\r':
                    sb.append("\\r");
                    break;
                case '\t':
                    sb.append("\\t");
                    break;
                case '<':
                    sb.append("\\u003c");
                    break;
                case '>':
                    sb.append("\\u003e");
                    break;
                case '&':
                    sb.append("\\u0026");
                    break;
                case '\'':
                    sb.append("\\u0027");
                    break;
                default:
                    if (c < 0x20) {
                        sb.append(String.format("\\u%04x", (int) c));
                    } else {
                        sb.append(c);
                    }
                    break;
            }
        }
        sb.append('"');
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
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public String getBatchNumberFilter() {
        return batchNumberFilter;
    }

    public void setBatchNumberFilter(String batchNumberFilter) {
        this.batchNumberFilter = batchNumberFilter;
        this.itemBatchIdFilter = null;
    }

    public String getScopeType1() {
        return scopeType1;
    }

    public void setScopeType1(String scopeType1) {
        this.scopeType1 = scopeType1;
    }

    public String getScopeType2() {
        return scopeType2;
    }

    public void setScopeType2(String scopeType2) {
        this.scopeType2 = scopeType2;
    }

    public String getScopeType3() {
        return scopeType3;
    }

    public void setScopeType3(String scopeType3) {
        this.scopeType3 = scopeType3;
    }

    public Department getDepartment1() {
        return department1;
    }

    public void setDepartment1(Department department1) {
        this.department1 = department1;
    }

    public Department getDepartment2() {
        return department2;
    }

    public void setDepartment2(Department department2) {
        this.department2 = department2;
    }

    public Department getDepartment3() {
        return department3;
    }

    public void setDepartment3(Department department3) {
        this.department3 = department3;
    }

    public Staff getStaff1() {
        return staff1;
    }

    public void setStaff1(Staff staff1) {
        this.staff1 = staff1;
    }

    public Staff getStaff2() {
        return staff2;
    }

    public void setStaff2(Staff staff2) {
        this.staff2 = staff2;
    }

    public Staff getStaff3() {
        return staff3;
    }

    public void setStaff3(Staff staff3) {
        this.staff3 = staff3;
    }

    public String getMetric() {
        return metric;
    }

    public void setMetric(String metric) {
        this.metric = metric;
    }

    // getChart1() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    // getChart2() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    // getChart3() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    public String getTooltipData1() {
        return buildTooltipDataJson(markers1);
    }

    public String getTooltipData2() {
        return buildTooltipDataJson(markers2);
    }

    public String getTooltipData3() {
        return buildTooltipDataJson(markers3);
    }

    public List<BillMarker> getMarkers1() {
        return markers1;
    }

    public List<BillMarker> getMarkers2() {
        return markers2;
    }

    public List<BillMarker> getMarkers3() {
        return markers3;
    }

    public String getScopeLabel1() {
        return scopeLabel1;
    }

    public String getScopeLabel2() {
        return scopeLabel2;
    }

    public String getScopeLabel3() {
        return scopeLabel3;
    }

    public boolean isProcessed() {
        return processed;
    }

    public boolean isScope1Selected() {
        return scopeHasSelection(scopeType1, department1, staff1);
    }

    public boolean isScope2Selected() {
        return scopeHasSelection(scopeType2, department2, staff2);
    }

    public boolean isScope3Selected() {
        return scopeHasSelection(scopeType3, department3, staff3);
    }

    public boolean isAnyScopeSelected() {
        return (isScope1Selected() || isScope2Selected()) || isScope3Selected();
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    private static class ScopeResult {
        // TODO(field: ui_component_library_type_not_emitted: model: LineChartModel)
        List<BillMarker> markers;
        String label;
    }

    public static class BillMarker implements Serializable {
        private static final long serialVersionUID = 1L;
        private Long stockHistoryId;
        private Long billId;
        private Long itemBatchId;
        private String deptBillNo;
        private String billType;
        private String billTypeAtomic;
        private Date billDate;
        private String fromDepartmentName;
        private String toDepartmentName;
        private String porterName;
        private Date movementAt;
        private String batchNo;
        private String batchLabel;
        private double stockQty;
        private Double itemStock;
        private double pbiQty;
        private double pbiFreeQty;
        private Double bifdQty;

        public Long getStockHistoryId() {
            return stockHistoryId;
        }

        public void setStockHistoryId(Long stockHistoryId) {
            this.stockHistoryId = stockHistoryId;
        }

        public Long getBillId() {
            return billId;
        }

        public void setBillId(Long billId) {
            this.billId = billId;
        }

        public Long getItemBatchId() {
            return itemBatchId;
        }

        public void setItemBatchId(Long itemBatchId) {
            this.itemBatchId = itemBatchId;
        }

        public String getDeptBillNo() {
            return deptBillNo;
        }

        public void setDeptBillNo(String deptBillNo) {
            this.deptBillNo = deptBillNo;
        }

        public String getBillType() {
            return billType;
        }

        public void setBillType(String billType) {
            this.billType = billType;
        }

        public String getBillTypeAtomic() {
            return billTypeAtomic;
        }

        public void setBillTypeAtomic(String billTypeAtomic) {
            this.billTypeAtomic = billTypeAtomic;
        }

        public Date getBillDate() {
            return billDate;
        }

        public void setBillDate(Date billDate) {
            this.billDate = billDate;
        }

        public String getFromDepartmentName() {
            return fromDepartmentName;
        }

        public void setFromDepartmentName(String fromDepartmentName) {
            this.fromDepartmentName = fromDepartmentName;
        }

        public String getToDepartmentName() {
            return toDepartmentName;
        }

        public void setToDepartmentName(String toDepartmentName) {
            this.toDepartmentName = toDepartmentName;
        }

        public String getPorterName() {
            return porterName;
        }

        public void setPorterName(String porterName) {
            this.porterName = porterName;
        }

        public Date getMovementAt() {
            return movementAt;
        }

        public void setMovementAt(Date movementAt) {
            this.movementAt = movementAt;
        }

        public String getBatchNo() {
            return batchNo;
        }

        public void setBatchNo(String batchNo) {
            this.batchNo = batchNo;
        }

        public String getBatchLabel() {
            return batchLabel;
        }

        public void setBatchLabel(String batchLabel) {
            this.batchLabel = batchLabel;
        }

        public double getStockQty() {
            return stockQty;
        }

        public void setStockQty(double stockQty) {
            this.stockQty = stockQty;
        }

        public Double getItemStock() {
            return itemStock;
        }

        public void setItemStock(Double itemStock) {
            this.itemStock = itemStock;
        }

        public double getPbiQty() {
            return pbiQty;
        }

        public void setPbiQty(double pbiQty) {
            this.pbiQty = pbiQty;
        }

        public double getPbiFreeQty() {
            return pbiFreeQty;
        }

        public void setPbiFreeQty(double pbiFreeQty) {
            this.pbiFreeQty = pbiFreeQty;
        }

        public Double getBifdQty() {
            return bifdQty;
        }

        public void setBifdQty(Double bifdQty) {
            this.bifdQty = bifdQty;
        }
    }
}
