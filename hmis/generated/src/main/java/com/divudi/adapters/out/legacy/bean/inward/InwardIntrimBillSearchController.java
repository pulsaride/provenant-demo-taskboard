package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.dto.InwardIntrimBillSearchDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InwardIntrimBillSearchController implements Serializable {

    private static final int MAX_RESULTS = 50;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillService billService;

    private final InwardSearch inwardSearch;

    private Date fromDate;

    private Date toDate;

    private String billNo;

    private String bhtNo;

    private String patientName;

    private String mrnOrPhn;

    private String patientPhone;

    private String patientIdentityNumber;

    private Staff referringDoctor;

    private String occupation;

    private Institution creditCompany;

    private AdmissionStatus admissionStatus;

    private AdmissionType admissionType;

    private Institution institution;

    private Department department;

    private Institution site;

    private List<InwardIntrimBillSearchDTO> results;

    private Long billId;

    public InwardIntrimBillSearchController(InwardSearch inwardSearch) {
        this.inwardSearch = inwardSearch;
    }

    public void search() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select date");
            return;
        }

        Map<String, Object> params = new HashMap<>();
        String jpql = "SELECT NEW com.divudi.core.data.dto.InwardIntrimBillSearchDTO("
                + "b.id, b.deptId, pe.bhtNo, b.createdAt, b.cancelled, cb.createdAt, cbcp.name, "
                + "bcrp.name, per.name, b.paymentMethod, b.total, cb.comments, rb.comments) "
                + "FROM BilledBill b "
                + "LEFT JOIN b.patientEncounter pe "
                + "LEFT JOIN pe.patient p "
                + "LEFT JOIN p.person per "
                + "LEFT JOIN per.occupation occ "
                + "LEFT JOIN b.creater bcr "
                + "LEFT JOIN bcr.webUserPerson bcrp "
                + "LEFT JOIN b.cancelledBill cb "
                + "LEFT JOIN cb.creater cbc "
                + "LEFT JOIN cbc.webUserPerson cbcp "
                + "LEFT JOIN b.refundedBill rb "
                + "WHERE b.billType = :billType AND b.retired = false "
                + "AND b.createdAt BETWEEN :fromDate AND :toDate ";
        params.put("billType", BillType.InwardIntrimBill);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);

        if (billNo != null && !billNo.trim().isEmpty()) {
            jpql += " AND UPPER(b.deptId) like :billNo ";
            params.put("billNo", "%" + billNo.trim().toUpperCase() + "%");
        }

        if (bhtNo != null && !bhtNo.trim().isEmpty()) {
            jpql += " AND UPPER(pe.bhtNo) like :bhtNo ";
            params.put("bhtNo", "%" + bhtNo.trim().toUpperCase() + "%");
        }

        if (patientName != null && !patientName.trim().isEmpty()) {
            jpql += " AND UPPER(per.name) like :patientName ";
            params.put("patientName", "%" + patientName.trim().toUpperCase() + "%");
        }

        if (mrnOrPhn != null && !mrnOrPhn.trim().isEmpty()) {
            jpql += " AND (p.code = :mrnOrPhn OR p.phn = :mrnOrPhn) ";
            params.put("mrnOrPhn", mrnOrPhn.trim().toUpperCase());
        }

        if (patientPhone != null && !patientPhone.trim().isEmpty()) {
            jpql += " AND UPPER(per.phone) like :patientPhone ";
            params.put("patientPhone", "%" + patientPhone.trim().toUpperCase() + "%");
        }

        if (patientIdentityNumber != null && !patientIdentityNumber.trim().isEmpty()) {
            jpql += " AND UPPER(per.nic) = :nic ";
            params.put("nic", patientIdentityNumber.trim().toUpperCase());
        }

        if (referringDoctor != null) {
            jpql += " AND pe.referringDoctor = :refDoc ";
            params.put("refDoc", referringDoctor);
        }

        if (occupation != null && !occupation.trim().isEmpty()) {
            jpql += " AND UPPER(occ.name) like :occ ";
            params.put("occ", "%" + occupation.trim().toUpperCase() + "%");
        }

        if (creditCompany != null) {
            jpql += " AND pe.creditCompany = :cc ";
            params.put("cc", creditCompany);
        }

        if (admissionStatus != null) {
            switch (admissionStatus) {
                case ADMITTED_BUT_NOT_DISCHARGED:
                    jpql += " AND pe.discharged = :dis ";
                    params.put("dis", false);
                    break;
                case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                    jpql += " AND pe.discharged = :dis AND pe.paymentFinalized = :bf ";
                    params.put("dis", true);
                    params.put("bf", false);
                    break;
                case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                    jpql += " AND pe.discharged = :dis AND pe.paymentFinalized = :bf ";
                    params.put("dis", true);
                    params.put("bf", true);
                    break;
                case ANY_STATUS:
                default:
                    break;
            }
        }

        if (institution != null) {
            jpql += " AND pe.institution = :ins ";
            params.put("ins", institution);
        }

        if (department != null) {
            jpql += " AND pe.department = :dept ";
            params.put("dept", department);
        }

        if (admissionType != null) {
            jpql += " AND pe.admissionType = :at ";
            params.put("at", admissionType);
        }

        jpql += " order by b.createdAt desc ";

        results = (List<InwardIntrimBillSearchDTO>) billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, MAX_RESULTS);
    }

    public String viewInterimBill() {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return null;
        }
        Bill b = billService.reloadBill(billId);
        if (b == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return null;
        }
        if (b.getBillType() != BillType.InwardIntrimBill) {
            JsfUtil.addErrorMessage("Bill not found");
            return null;
        }
        inwardSearch.setBill(b);
        return "/inward/inward_reprint_bill_intrim?faces-redirect=true";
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

    public String getBillNo() {
        return billNo;
    }

    public void setBillNo(String billNo) {
        this.billNo = billNo;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getMrnOrPhn() {
        return mrnOrPhn;
    }

    public void setMrnOrPhn(String mrnOrPhn) {
        this.mrnOrPhn = mrnOrPhn;
    }

    public String getPatientPhone() {
        return patientPhone;
    }

    public void setPatientPhone(String patientPhone) {
        this.patientPhone = patientPhone;
    }

    public String getPatientIdentityNumber() {
        return patientIdentityNumber;
    }

    public void setPatientIdentityNumber(String patientIdentityNumber) {
        this.patientIdentityNumber = patientIdentityNumber;
    }

    public Staff getReferringDoctor() {
        return referringDoctor;
    }

    public void setReferringDoctor(Staff referringDoctor) {
        this.referringDoctor = referringDoctor;
    }

    public String getOccupation() {
        return occupation;
    }

    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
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

    public List<InwardIntrimBillSearchDTO> getResults() {
        return results;
    }

    public void setResults(List<InwardIntrimBillSearchDTO> results) {
        this.results = results;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }
}
