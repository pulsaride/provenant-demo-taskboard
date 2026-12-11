package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.IncomeBundle;
import com.divudi.core.data.IncomeRow;
import com.divudi.core.data.dto.OpdRevenueDashboardDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: bedOccupancyChart: PieChartModel)
// TODO(field: ui_component_library_type_not_emitted: opdRevenueChart: BarChartModel)
// TODO(field: ui_component_library_type_not_emitted: discountChart: BarChartModel)
@Named
@SessionScope
public class InwardReportDashboardController implements Serializable {

    private String reportTemplateFileIndexName;

    private int activeIndex = 0;

    private WebUser loggedUser = null;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private Department discountDept;

    @Autowired
    @Lazy
    private RoomFacade roomFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private BillService billService;

    private Long totalRooms;

    private Long occupiedRooms;

    private Long underConstructionRooms;

    private Long blockedRooms;

    private Long pendingDischargeRooms;

    private List<BedOccupancySummaryDTO> bedOccupancySummary;

    private final List<String> selectionTypesOpdRevenue = List.of("Department Wise", "Site Wise", "Institution Wise");

    private String selectionTypeOpdRevenue;

    private List<OpdRevenueDashboardDTO> opdRevenueDashboardDtos;

    private double totalRevenue;

    private List<OpdRevenueDashboardDTO> discountDashboard;

    private IncomeBundle discountBundle;

    private final String[] colorPalette = {
                            "rgb(255, 99, 132)",
                            "rgb(54, 162, 235)",
                            "rgb(255, 205, 86)",
                            "rgb(75, 192, 192)",
                            "rgb(153, 102, 255)",
                            "rgb(255, 159, 64)",
                            "rgb(201, 203, 207)",
                            "rgb(255, 99, 71)",
                            "rgb(144, 238, 144)",
                            "rgb(173, 216, 230)"
                        };
    // TODO(methods_dropped_legacy_signature: getBedOccupancyChart, getOpdRevenueChart, getDiscountChart)

    public String navigateToBedOccupencyDashboard() {
      activeIndex=1;
      setReportTemplateFileIndexName("/reports/index.xhtml");
      return "/reports/dashboard/bedOccupencyDashboard?faces-redirect=true";
    }

    public String navigateToopdRevenueDashboard() {
      activeIndex=2;
      setReportTemplateFileIndexName("/reports/index.xhtml");
      return "/reports/dashboard/opdRevenueDashboard?faces-redirect=true";
    }

    public String navigateToDiscountDashboard() {
      activeIndex=3;
      setReportTemplateFileIndexName("/reports/index.xhtml");
      return "/reports/dashboard/discountDashboard?faces-redirect=true";
    }

    public String navigateToHRDashboard() {
      activeIndex=4;
      setReportTemplateFileIndexName("/reports/index.xhtml");
      return "/reports/dashboard/hrDashboard?faces-redirect=true";
    }

    private void setReportTemplateFileIndexName(String reportTemplateFileIndexName) {
        this.reportTemplateFileIndexName = reportTemplateFileIndexName;
    }

    public int getActiveIndex() {
        return activeIndex;
    }

    public void setActiveIndex(int activeIndex) {
        this.activeIndex = activeIndex;
    }

    // TODO(body: body_reaches_dropped_member:setBedOccupancyChart)
    public void processBedOccupancy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBedOccupancy — see lower::lir's module docs");
    }

    private void setTotalRooms() {
        String sql = "SELECT COUNT(i) FROM Room i where i.retired=false";
        totalRooms = getRoomFacade().findLongByJpql(sql);
    }

    private void setUnderConstructionRooms() {
        String sql = "SELECT COUNT(i) FROM Room i WHERE i.retired=false AND i.filled=true";
        underConstructionRooms = getRoomFacade().findLongByJpql(sql);
    }

    private void setBlockedRooms() {
        String sql = "SELECT COUNT(r) FROM Room r WHERE r.retired=false AND r.filled=false " + " AND r.bedStatus IS NOT NULL AND r.bedStatus <> com.divudi.core.data.inward.BedStatus.Available";
        blockedRooms = getRoomFacade().findLongByJpql(sql);
    }

    private void setOccupiedRooms() {
        String sql = (((((("SELECT COUNT(DISTINCT pr.roomFacilityCharge.room) FROM PatientRoom pr " + " WHERE pr.retired=false ") + " AND pr.admittedAt <= :toDate ") + " AND (pr.discharged=false OR pr.dischargedAt >= :fromDate) ") + " AND pr.roomFacilityCharge.room.id NOT IN (") + "     SELECT r.id FROM Room r WHERE r.retired=false ") + "     AND (r.filled=true OR (r.bedStatus IS NOT NULL AND r.bedStatus <> com.divudi.core.data.inward.BedStatus.Available))") + " )";
        Map<String, Object> params = new HashMap<>();
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        occupiedRooms = getPatientRoomFacade().findLongByJpql(sql, params, TemporalType.TIMESTAMP);
    }

    private void setPendingDischargeRooms() {
        String sql = ((((((("SELECT COUNT(DISTINCT pr.roomFacilityCharge.room) FROM PatientRoom pr " + " WHERE pr.retired=false ") + " AND pr.admittedAt <= :toDate ") + " AND (pr.discharged=false OR pr.dischargedAt >= :fromDate) ") + " AND pr.patientEncounter.clinicalDischargeDateTime IS NOT NULL ") + " AND pr.roomFacilityCharge.room.id NOT IN (") + "     SELECT r.id FROM Room r WHERE r.retired=false ") + "     AND (r.filled=true OR (r.bedStatus IS NOT NULL AND r.bedStatus <> com.divudi.core.data.inward.BedStatus.Available))") + " )";
        Map<String, Object> params = new HashMap<>();
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        pendingDischargeRooms = getPatientRoomFacade().findLongByJpql(sql, params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_legacy_framework_type)
    private void setBedOccupancyChart() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBedOccupancyChart — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    private void setOpdRevenueChart() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setOpdRevenueChart — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    private void setDiscountChart() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDiscountChart — see lower::lir's module docs");
    }

    public RoomFacade getRoomFacade() {
        return roomFacade;
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    // getBedOccupancyChart() not reproduced: its real signature needs org.primefaces.model.charts.pie.PieChartModel — no equivalent in the target stack.

    // getOpdRevenueChart() not reproduced: its real signature needs org.primefaces.model.charts.bar.BarChartModel — no equivalent in the target stack.

    // getDiscountChart() not reproduced: its real signature needs org.primefaces.model.charts.bar.BarChartModel — no equivalent in the target stack.

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setFromDate(Date d) {
        this.fromDate = d;
    }

    public void setToDate(Date d) {
        this.toDate = d;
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

    public Department getDiscountDept() {
        return discountDept;
    }

    public void setDiscountDept(Department discountDept) {
        this.discountDept = discountDept;
    }

    public List<String> getSelectionTypesOpdRevenue() {
        return selectionTypesOpdRevenue;
    }

    public String getSelectionTypeOpdRevenue() {
        return selectionTypeOpdRevenue;
    }

    public void setSelectionTypeOpdRevenue(String s) {
        this.selectionTypeOpdRevenue = s;
    }

    public IncomeBundle getDiscountBundle() {
        return discountBundle;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public List<OpdRevenueDashboardDTO> getOpdRevenueDashboardDtos() {
        return opdRevenueDashboardDtos;
    }

    public void setOpdRevenueDashboardDtos(List<OpdRevenueDashboardDTO> dtos) {
        this.opdRevenueDashboardDtos = dtos;
    }

    public List<BedOccupancySummaryDTO> getBedOccupancySummary() {
        return bedOccupancySummary;
    }

    public Long getTotalRooms() {
        return totalRooms;
    }

    // TODO(body: retention_legacy_framework_type)
    public void generateOpdIncomeReportDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdIncomeReportDto — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:setDiscountChart)
    public void generateDiscountDashboard() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDiscountDashboard — see lower::lir's module docs");
    }

    private List<BillTypeAtomic> fetchBillTypeAtomicForOpdRevenue() {
        List<BillTypeAtomic> billTypeAtomics = new ArrayList<>();
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_REFUND);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        return billTypeAtomics;
    }

    public List<BillTypeAtomic> getDashboardDiscountBillTypes() {
        List<BillTypeAtomic> billTypeAtomics = getOpdAndPharmacyIncomeBillTypes();
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_PROFESSIONAL_FEE_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_PROFESSIONAL_FEE_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL);
        billTypeAtomics.add(BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL_CANCELLATION);
        return billTypeAtomics;
    }

    public List<BillTypeAtomic> getOpdAndPharmacyIncomeBillTypes() {
        List<BillTypeAtomic> billTypeAtomics = new ArrayList<>();
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_REFUND);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_CANCELLED);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_REFUND);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_WHOLESALE);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_WHOLESALE_PRE);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED);
        billTypeAtomics.add(BillTypeAtomic.PHARMACY_WHOLESALE_REFUND);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN);
        billTypeAtomics.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
        billTypeAtomics.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);
        billTypeAtomics.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE);
        billTypeAtomics.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD);
        billTypeAtomics.add(BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE);
        return billTypeAtomics;
    }

    public static class BedOccupancySummaryDTO {

        public BedOccupancySummaryDTO(String status, Long count) {
            this.status = status;
            this.count = count;
        }
        private String status;
        private Long count;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public Long getCount() {
            return count;
        }

        public void setCount(Long count) {
            this.count = count;
        }
    }
}
