package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.AdmissionReportDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class AdmissionReportController implements Serializable {

    @Autowired
    @Lazy
    private AdmissionFacade admissionFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = new Date();

    private String dateBasis = "createdAt";

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private Institution site;

    private Department department;

    private Speciality speciality;

    private Staff consultant;

    private List<AdmissionReportDTO> admissions;

    private List<AdmissionReportDTO> admissionsByConsultant;

    public void fillAdmissions() {
        admissions = executeAdmissionQuery(null, null);
    }

    public void fillAdmissionsByConsultant() {
        admissionsByConsultant = executeAdmissionQuery(speciality, consultant);
    }

    private List<AdmissionReportDTO> executeAdmissionQuery(Speciality filterSpeciality, Staff filterConsultant) {
        Map<String, Object> params = new HashMap<>();

        StringBuilder jpql = new StringBuilder(
                "select new com.divudi.core.data.dto.AdmissionReportDTO("
                + "ad.id,"
                + "ad.bhtNo,"
                + "ad.patient.person.name,"
                + "ad.patient.person.mobile,"
                + "ad.patient.person.address,"
                + "ad.dateOfAdmission,"
                + "ad.dateOfDischarge,"
                + "ad.createdAt,"
                + "ad.paymentMethod,"
                + "ad.creditCompany,"
                + "ad.referringConsultant,"
                + "ad.opdDoctor,"
                + "rfc.name,"
                + "ad.discharged,"
                + "ad.paymentFinalized,"
                + "ad.admissionType"
                + ") from Admission ad"
                + " left join ad.currentPatientRoom pr"
                + " left join pr.roomFacilityCharge rfc"
                + " where ad.retired = false");

        // --- date basis ---
        if (fromDate != null && toDate != null) {
            if ("admissionDate".equals(dateBasis)) {
                jpql.append(" and ad.dateOfAdmission between :fromDate and :toDate");
            } else {
                jpql.append(" and ad.createdAt between :fromDate and :toDate");
            }
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }

        // --- admission type ---
        if (admissionType != null) {
            jpql.append(" and ad.admissionType = :admType");
            params.put("admType", admissionType);
        }

        // --- payment method ---
        if (paymentMethod != null) {
            jpql.append(" and ad.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }

        // --- institution ---
        if (institution != null) {
            jpql.append(" and ad.institution = :ins");
            params.put("ins", institution);
        }

        // --- site ---
        if (site != null) {
            jpql.append(" and ad.department.site = :site");
            params.put("site", site);
        }

        // --- department ---
        if (department != null) {
            jpql.append(" and ad.department = :dept");
            params.put("dept", department);
        }

        // --- speciality (consultant report only) ---
        if (filterSpeciality != null) {
            jpql.append(" and ad.referringConsultant.speciality = :sp");
            params.put("sp", filterSpeciality);
        }

        // --- consultant/staff (consultant report only) ---
        if (filterConsultant != null) {
            jpql.append(" and ad.referringConsultant = :cs");
            params.put("cs", filterConsultant);
        }

        jpql.append(" order by ad.createdAt asc");

        List<Object> results = admissionFacade.findObjectByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        List<AdmissionReportDTO> list = new ArrayList<>();
        for (Object o : results) {
            list.add((AdmissionReportDTO) o);
        }
        return list;
    }

    public List<Staff> completeConsultant(String query) {
        Map<String, Object> params = new HashMap<>();
        String jpql;
        if (speciality != null) {
            jpql = ((("select p from Staff p" + " where p.retired = false") + " and (p.person.name like :q or p.code like :q)") + " and p.speciality = :sp") + " order by p.person.name";
            params.put("sp", speciality);
        } else {
            jpql = ((("select p from Staff p" + " where p.retired = false") + " and p.speciality is not null") + " and (p.person.name like :q or p.code like :q)") + " order by p.person.name";
        }
        params.put("q", ("%" + query) + "%");
        return staffFacade.findByJpql(jpql, params, 20);
    }

    public void clearDepartment() {
        department = null;
    }

    public void clearConsultant() {
        consultant = null;
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = new Date();
        dateBasis = "createdAt";
        admissionType = null;
        paymentMethod = null;
        institution = null;
        site = null;
        department = null;
        speciality = null;
        consultant = null;
        admissions = null;
        admissionsByConsultant = null;
    }

    private static Date startOfCurrentMonth() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.DAY_OF_MONTH, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadAdmissionsByConsultantPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAdmissionsByConsultantPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addInfoCell(PdfPTable table, String label, String value, com.lowagie.text.Font labelFont, com.lowagie.text.Font valueFont) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addInfoCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addTableCell(PdfPTable table, String value, com.lowagie.text.Font font, java.awt.Color bgColor, int alignment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addTableCell — see lower::lir's module docs");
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

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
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

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public Staff getConsultant() {
        return consultant;
    }

    public void setConsultant(Staff consultant) {
        this.consultant = consultant;
    }

    public List<AdmissionReportDTO> getAdmissions() {
        return admissions;
    }

    public List<AdmissionReportDTO> getAdmissionsByConsultant() {
        return admissionsByConsultant;
    }
}
