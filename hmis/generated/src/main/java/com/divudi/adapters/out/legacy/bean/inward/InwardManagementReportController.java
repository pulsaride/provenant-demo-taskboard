package com.divudi.adapters.out.legacy.bean.inward;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;

import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.DepartmentDto;
import com.divudi.core.data.dto.HospitalCensusDetailDto;
import com.divudi.domain.core.data.dto.HospitalCensusSummaryDto;
import com.divudi.core.data.inward.BedStatus;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacilityChargeFacade;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InwardManagementReportController implements Serializable {

    public InwardManagementReportController() {
    }

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private RoomFacilityChargeFacade roomFacilityChargeFacade;

    private Institution institution;

    private Institution site;

    private Department department;

    private Date fromDate;

    private Date toDate;

    private Department ward;

    private String reportType;

    private List<HospitalCensusSummaryDto> hospitalCensusSummaryDtos;

    private List<HospitalCensusDetailDto> hospitalCensusDetailDtos;

    private List<DepartmentDto> departmentList;

    public void createHospitalCensusReport() {
        hospitalCensusSummaryDtos = new ArrayList<>();
        hospitalCensusDetailDtos = new ArrayList<>();

        departmentList = fetchInwardDepartments();
        if (departmentList == null || departmentList.isEmpty()) {
            return;
        }

        // Collect department ids
        List<Long> deptIds = collectDeptIds(departmentList);

        // Query 1 : Bed counts
        Map<Long, Long> bedCountByDept = fetchBedCountsByDept(deptIds);

        // Query 2 : Census metrics
        Map<Long, long[]> metricsByDept = fetchPatientRoomMetrics(deptIds);

        // Build Summary DTOs
        for (DepartmentDto dept : departmentList) {

            long deptId = dept.getId();

            long totalBeds = bedCountByDept.getOrDefault(deptId, 0L);
            long[] m = metricsByDept.getOrDefault(deptId, new long[9]);

            long currentPresent = m[0];
            long previousDaysTotal = m[1];
            long newAdmissions = m[2];
            long transferIn = m[3];
            long transferOut = m[4];
            long normalDischarges = m[5];
            long lama = m[6];
            long deaths = m[7];
            long totalFinalDischarges = m[8];

            long others = Math.max(0, totalFinalDischarges - normalDischarges - lama - deaths);

            HospitalCensusSummaryDto summary = new HospitalCensusSummaryDto();

            summary.setWard(dept.getName());
            summary.setTotalBeds(totalBeds);
            summary.setOpenBeds(totalBeds - currentPresent);
            summary.setPreviousDaysTotal(previousDaysTotal);
            summary.setNewAdmissions(newAdmissions);
            summary.setTransferIn(transferIn);
            summary.setTransferOut(transferOut);
            summary.setMarkedForDischarge(0);
            summary.setNormalDischarges(normalDischarges);
            summary.setLama(lama);
            summary.setDeaths(deaths);
            summary.setOthers(others);
            summary.setTotalPresent(currentPresent);

            if (totalBeds > 0) {
                summary.setBedOccupancyRate((currentPresent * 100.0) / totalBeds);
            } else {
                summary.setBedOccupancyRate(0.0);
            }

            hospitalCensusSummaryDtos.add(summary);
        }

        // Load details ONLY for Detail report
        if (!"Summary".equalsIgnoreCase(reportType)) {
            hospitalCensusDetailDtos = fetchDetailDtos(deptIds);
        }
    }

    private List<DepartmentDto> fetchInwardDepartments() {
        StringBuilder jpql = new StringBuilder().append(" select new com.divudi.core.data.dto.DepartmentDto(d.id, d.name) ").append(" from Department d ").append(" where d.retired = false ").append(" and d.departmentType IN :dt ");
        Map<String, Object> params = new HashMap<>();
        params.put("dt", Arrays.asList(DepartmentType.Inward));
        if (institution != null) {
            jpql.append(" and d.institution = :ins ");
            params.put("ins", institution);
        }
        if (department != null) {
            jpql.append(" and d = :dept ");
            params.put("dept", department);
        }
        if (ward != null) {
            jpql.append(" and d = :ward ");
            params.put("ward", ward);
        }
        jpql.append(" order by d.name ");
        return (List<DepartmentDto>) (departmentFacade.findDTOsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP));
    }

    private Map<Long, Long> fetchBedCountsByDept(List<Long> deptIds) {
        if (deptIds.isEmpty()) {
            return Collections.emptyMap();
        }
        String jpql = "select r.department.id, count(r) "
                + "from RoomFacilityCharge r "
                + "where r.retired = false "
                + "and r.department.id in :deptIds "
                + "group by r.department.id";

        Map<String, Object> params = new HashMap<>();
        params.put("deptIds", deptIds);

        List<?> rows = roomFacilityChargeFacade.findDTOsByJpql(jpql, params);
        Map<Long, Long> result = new HashMap<>();
        for (Object row : rows) {
            Object[] cols = (Object[]) row;
            result.put(((Number) cols[0]).longValue(), ((Number) cols[1]).longValue());
        }
        return result;
    }

    private Map<Long, long[]> fetchPatientRoomMetrics(List<Long> deptIds) {
        if (deptIds == null || deptIds.isEmpty()) {
            return Collections.emptyMap();
        }

        String jpql
                = "select d.id, "
                // 0 Current Present
                + "(select count(pr1) "
                + " from PatientRoom pr1 "
                + " where pr1.retired=false "
                + " and pr1.roomFacilityCharge.department.id=d.id "
                + " and pr1.roomFacilityCharge.room.bedStatus =:bs "
                + " and pr1.admittedAt<=:td "
                + " and (pr1.dischargedAt is null or pr1.dischargedAt>:td)), "
                // 1 Previous Day Total
                + "(select count(pr2) "
                + " from PatientRoom pr2 "
                + " where pr2.retired=false "
                + " and pr2.roomFacilityCharge.department.id=d.id "
                + " and pr2.admittedAt<=:fd "
                + " and (pr2.dischargedAt is null or pr2.dischargedAt>:fd)), "
                // 2 New Admission
                + "(select count(pr3) "
                + " from PatientRoom pr3 "
                + " where pr3.retired=false "
                + " and pr3.roomFacilityCharge.department.id=d.id "
                + " and pr3.previousRoom is null "
                + " and pr3.admittedAt>=:fd "
                + " and pr3.admittedAt<=:td), "
                // 3 Transfer In
                + "(select count(pr4) "
                + " from PatientRoom pr4 "
                + " where pr4.retired=false "
                + " and pr4.roomFacilityCharge.department.id=d.id "
                + " and pr4.previousRoom is not null "
                + " and pr4.admittedAt>=:fd "
                + " and pr4.admittedAt<=:td), "
                // 4 Transfer Out
                + "(select count(pr5) "
                + " from PatientRoom pr5 "
                + " where pr5.retired=false "
                + " and pr5.roomFacilityCharge.department.id=d.id "
                + " and pr5.nextRoom is not null "
                + " and pr5.dischargedAt>=:fd "
                + " and pr5.dischargedAt<=:td), "
                // 5 Normal Discharge
                + "(select count(pr6) "
                + " from PatientRoom pr6 "
                + " left join pr6.patientEncounter pe6 "
                + " left join pe6.dischargeCondition dc6 "
                + " where pr6.retired=false "
                + " and pr6.roomFacilityCharge.department.id=d.id "
                + " and pr6.nextRoom is null "
                + " and pr6.dischargedAt>=:fd "
                + " and pr6.dischargedAt<=:td "
                + " and (dc6 is null "
                + "      or lower(dc6.name) like '%routine%' "
                + "      or lower(dc6.name) like '%normal%')), "
                // 6 LAMA
                + "(select count(pr7) "
                + " from PatientRoom pr7 "
                + " left join pr7.patientEncounter pe7 "
                + " left join pe7.dischargeCondition dc7 "
                + " where pr7.retired=false "
                + " and pr7.roomFacilityCharge.department.id=d.id "
                + " and pr7.nextRoom is null "
                + " and pr7.dischargedAt>=:fd "
                + " and pr7.dischargedAt<=:td "
                + " and dc7 is not null "
                + " and (lower(dc7.name) like '%lama%' "
                + "      or lower(dc7.name) like '%against%')), "
                // 7 Death
                + "(select count(pr8) "
                + " from PatientRoom pr8 "
                + " left join pr8.patientEncounter pe8 "
                + " left join pe8.dischargeCondition dc8 "
                + " where pr8.retired=false "
                + " and pr8.roomFacilityCharge.department.id=d.id "
                + " and pr8.nextRoom is null "
                + " and pr8.dischargedAt>=:fd "
                + " and pr8.dischargedAt<=:td "
                + " and dc8 is not null "
                + " and (lower(dc8.name) like '%death%' "
                + "      or lower(dc8.name) like '%dead%' "
                + "      or lower(dc8.name) like '%died%')), "
                // 8 Total Final Discharge
                + "(select count(pr9) "
                + " from PatientRoom pr9 "
                + " where pr9.retired=false "
                + " and pr9.roomFacilityCharge.department.id=d.id "
                + " and pr9.nextRoom is null "
                + " and pr9.dischargedAt>=:fd "
                + " and pr9.dischargedAt<=:td) "
                + "from Department d "
                + "where d.id in :deptIds";

        Map<String, Object> params = new HashMap<>();
        params.put("deptIds", deptIds);
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bs", BedStatus.Available);

        List<Object[]> rows = (List<Object[]>) departmentFacade.findDTOsByJpql(jpql, params, TemporalType.TIMESTAMP);

        Map<Long, long[]> result = new HashMap<>();

        for (Object[] row : rows) {

            Long deptId = ((Number) row[0]).longValue();

            long[] metrics = new long[9];

            for (int i = 0; i < 9; i++) {
                metrics[i] = row[i + 1] == null ? 0L : ((Number) row[i + 1]).longValue();
            }

            result.put(deptId, metrics);
        }

        return result;
    }

    @SuppressWarnings(value = "unchecked")
    private List<HospitalCensusDetailDto> fetchDetailDtos(List<Long> deptIds) {
        if (deptIds.isEmpty()) {
            return Collections.emptyList();
        }
        String jpql = (((((((((((((((((((((("select new com.divudi.core.data.dto.HospitalCensusDetailDto(" + "  d.name, ") + "  pat.phn, ") + "  per.name, ") + "  per.dob, ") + "  per.sex, ") + "  pe.dateOfAdmission, ") + "  rfc.name, ") + "  pe.discharged, ") + "  conPer.name") + ") ") + "from PatientRoom pr ") + "join pr.roomFacilityCharge rfc ") + "join rfc.department d ") + "join pr.patientEncounter pe ") + "join pe.patient pat ") + "join pat.person per ") + "left join pe.referringConsultant con ") + "left join con.person conPer ") + "where pr.retired = false ") + "and d.id in :deptIds ") + "and pr.admittedAt <= :td ") + "and (pr.dischargedAt is null or pr.dischargedAt > :td) ") + "order by d.name, pat.phn";
        Map<String, Object> params = new HashMap<>();
        params.put("deptIds", deptIds);
        params.put("td", toDate);
        return (List<HospitalCensusDetailDto>) (departmentFacade.findDTOsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    private static List<Long> collectDeptIds(List<DepartmentDto> departments) {
        List<Long> ids = new ArrayList<>(departments.size());
        for (DepartmentDto d : departments) {
            ids.add(d.getId());
        }
        return ids;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createSummaryReportPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSummaryReportPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createDetailReportPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDetailReportPdf — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    private OutputStream prepareResponse(String filename) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareResponse — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addReportTitle(Document document, String titleText) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addReportTitle — see lower::lir's module docs");
    }

    private String formatDate(Date d) {
        return new SimpleDateFormat("yyyy-MM-dd HH:mm").format(d);
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPTable buildSummaryTable() throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSummaryTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPTable buildDetailTable() throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildDetailTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addBodyCell(PdfPTable table, String text, Font font, int align) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBodyCell — see lower::lir's module docs");
    }

    private String nvl(String s) {
        return s != null ? s : "";
    }

    private void addErrorMessage(String msg) {
        UiEffects.current().addMessage(null,
                new FacesMessage(FacesMessage.SEVERITY_ERROR, msg, null));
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

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Department getWard() {
        return ward;
    }

    public void setWard(Department ward) {
        this.ward = ward;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public List<DepartmentDto> getDepartmentList() {
        return departmentList;
    }

    public void setDepartmentList(List<DepartmentDto> departmentList) {
        this.departmentList = departmentList;
    }

    public List<HospitalCensusSummaryDto> getHospitalCensusSummaryDtos() {
        return hospitalCensusSummaryDtos;
    }

    public void setHospitalCensusSummaryDtos(List<HospitalCensusSummaryDto> hospitalCensusSummaryDtos) {
        this.hospitalCensusSummaryDtos = hospitalCensusSummaryDtos;
    }

    public List<HospitalCensusDetailDto> getHospitalCensusDetailDtos() {
        return hospitalCensusDetailDtos;
    }

    public void setHospitalCensusDetailDtos(List<HospitalCensusDetailDto> hospitalCensusDetailDtos) {
        this.hospitalCensusDetailDtos = hospitalCensusDetailDtos;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }
}
