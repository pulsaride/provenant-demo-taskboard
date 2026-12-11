package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

public class InstitutionBillEncounter {

    public InstitutionBillEncounter() {
    }

    private Institution institution;

    private String bhtNo;

    private Date dateOfDischarge;

    private Patient patient;

    private Double netTotal;

    private Double gopAmount;

    private Double paidByPatient;

    private Double patientDue;

    private Double patientExcess;

    private Double paidByCompany;

    private Double companyDue;

    private Double companyExcess;

    private PatientEncounter patientEncounter;

    private Double totalPaidByCompanies;

    private Double totalDue;

    private Double patientGopAmount;

    // TODO(body: retention_unresolved_type_name)
    public static List<InstitutionBillEncounter> createInstitutionBillEncounter(Map<PatientEncounter, List<Bill>> patientEncounterBills, String dueType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionBillEncounter — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public static List<InstitutionBillEncounter> createInstitutionBillEncounter(Map<PatientEncounter, List<Bill>> patientEncounterBills, String dueType, String filterBy) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionBillEncounter — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public static List<InstitutionBillEncounter> createInstitutionBillEncounter(Map<PatientEncounter, List<Bill>> patientEncounterBills, String dueType, String filterBy, Institution filteringCreditCompany, PaymentMethod filteringPaymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionBillEncounter — see lower::lir's module docs");
    }

    public static Map<Institution, List<InstitutionBillEncounter>> createInstitutionBillEncounterMap(List<InstitutionBillEncounter> institutionBillEncounters) {
        return institutionBillEncounters.stream()
                .collect(java.util.stream.Collectors.groupingBy(InstitutionBillEncounter::getInstitution));
    }

    public static Map<PatientEncounter, List<InstitutionBillEncounter>> createPatientEncounterBillEncounterMap(List<InstitutionBillEncounter> institutionBillEncounters) {
        return institutionBillEncounters.stream()
                .collect(java.util.stream.Collectors.groupingBy(InstitutionBillEncounter::getPatientEncounter));
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public Date getDateOfDischarge() {
        return dateOfDischarge;
    }

    public void setDateOfDischarge(Date dateOfDischarge) {
        this.dateOfDischarge = dateOfDischarge;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(Double netTotal) {
        this.netTotal = netTotal;
    }

    public Double getGopAmount() {
        return gopAmount;
    }

    public void setGopAmount(Double gopAmount) {
        this.gopAmount = gopAmount;
    }

    public Double getPaidByPatient() {
        return paidByPatient;
    }

    public void setPaidByPatient(Double paidByPatient) {
        this.paidByPatient = paidByPatient;
    }

    public Double getPatientDue() {
        return patientDue;
    }

    public void setPatientDue(Double patientDue) {
        this.patientDue = patientDue;
    }

    public Double getPaidByCompany() {
        return paidByCompany;
    }

    public void setPaidByCompany(Double paidByCompany) {
        this.paidByCompany = paidByCompany;
    }

    public Double getCompanyDue() {
        return companyDue;
    }

    public void setCompanyDue(Double companyDue) {
        this.companyDue = companyDue;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Double getTotalPaidByCompanies() {
        return totalPaidByCompanies;
    }

    public void setTotalPaidByCompanies(Double totalPaidByCompanies) {
        this.totalPaidByCompanies = totalPaidByCompanies;
    }

    public Double getTotalDue() {
        return totalDue;
    }

    public void setTotalDue(Double totalDue) {
        this.totalDue = totalDue;
    }

    public Double getCompanyExcess() {
        return companyExcess;
    }

    public void setCompanyExcess(Double companyExcess) {
        this.companyExcess = companyExcess;
    }

    public Double getPatientExcess() {
        return patientExcess;
    }

    public void setPatientExcess(Double patientExcess) {
        this.patientExcess = patientExcess;
    }

    public Double getPatientGopAmount() {
        return patientGopAmount;
    }

    public void setPatientGopAmount(Double patientGopAmount) {
        this.patientGopAmount = patientGopAmount;
    }
}
