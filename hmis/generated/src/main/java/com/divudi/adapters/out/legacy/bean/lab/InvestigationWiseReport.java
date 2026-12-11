package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.itextpdf.text.Document;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "investigationWiseReport")
@SessionScope
public class InvestigationWiseReport implements Serializable {

    public InvestigationWiseReport() {
    }

    private static final long serialVersionUID = 1L;

    private static final int MAX_REPORT_ROWS = 10000;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private Department laboratory;

    private Investigation investigation;

    private String visitType;

    private String gender;

    private List<InvestigationWiseRow> reportData;

    public void process() {
        reportData = new ArrayList<>();

        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage(
                    "Please select both From Date and To Date."
            );
            return;
        }

        if (getFromDate().after(getToDate())) {
            JsfUtil.addErrorMessage(
                    "From Date cannot be later than To Date."
            );
            return;
        }

        StringBuilder jpql = new StringBuilder();

        // Only the columns the report shows are selected. Loading whole
        // PatientInvestigation entities pulls 56 to-one associations per row
        // (none of them declare LAZY), which made a month-wide range take
        // minutes; the projection reads the nine displayed values instead.
        jpql.append("select pi.id, pi.createdAt, patient.phn, ")
                .append("person.title, person.name, person.sex, person.dob, ")
                .append("inv.name, b.ipOpOrCc, itemDept.name ")
                .append("from PatientInvestigation pi ")
                .append("join pi.billItem bi ")
                .append("join bi.bill b ")
                .append("left join pi.investigation inv ")
                .append("left join pi.patient patient ")
                .append("left join patient.person person ")
                .append("left join bi.item item ")
                .append("left join item.department itemDept ")
                .append("where pi.retired = false ")
                .append("and bi.retired = false ")
                .append("and b.retired = false ")
                .append("and pi.createdAt between :fromDate and :toDate ");

        Map<String, Object> parameters = new HashMap<>();

        parameters.put("fromDate", getFromDate());
        parameters.put("toDate", getToDate());

        if (institution != null) {
            jpql.append("and b.institution = :institution ");
            parameters.put("institution", institution);
        }

        if (site != null) {
            jpql.append("and b.site = :site ");
            parameters.put("site", site);
        }

        if (department != null) {
            jpql.append("and b.department = :department ");
            parameters.put("department", department);
        }

        /*
         * The laboratory department belongs to the investigation Item.
         */
        if (laboratory != null) {
            jpql.append("and itemDept = :laboratory ");
            parameters.put("laboratory", laboratory);
        }

        if (investigation != null) {
            jpql.append("and pi.investigation = :investigation ");
            parameters.put("investigation", investigation);
        }

        Sex selectedSex = resolveSex(gender);

        if (selectedSex != null) {
            jpql.append("and person.sex = :sex ");
            parameters.put("sex", selectedSex);
        }

        if (!isBlank(visitType)) {
            jpql.append("and upper(b.ipOpOrCc) = :visitType ");
            parameters.put(
                    "visitType",
                    visitType.trim().toUpperCase()
            );
        }

        jpql.append("order by pi.createdAt desc");

        try {
            // One row beyond the cap tells truncation apart from a result that
            // happens to be exactly MAX_REPORT_ROWS long.
            List<Object[]> rows
                    = patientInvestigationFacade.findObjectsArrayByJpql(
                            jpql.toString(),
                            parameters,
                            TemporalType.TIMESTAMP,
                            MAX_REPORT_ROWS + 1
                    );

            if (rows == null) {
                rows = new ArrayList<>();
            }

            boolean truncated = rows.size() > MAX_REPORT_ROWS;

            if (truncated) {
                rows = rows.subList(0, MAX_REPORT_ROWS);
            }

            for (Object[] columns : rows) {
                reportData.add(createReportRow(columns));
            }

            if (reportData.isEmpty()) {
                JsfUtil.addErrorMessage(
                        "No investigation records were found."
                );
            } else if (truncated) {
                JsfUtil.addErrorMessage(
                        "Showing the first " + MAX_REPORT_ROWS
                        + " records only. Narrow the date range or filters"
                        + " to see the rest."
                );
            } else {
                JsfUtil.addSuccessMessage(
                        reportData.size() + " records found."
                );
            }

        } catch (Exception e) {
            // The detail stays in the server log; a query or schema fragment in
            // the growl would leak infrastructure information to the user.
            e.printStackTrace();

            reportData = new ArrayList<>();

            JsfUtil.addErrorMessage(
                    "Error generating the report. Please check the server log."
            );
        }
    }

    public void institutionChanged() {
        site = null;
        department = null;
        laboratory = null;
    }

    public void siteChanged() {
        department = null;
        laboratory = null;
    }

    private InvestigationWiseRow createReportRow(Object[] columns) {
        InvestigationWiseRow row = new InvestigationWiseRow();

        if (columns == null) {
            return row;
        }

        row.setId((Long) columns[0]);
        row.setCreatedAt((Date) columns[1]);
        row.setMrn(safeString((String) columns[2]));

        Title title = (Title) columns[3];
        String name = safeString((String) columns[4]);

        row.setPatientName(
                title == null ? name : (title.getLabel() + " " + name).trim()
        );

        Sex sex = (Sex) columns[5];

        if (sex != null) {
            row.setGender(safeString(sex.getLabel()));
        }

        row.setAge(formatAge((Date) columns[6]));
        row.setInvestigationName(safeString((String) columns[7]));
        row.setVisitType(safeString((String) columns[8]));
        row.setLaboratoryName(safeString((String) columns[9]));

        return row;
    }

    private String formatAge(Date dateOfBirth) {
        if (dateOfBirth == null) {
            return "";
        }
        Person person = new Person();
        person.setDob(dateOfBirth);
        return safeString(person.getAgeAsString());
    }

    private Sex resolveSex(String selectedGender) {
        if (isBlank(selectedGender)) {
            return null;
        }

        for (Sex sex : Sex.values()) {
            if (sex.getLabel().equalsIgnoreCase(selectedGender.trim())) {
                return sex;
            }
        }

        return null;
    }

    public void clear() {
        institution = null;
        site = null;
        department = null;
        laboratory = null;
        investigation = null;
        visitType = null;
        gender = null;
        reportData = new ArrayList<>();
        fromDate = CommonFunctions.getStartOfDay(new Date());
        toDate = CommonFunctions.getEndOfDay(new Date());
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPdf — see lower::lir's module docs");
    }

    private CellStyle createTitleStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        Font font = workbook.createFont();
        font.setBold(true);
        font.setFontHeightInPoints((short) (16));
        style.setFont(font);
        style.setAlignment(HorizontalAlignment.CENTER);
        return style;
    }

    private CellStyle createHeaderStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        Font font = workbook.createFont();
        font.setBold(true);
        style.setFont(font);
        style.setAlignment(HorizontalAlignment.CENTER);
        return style;
    }

    private int createFilterRow(Sheet sheet, int rowIndex, String label, String value) {
        Row row = sheet.createRow(rowIndex);
        Cell labelCell = row.createCell(0);
        labelCell.setCellValue(label);
        Cell valueCell = row.createCell(1);
        valueCell.setCellValue(safeString(value));
        return rowIndex + 1;
    }

    private String formatDate(Date date) {
        if (date == null) {
            return "";
        }
        SimpleDateFormat dateFormat = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");
        return dateFormat.format(date);
    }

    private String safeString(String value) {
        return value == null ? "" : value;
    }

    private boolean isBlank(String value) {
        return (value == null) || value.trim().isEmpty();
    }

    public boolean isReportEmpty() {
        return getReportData().isEmpty();
    }

    public Date getCurrentDate() {
        return new Date();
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

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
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

    public Department getLaboratory() {
        return laboratory;
    }

    public void setLaboratory(Department laboratory) {
        this.laboratory = laboratory;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public List<InvestigationWiseRow> getReportData() {
        if (reportData == null) {
            reportData = new ArrayList<>();
        }
        return reportData;
    }

    public void setReportData(List<InvestigationWiseRow> reportData) {
        this.reportData = reportData;
    }

    public static class InvestigationWiseRow implements Serializable {

        public InvestigationWiseRow() {
        }
        private static final long serialVersionUID = 1L;
        private Long id;
        private String mrn = "";
        private String visitType = "";
        private String laboratoryName = "";
        private String gender = "";
        private String patientName = "";
        private String age = "";
        private String investigationName = "";
        private Date createdAt;

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getMrn() {
            return mrn;
        }

        public void setMrn(String mrn) {
            this.mrn = mrn;
        }

        public String getVisitType() {
            return visitType;
        }

        public void setVisitType(String visitType) {
            this.visitType = visitType;
        }

        public String getLaboratoryName() {
            return laboratoryName;
        }

        public void setLaboratoryName(String laboratoryName) {
            this.laboratoryName = laboratoryName;
        }

        public String getGender() {
            return gender;
        }

        public void setGender(String gender) {
            this.gender = gender;
        }

        public String getPatientName() {
            return patientName;
        }

        public void setPatientName(String patientName) {
            this.patientName = patientName;
        }

        public String getAge() {
            return age;
        }

        public void setAge(String age) {
            this.age = age;
        }

        public String getInvestigationName() {
            return investigationName;
        }

        public void setInvestigationName(String investigationName) {
            this.investigationName = investigationName;
        }

        public Date getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(Date createdAt) {
            this.createdAt = createdAt;
        }
    }
}
