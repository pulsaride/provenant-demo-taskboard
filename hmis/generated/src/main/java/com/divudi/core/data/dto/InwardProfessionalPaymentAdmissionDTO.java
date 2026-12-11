package com.divudi.core.data.dto;

import java.io.Serializable;
import java.util.Date;

public class InwardProfessionalPaymentAdmissionDTO implements Serializable {

    public InwardProfessionalPaymentAdmissionDTO() {
    }

    public InwardProfessionalPaymentAdmissionDTO(Long patientEncounterId, String bhtNo, Date dateOfAdmission, Date dateOfDischarge, String confirmedFinalBillDeptId) {
        this.patientEncounterId = patientEncounterId;
        this.bhtNo = bhtNo;
        this.dateOfAdmission = dateOfAdmission;
        this.dateOfDischarge = dateOfDischarge;
        this.confirmedFinalBillDeptId = confirmedFinalBillDeptId;
    }

    private Long patientEncounterId;

    private String bhtNo;

    private Date dateOfAdmission;

    private Date dateOfDischarge;

    private String confirmedFinalBillDeptId;

    public Long getPatientEncounterId() {
        return patientEncounterId;
    }

    public void setPatientEncounterId(Long patientEncounterId) {
        this.patientEncounterId = patientEncounterId;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public Date getDateOfAdmission() {
        return dateOfAdmission;
    }

    public void setDateOfAdmission(Date dateOfAdmission) {
        this.dateOfAdmission = dateOfAdmission;
    }

    public Date getDateOfDischarge() {
        return dateOfDischarge;
    }

    public void setDateOfDischarge(Date dateOfDischarge) {
        this.dateOfDischarge = dateOfDischarge;
    }

    public String getConfirmedFinalBillDeptId() {
        return confirmedFinalBillDeptId;
    }

    public void setConfirmedFinalBillDeptId(String confirmedFinalBillDeptId) {
        this.confirmedFinalBillDeptId = confirmedFinalBillDeptId;
    }
}
