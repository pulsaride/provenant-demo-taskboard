package com.divudi.core.light.common;

public class PrescriptionSummaryReportRow {

    public PrescriptionSummaryReportRow() {
    }

    public PrescriptionSummaryReportRow(String doctorName, Long doctorId, Long prescriptionCount, Double prescriptionValue) {
        this.doctorName = doctorName;
        this.doctorId = doctorId;
        this.prescriptionCount = prescriptionCount;
        this.prescriptionValue = prescriptionValue;
    }

    Integer id;

    String doctorName;

    Long doctorId;

    Long prescriptionCount;

    Double prescriptionValue;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public Long getDoctorId() {
        return doctorId;
    }

    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }

    public Long getPrescriptionCount() {
        return prescriptionCount;
    }

    public void setPrescriptionCount(Long prescriptionCount) {
        this.prescriptionCount = prescriptionCount;
    }

    public Double getPrescriptionValue() {
        return prescriptionValue;
    }

    public void setPrescriptionValue(Double prescriptionValue) {
        this.prescriptionValue = prescriptionValue;
    }
}
