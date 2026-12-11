package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.dto.OtRoomWiseSurgeryCountDTO;
import com.divudi.core.data.dto.SurgeryReportDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayOutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import software.xdev.chartjs.model.charts.BarChart;
import software.xdev.chartjs.model.charts.LineChart;
import software.xdev.chartjs.model.color.RGBAColor;
import software.xdev.chartjs.model.data.BarData;
import software.xdev.chartjs.model.data.LineData;
import software.xdev.chartjs.model.dataset.BarDataset;
import software.xdev.chartjs.model.dataset.LineDataset;
import software.xdev.chartjs.model.options.BarOptions;
import software.xdev.chartjs.model.options.Legend;
import software.xdev.chartjs.model.options.LineOptions;
import software.xdev.chartjs.model.options.Plugins;
import software.xdev.chartjs.model.options.Title;
import software.xdev.chartjs.model.options.elements.Fill;
import software.xdev.chartjs.model.options.scale.Scales;
import software.xdev.chartjs.model.options.scale.cartesian.linear.LinearScaleOptions;
import software.xdev.chartjs.model.options.scale.cartesian.linear.LinearTickOptions;

@Named
@SessionScope
public class SurgeryReportController implements Serializable {

    public SurgeryReportController() {
    }

    @Autowired
    @Lazy
    BillFacade billFacade;

    private Institution institution;

    private Institution site;

    private Department department;

    private Date fromDate;

    private Date toDate;

    private Item procedure;

    private RoomFacilityCharge operationTheatreRoom;

    private List<SurgeryReportDTO> reportList;

    private Date fromYearDate;

    private Date toYearDate;

    private String otRoomChartType;

    private List<OtRoomWiseSurgeryCountDTO> otRoomWiseList;

    private Map<Integer, Long> otRoomMonthlyTotals;

    private long otRoomGrandTotal;

    private String otRoomBarChartModel;

    private String otRoomLineChartModel;

    private String otRoomBarChartImage;

    private String otRoomLineChartImage;

    private int selectedYear;

    private List<Integer> otRoomMonthIndices = new ArrayList<>();

    private Date otRoomReportFromDate;

    private Date otRoomReportToDate;

    private static final String[] REPORT_HEADERS = {
        "SL No.", "MRN", "Patient Name", "Admission Date", "Proposed Surgery",
        "OT Room", "Ward", "Surgeon", "OT Status", "Consultant"
    };

    private static final String[] MONTH_SHORT_LABELS = {
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    };

    private static final String[] CHART_COLORS = {
        "75, 192, 192", "255, 99, 132", "54, 162, 235", "255, 206, 86",
        "153, 102, 255", "255, 159, 64", "199, 199, 199", "83, 102, 255",
        "255, 99, 255", "99, 255, 132", "220, 20, 60", "65, 105, 225"
    };

    public void processSurgeryStatusReport() {
        reportList = new ArrayList<>();
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select both From and To dates.");
            return;
        }
        if (fromDate.after(toDate)) {
            JsfUtil.addErrorMessage("From Date cannot be after To Date.");
            return;
        }

        StringBuilder queryBody = new StringBuilder();
        queryBody.append(" from Bill b ")
                .append(" join b.procedure p ")
                .append(" join p.item i ")
                .append(" join b.patientEncounter pe ")
                .append(" join pe.patient pat ")
                .append(" join pat.person pp ")
                .append(" left join pe.currentPatientRoom cpr ")
                .append(" left join cpr.roomFacilityCharge rfc ")
                .append(" left join b.staff st ")
                .append(" left join st.person stp ")
                .append(" left join pe.referringConsultant rc ")
                .append(" left join rc.person rcp ")
                .append(" join b.department d ")
                .append(" where b.retired = false ")
                .append(" and b.cancelled = false ")
                .append(" and b.billType = :bt ")
                .append(" and b.createdAt between :fd and :td ");

        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.SurgeryBill);
        params.put("fd", fromDate);
        params.put("td", toDate);

        if (institution != null) {
            queryBody.append(" and b.institution = :inst ");
            params.put("inst", institution);
        }
        if (department != null) {
            queryBody.append(" and d = :dept ");
            params.put("dept", department);
        }
        if (site != null) {
            queryBody.append(" and d.site = :site ");
            params.put("site", site);
        }
        if (procedure != null) {
            queryBody.append(" and i = :proc ");
            params.put("proc", procedure);
        }
        // Match the theatre room against this surgery's own transfer requests.
        // Admission-level requests (no surgery bill) count only when the surgery
        // has none of its own, as in attachOtStatuses. Matching any request on
        // the admission returned the patient's other surgeries done in another
        // theatre (issue #24532).
        if (operationTheatreRoom != null) {
            queryBody.append(" and ( exists ( ")
                    .append("     select 1 from PatientTransferRequest otr ")
                    .append("     where otr.retired = false ")
                    .append("     and otr.surgeryBill.id = b.id ")
                    .append("     and otr.toRoomFacilityCharge = :otRoom ) ")
                    .append("   or ( exists ( ")
                    .append("     select 1 from PatientTransferRequest otra ")
                    .append("     where otra.retired = false ")
                    .append("     and otra.surgeryBill is null ")
                    .append("     and otra.admission.id = pe.id ")
                    .append("     and otra.toRoomFacilityCharge = :otRoom ) ")
                    .append("   and not exists ( ")
                    .append("     select 1 from PatientTransferRequest otrb ")
                    .append("     where otrb.retired = false ")
                    .append("     and otrb.surgeryBill.id = b.id ) ) ) ");
            params.put("otRoom", operationTheatreRoom);
        }

        StringBuilder jpql = new StringBuilder();
        jpql.append(" select new com.divudi.core.data.dto.SurgeryReportDTO( ")
                .append("   b.id, pat.phn, pp.name, pe.dateOfAdmission, i.name, ")
                .append("   rfc.department.name, rfc.name, stp.name, rcp.title, rcp.name, pe.id, p.id, stp.title ")
                .append(" ) ")
                .append(queryBody)
                .append(" order by i.name ");

        reportList = (List<SurgeryReportDTO>) billFacade.findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP, 1000);

        if (reportList.size() == 1000) {
            JsfUtil.addErrorMessage("Report may be incomplete because results were limited to 1,000 records.");
        }

        if (reportList.isEmpty()) {
            return;
        }

        Set<Long> billIds = new HashSet<>();
        Set<Long> encounterIds = new HashSet<>();
        Set<Long> procedureIds = new HashSet<>();
        for (SurgeryReportDTO r : reportList) {
            if (r.getBillId() != null) {
                billIds.add(r.getBillId());
            }
            if (r.getPatientEncounterId() != null) {
                encounterIds.add(r.getPatientEncounterId());
            }
            if (r.getProcedureId() != null) {
                procedureIds.add(r.getProcedureId());
            }
        }

        attachOtStatuses(reportList, billIds, encounterIds);
        attachSurgeons(reportList, procedureIds);
    }

    private void attachSurgeons(List<SurgeryReportDTO> rows, Set<Long> procedureIds) {
        if (rows.isEmpty() || procedureIds.isEmpty()) {
            return;
        }

        // Cancelling a professional fee bill (InwardSearch) only flags the bill as
        // cancelled; its EncounterComponent rows stay retired = false. So the
        // professional fee bill's own cancelled/retired flags are fetched too and
        // those doctors are dropped below (issue #24532).
        String jpql = "SELECT pe.id, ce.id, ec.patientEncounterComponentType, "
                + " stp.title, stp.name, bfstp.title, bfstp.name, pb.cancelled, pb.retired "
                + " FROM EncounterComponent ec "
                + " LEFT JOIN ec.patientEncounter pe "
                + " LEFT JOIN ec.childEncounter ce "
                + " LEFT JOIN ec.staff st "
                + " LEFT JOIN st.person stp "
                + " LEFT JOIN ec.billFee bf "
                + " LEFT JOIN bf.staff bfst "
                + " LEFT JOIN bfst.person bfstp "
                + " LEFT JOIN ec.billItem bi "
                + " LEFT JOIN bi.bill pb "
                + " WHERE (pe.id IN :procIds OR ce.id IN :procIds) "
                + " AND ec.retired = false "
                + " AND ec.patientEncounterComponentType IN :types "
                + " ORDER BY ec.orderNo ";

        Map<String, Object> p = new HashMap<>();
        p.put("procIds", procedureIds);
        p.put("types", java.util.Arrays.asList(
                com.divudi.core.data.inward.PatientEncounterComponentType.Performed_By,
                com.divudi.core.data.inward.PatientEncounterComponentType.Assisted_by));

        List<Object[]> docRows = billFacade.findAggregates(jpql, p, TemporalType.TIMESTAMP);

        Map<Long, List<String>> doctorsByProcedure = new HashMap<>();
        // Procedures whose only professional fees were cancelled. Their surgeon
        // must be cleared, not left at the b.staff fallback, because adding a
        // Performed_By fee also set the surgery bill's staff to that doctor.
        Set<Long> proceduresWithCancelledFees = new HashSet<>();

        for (Object[] row : docRows) {
            Long peId = (Long) row[0];
            Long ceId = (Long) row[1];
            if (Boolean.TRUE.equals(row[7]) || Boolean.TRUE.equals(row[8])) {
                if (peId != null) {
                    proceduresWithCancelledFees.add(peId);
                }
                if (ceId != null) {
                    proceduresWithCancelledFees.add(ceId);
                }
                continue;
            }
            com.divudi.core.data.inward.PatientEncounterComponentType type
                    = (com.divudi.core.data.inward.PatientEncounterComponentType) row[2];

            com.divudi.core.data.Title staffTitle1 = (com.divudi.core.data.Title) row[3];
            String staffName1 = (String) row[4];
            com.divudi.core.data.Title staffTitle2 = (com.divudi.core.data.Title) row[5];
            String staffName2 = (String) row[6];

            String nameToUse = (staffName1 != null && !staffName1.trim().isEmpty())
                    ? staffName1.trim()
                    : (staffName2 != null ? staffName2.trim() : null);

            if (nameToUse == null || nameToUse.isEmpty()) {
                continue;
            }

            com.divudi.core.data.Title titleToUse = staffTitle1 != null ? staffTitle1 : staffTitle2;

            StringBuilder fullName = new StringBuilder();
            if (titleToUse != null) {
                fullName.append(titleToUse.toString()).append(" ");
            }
            fullName.append(nameToUse);
            if (type == com.divudi.core.data.inward.PatientEncounterComponentType.Assisted_by) {
                fullName.append(" (Assisted)");
            }
            String finalName = fullName.toString().trim();

            if (peId != null) {
                doctorsByProcedure.computeIfAbsent(peId, k -> new ArrayList<>()).add(finalName);
            }
            if (ceId != null && !ceId.equals(peId)) {
                doctorsByProcedure.computeIfAbsent(ceId, k -> new ArrayList<>()).add(finalName);
            }
        }

        for (SurgeryReportDTO r : rows) {
            List<String> docs = doctorsByProcedure.get(r.getProcedureId());
            if (docs != null && !docs.isEmpty()) {
                r.setSurgeonName(docs.stream().distinct().collect(Collectors.joining(", ")));
            } else if (proceduresWithCancelledFees.contains(r.getProcedureId())) {
                r.setSurgeonName(null);
            }
        }
    }

    private void attachOtStatuses(List<SurgeryReportDTO> rows, Set<Long> billIds, Set<Long> encounterIds) {
        if (rows.isEmpty() || (billIds.isEmpty() && encounterIds.isEmpty())) {
            return;
        }

        String jpql = " select str.admission.id, str.surgeryBill.id, str.theatreOccupancyStatus, str.toRoomFacilityCharge.name "
                + " from PatientTransferRequest str "
                + " where str.retired = false "
                + " and str.theatreOccupancyStatus is not null "
                + " and (str.admission.id in :encIds or str.surgeryBill.id in :billIds) "
                + " order by str.createdAt asc"; // ascending + overwrite below => latest status wins

        Map<String, Object> p = new HashMap<>();
        p.put("encIds", encounterIds.isEmpty() ? java.util.Collections.singleton(-1L) : encounterIds);
        p.put("billIds", billIds.isEmpty() ? java.util.Collections.singleton(-1L) : billIds);

        List<Object[]> statusRows = billFacade.findAggregates(jpql, p, TemporalType.TIMESTAMP);

        Map<Long, String> statusByEncounter = new HashMap<>();
        Map<Long, String> statusByBill = new HashMap<>();
        Map<Long, String> otRoomByBill = new HashMap<>();
        Map<Long, String> otRoomByEncounter = new HashMap<>();

        for (Object[] row : statusRows) {
            Long encounterId = (Long) row[0];
            Long billId = (Long) row[1];
            Object statusObj = row[2];
            String otRoom = (String) row[3];
            String status = statusObj != null ? statusObj.toString() : "";

            if (billId != null) {
                statusByBill.put(billId, status);
                if (otRoom != null) {
                    otRoomByBill.put(billId, otRoom);
                }
            }
            if (encounterId != null) {
                statusByEncounter.put(encounterId, status);
                if (otRoom != null) {
                    otRoomByEncounter.put(encounterId, otRoom);
                }
            }
        }

        for (SurgeryReportDTO r : rows) {
            String status = statusByBill.get(r.getBillId());
            if (status == null) {
                status = statusByEncounter.get(r.getPatientEncounterId());
            }
            r.setOtStatus(status != null ? status : "-");

            String room = otRoomByBill.get(r.getBillId());
            if (room == null) {
                room = otRoomByEncounter.get(r.getPatientEncounterId());
            }
            r.setOtRoomName(room != null ? room : "-");
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadExcelReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadExcelReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:streamToResponse)
    public void downloadPdfReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPdfReport — see lower::lir's module docs");
    }

    private void addCell(PdfPTable table, String value, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(value == null ? "" : value, font));
        cell.setPadding(3);
        table.addCell(cell);
    }

    private String nullSafe(String s) {
        return s == null ? "" : s;
    }

    private String titledName(com.divudi.core.data.Title title, String name) {
        if (name == null || name.trim().isEmpty()) {
            return "";
        }
        return title != null ? title.getLabel().trim() + " " + name.trim() : name.trim();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    private void streamToResponse(byte[] data, String fileName, String contentType) throws java.io.IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamToResponse — see lower::lir's module docs");
    }

    public void processOtRoomWiseSurgeryCountReport() {
        otRoomWiseList = new ArrayList<>();
        otRoomMonthlyTotals = new HashMap<>();
        otRoomGrandTotal = 0;
        otRoomBarChartModel = null;
        otRoomLineChartModel = null;
        otRoomMonthIndices = new ArrayList<>();
        otRoomReportFromDate = null;
        otRoomReportToDate = null;

        if (fromYearDate == null || toYearDate == null) {
            JsfUtil.addErrorMessage("Please select both From and To dates.");
            return;
        }
        if (fromYearDate.after(toYearDate)) {
            JsfUtil.addErrorMessage("From Date cannot be after To Date.");
            return;
        }

        Calendar from = Calendar.getInstance();
        from.setTime(fromYearDate);
        Calendar to = Calendar.getInstance();
        to.setTime(toYearDate);

        if (from.get(Calendar.YEAR) != to.get(Calendar.YEAR)) {
            JsfUtil.addErrorMessage(
                    "Please select a date range within a single calendar year. "
                    + "Monthly totals are grouped by month only, so a "
                    + "multi-year range would merge counts from different years.");
            return;
        }

        for (int m = from.get(Calendar.MONTH); m <= to.get(Calendar.MONTH); m++) {
            otRoomMonthIndices.add(m);
        }
        otRoomReportFromDate = fromYearDate;
        otRoomReportToDate = toYearDate;

        Map<String, Object> params = new HashMap<>();
        String jpql = buildOtRoomWiseJpql(params);

        List<Object[]> results = billFacade.findObjectArrayByJpql(
                jpql, params, TemporalType.TIMESTAMP);

        if (results == null || results.isEmpty()) {
            JsfUtil.addErrorMessage("No surgery records found for the selected period.");
            return;
        }

        aggregateOtRoomResults(results);

        if (otRoomChartType != null && !otRoomChartType.isEmpty()) {
            createOtRoomChartModels();
        }
    }

    private String buildOtRoomWiseJpql(Map<String, Object> params) {
        StringBuilder jpql = new StringBuilder();
        jpql.append(" select rfc.name, rfc.id, ")
                .append(" function('MONTH', ptr.createdAt), ")
                .append(" count(ptr) ")
                .append(" from PatientTransferRequest ptr ")
                .append(" join ptr.toRoomFacilityCharge rfc ")
                .append(" where ptr.retired = false ")
                .append(" and rfc.department.departmentType = :deptType ")
                .append(" and ptr.createdAt between :fd and :td ");

        params.put("deptType", DepartmentType.Theatre);
        params.put("fd", fromYearDate);
        params.put("td", toYearDate);

        jpql.append(" group by rfc.name, rfc.id, ")
                .append(" function('MONTH', ptr.createdAt) ")
                .append(" order by rfc.name ");

        return jpql.toString();
    }

    private void aggregateOtRoomResults(List<Object[]> results) {
        // Use LinkedHashMap to preserve insertion order (alphabetical from ORDER BY)
        Map<Long, OtRoomWiseSurgeryCountDTO> roomMap = new LinkedHashMap<>();

        for (Object[] row : results) {
            String roomName = (String) row[0];
            Long roomId = ((Number) row[1]).longValue();
            int month = ((Number) row[2]).intValue();
            long count = ((Number) row[3]).longValue();
            int monthIndex = month - 1; // JPQL MONTH() returns 1-12

            if (monthIndex < 0 || monthIndex >= 12) {
                continue;
            }

            OtRoomWiseSurgeryCountDTO dto = roomMap.get(roomId);
            if (dto == null) {
                dto = new OtRoomWiseSurgeryCountDTO(roomName, roomId);
                roomMap.put(roomId, dto);
            }
            dto.addCount(monthIndex, count);

            otRoomMonthlyTotals.merge(monthIndex, count, Long::sum);
            otRoomGrandTotal += count;
        }

        otRoomWiseList = new ArrayList<>(roomMap.values());
    }

    private void createOtRoomChartModels() {
        if (otRoomWiseList == null || otRoomWiseList.isEmpty()) {
            otRoomBarChartModel = null;
            otRoomLineChartModel = null;
            return;
        }
        createOtRoomBarChart();
        createOtRoomLineChart();
    }

    private void createOtRoomBarChart() {
        if (otRoomWiseList == null || otRoomWiseList.isEmpty()) {
            otRoomBarChartModel = null;
            return;
        }

        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels(getOtRoomMonthLabelsForChart());

        int colorIndex = 0;
        for (OtRoomWiseSurgeryCountDTO dto : otRoomWiseList) {
            int[] rgb = parseRgb(CHART_COLORS[colorIndex % CHART_COLORS.length]);

            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getRoomName())
                    .setBackgroundColor(toRgba(rgb, 0.7))
                    .setBorderColor(toRgba(rgb, 1))
                    .setBorderWidth(1);

            for (int m : otRoomMonthIndices) {
                dataset.addData(dto.getCount(m));
            }
            barData.addDataset(dataset);
            colorIndex++;
        }

        barChart.setData(barData);

        BarOptions barOptionsObj = new BarOptions();
        barOptionsObj.setPlugins(buildOtRoomChartPlugins());
        barOptionsObj.setScales(buildOtRoomChartScales());
        barChart.setOptions(barOptionsObj);

        otRoomBarChartModel = barChart.toJson();
    }

    private void createOtRoomLineChart() {
        if (otRoomWiseList == null || otRoomWiseList.isEmpty()) {
            otRoomLineChartModel = null;
            return;
        }

        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels(getOtRoomMonthLabelsForChart());

        int colorIndex = 0;
        for (OtRoomWiseSurgeryCountDTO dto : otRoomWiseList) {
            int[] rgb = parseRgb(CHART_COLORS[colorIndex % CHART_COLORS.length]);

            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getRoomName())
                    .setBorderColor(toRgba(rgb, 1))
                    .setFill(new Fill(false))
                    .setTension(0.4f);

            for (int m : otRoomMonthIndices) {
                dataset.addData(dto.getCount(m));
            }
            lineData.addDataset(dataset);
            colorIndex++;
        }

        lineChart.setData(lineData);

        LineOptions lineOptionsObj = new LineOptions();
        lineOptionsObj.setPlugins(buildOtRoomChartPlugins());
        lineOptionsObj.setScales(buildOtRoomChartScales());
        lineChart.setOptions(lineOptionsObj);

        otRoomLineChartModel = lineChart.toJson();
    }

    private String[] getOtRoomMonthLabelsForChart() {
        String[] labels = new String[otRoomMonthIndices.size()];
        for (int i = 0; i < otRoomMonthIndices.size(); i++) {
            labels[i] = MONTH_SHORT_LABELS[otRoomMonthIndices.get(i)];
        }
        return labels;
    }

    private Plugins buildOtRoomChartPlugins() {
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true)
                .setText("OT Room Wise Surgery Count - Year " + getOtRoomSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        return plugins;
    }

    private Scales buildOtRoomChartScales() {
        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(1)));
        return scales;
    }

    public int getOtRoomSelectedYear() {
        Calendar cal = Calendar.getInstance();
        if (otRoomReportFromDate != null) {
            cal.setTime(otRoomReportFromDate);
        } else {
            if (fromYearDate != null) {
                cal.setTime(fromYearDate);
            }
        }
        return cal.get(Calendar.YEAR);
    }

    public List<Integer> getOtRoomMonthIndices() {
        return otRoomMonthIndices;
    }

    public boolean isOtRoomMonthShown(int monthIndex) {
        return otRoomMonthIndices.contains(monthIndex);
    }

    public String getOtRoomMonthLabel(int monthIndex) {
        if (monthIndex < 0 || monthIndex >= MONTH_SHORT_LABELS.length) {
            return "";
        }
        return MONTH_SHORT_LABELS[monthIndex];
    }

    public String getOtRoomPeriodLabel() {
        if ((otRoomReportFromDate == null) || (otRoomReportToDate == null)) {
            return "";
        }
        SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");
        return (sdf.format(otRoomReportFromDate) + " - ") + sdf.format(otRoomReportToDate);
    }

    private int[] parseRgb(String csv) {
        String[] parts = csv.split(",");
        return new int[]{
            Integer.parseInt(parts[0].trim()),
            Integer.parseInt(parts[1].trim()),
            Integer.parseInt(parts[2].trim())
        };
    }

    private RGBAColor toRgba(int[] rgb, double alpha) {
        return new RGBAColor(rgb[0], rgb[1], rgb[2], alpha);
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadOtRoomWiseExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadOtRoomWiseExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void downloadOtRoomWisePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadOtRoomWisePdf — see lower::lir's module docs");
    }

    private void addCell(PdfPTable table, String value, Font font, java.awt.Color bgColor) {
        PdfPCell cell = new PdfPCell(new Phrase(value == null ? "" : value, font));
        cell.setPadding(3);
        if (bgColor != null) {
            cell.setBackgroundColor(bgColor);
        }
        table.addCell(cell);
    }

    public List<SurgeryReportDTO> getReportList() {
        return reportList;
    }

    public void setReportList(List<SurgeryReportDTO> reportList) {
        this.reportList = reportList;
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

    public com.divudi.core.entity.Item getProcedure() {
        return procedure;
    }

    public void setProcedure(Item procedure) {
        this.procedure = procedure;
    }

    public RoomFacilityCharge getOperationTheatreRoom() {
        return operationTheatreRoom;
    }

    public void setOperationTheatreRoom(RoomFacilityCharge operationTheatreRoom) {
        this.operationTheatreRoom = operationTheatreRoom;
    }

    public Date getFromYearDate() {
        if (fromYearDate == null) {
            Calendar cal = Calendar.getInstance();
            cal.set(Calendar.MONTH, Calendar.JANUARY);
            cal.set(Calendar.DAY_OF_MONTH, 1);
            cal.set(Calendar.HOUR_OF_DAY, 0);
            cal.set(Calendar.MINUTE, 0);
            cal.set(Calendar.SECOND, 0);
            cal.set(Calendar.MILLISECOND, 0);
            fromYearDate = cal.getTime();
        }
        return fromYearDate;
    }

    public void setFromYearDate(Date fromYearDate) {
        this.fromYearDate = fromYearDate;
    }

    public Date getToYearDate() {
        if (toYearDate == null) {
            Calendar cal = Calendar.getInstance();
            cal.set(Calendar.MONTH, Calendar.DECEMBER);
            cal.set(Calendar.DAY_OF_MONTH, 31);
            cal.set(Calendar.HOUR_OF_DAY, 23);
            cal.set(Calendar.MINUTE, 59);
            cal.set(Calendar.SECOND, 59);
            cal.set(Calendar.MILLISECOND, 999);
            toYearDate = cal.getTime();
        }
        return toYearDate;
    }

    public void setToYearDate(Date toYearDate) {
        this.toYearDate = toYearDate;
    }

    public String getOtRoomChartType() {
        return otRoomChartType;
    }

    public void setOtRoomChartType(String otRoomChartType) {
        this.otRoomChartType = otRoomChartType;
    }

    public List<OtRoomWiseSurgeryCountDTO> getOtRoomWiseList() {
        return otRoomWiseList;
    }

    public void setOtRoomWiseList(List<OtRoomWiseSurgeryCountDTO> otRoomWiseList) {
        this.otRoomWiseList = otRoomWiseList;
    }

    public Map<Integer, Long> getOtRoomMonthlyTotals() {
        return otRoomMonthlyTotals;
    }

    public void setOtRoomMonthlyTotals(Map<Integer, Long> otRoomMonthlyTotals) {
        this.otRoomMonthlyTotals = otRoomMonthlyTotals;
    }

    public long getOtRoomGrandTotal() {
        return otRoomGrandTotal;
    }

    public void setOtRoomGrandTotal(long otRoomGrandTotal) {
        this.otRoomGrandTotal = otRoomGrandTotal;
    }

    public String getOtRoomBarChartModel() {
        return otRoomBarChartModel;
    }

    public void setOtRoomBarChartModel(String otRoomBarChartModel) {
        this.otRoomBarChartModel = otRoomBarChartModel;
    }

    public String getOtRoomLineChartModel() {
        return otRoomLineChartModel;
    }

    public void setOtRoomLineChartModel(String otRoomLineChartModel) {
        this.otRoomLineChartModel = otRoomLineChartModel;
    }

    public long getOtRoomMonthlyTotal(int monthIndex) {
        if (otRoomMonthlyTotals == null) {
            return 0;
        }
        return otRoomMonthlyTotals.getOrDefault(monthIndex, 0L);
    }

    public String getOtRoomBarChartImage() {
        return otRoomBarChartImage;
    }

    public void setOtRoomBarChartImage(String otRoomBarChartImage) {
        this.otRoomBarChartImage = otRoomBarChartImage;
    }

    public String getOtRoomLineChartImage() {
        return otRoomLineChartImage;
    }

    public void setOtRoomLineChartImage(String otRoomLineChartImage) {
        this.otRoomLineChartImage = otRoomLineChartImage;
    }

    public int getSelectedYear() {
        Calendar cal = Calendar.getInstance();
        if (fromYearDate != null) {
            cal.setTime(fromYearDate);
        }
        return cal.get(Calendar.YEAR);
    }

    public void setSelectedYear(int selectedYear) {
        this.selectedYear = selectedYear;
    }
}
