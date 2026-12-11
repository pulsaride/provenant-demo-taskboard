package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;

import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.ReportItem;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import jakarta.persistence.Column;

@Entity
public class FormItemValue implements Serializable {

    public FormItemValue() {
    }

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    Patient patient;

    @ManyToOne
    Person person;

    @ManyToOne
    PatientEncounter patientEncounter;

    @ManyToOne
    ReportItem reportItem;

    @ManyToOne
    PatientReport patientReport;

    String strValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: FormItemValue.lobValue
    private String lobValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: FormItemValue.baImage
    byte[] baImage;

    String fileName;

    String fileType;

    Double doubleValue;

    Long longValue;

    @ManyToOne
    Item item;

    @ManyToOne
    Category category;

    @ManyToOne
    Person referringPerson;

    public String getStrValue() {
        if (strValue != null) {
            strValue = strValue.trim();
        }
        return strValue;
    }

    public void setStrValue(String strValue) {
        this.strValue = strValue;
    }

    public String getLobValue() {
        return lobValue;
    }

    public void setLobValue(String lobValue) {
        this.lobValue = lobValue;
    }

    public byte[] getBaImage() {
        return baImage;
    }

    public void setBaImage(byte[] baImage) {
        this.baImage = baImage;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getFileType() {
        return fileType;
    }

    public void setFileType(String fileType) {
        this.fileType = fileType;
    }

    public Double getDoubleValue() {
        return doubleValue;
    }

    public void setDoubleValue(Double doubleValue) {
        this.doubleValue = doubleValue;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public ReportItem getReportItem() {
        return reportItem;
    }

    public void setReportItem(ReportItem reportItem) {
        this.reportItem = reportItem;
    }

    public Long getLongValue() {
        return longValue;
    }

    public void setLongValue(Long longValue) {
        this.longValue = longValue;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Person getReferringPerson() {
        return referringPerson;
    }

    public void setReferringPerson(Person referringPerson) {
        this.referringPerson = referringPerson;
    }

    public PatientReport getPatientReport() {
        return patientReport;
    }

    public void setPatientReport(PatientReport patientReport) {
        this.patientReport = patientReport;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof FormItemValue)) {
            return false;
        }
        FormItemValue other = (FormItemValue) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        String s = "";
        if (this.doubleValue != null) {
            s = s + this.doubleValue;
        }
        if (this.lobValue != null) {
            s = s + this.lobValue;
        }
        if (this.longValue != null) {
            s = s + this.longValue;
        }
        if (this.strValue != null) {
            s = s + this.strValue;
        }
        return s;
    }
}
