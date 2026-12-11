package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class InwardProfessionalPaymentAdmissionGroupDTO implements Serializable {

    public InwardProfessionalPaymentAdmissionGroupDTO() {
    }

    private String bhtNo;

    private Date dateOfAdmission;

    private Date dateOfDischarge;

    private String firstFinalBillNo;

    private List<InwardProfessionalPaymentReportRowDTO> detailRows = new ArrayList<>();

    private List<InwardProfessionalPaymentDetailRowDTO> detailedRows = new ArrayList<>();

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

    public String getFirstFinalBillNo() {
        return firstFinalBillNo;
    }

    public void setFirstFinalBillNo(String firstFinalBillNo) {
        this.firstFinalBillNo = firstFinalBillNo;
    }

    public List<InwardProfessionalPaymentReportRowDTO> getDetailRows() {
        return detailRows;
    }

    public void setDetailRows(List<InwardProfessionalPaymentReportRowDTO> detailRows) {
        this.detailRows = detailRows;
    }

    public List<InwardProfessionalPaymentDetailRowDTO> getDetailedRows() {
        return detailedRows;
    }

    public void setDetailedRows(List<InwardProfessionalPaymentDetailRowDTO> detailedRows) {
        this.detailedRows = detailedRows;
    }

    public int getSummaryAdmissionRowSpan() {
        return detailRows == null || detailRows.isEmpty() ? 1 : detailRows.size();
    }

    public int getDetailedAdmissionRowSpan() {
        if (detailedRows == null || detailedRows.isEmpty()) {
            return 1;
        }
        int total = 0;
        for (InwardProfessionalPaymentDetailRowDTO detail : detailedRows) {
            total += detail.getBlockRowSpan();
        }
        return total;
    }
}
