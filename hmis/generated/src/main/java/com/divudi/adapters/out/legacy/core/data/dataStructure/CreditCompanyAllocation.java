package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import java.io.Serializable;

public class CreditCompanyAllocation implements Serializable {

    public CreditCompanyAllocation(EncounterCreditCompany ecc, double allocatedAmount) {
        this(ecc.getInstitution(), allocatedAmount);
        this.encounterCreditCompany = ecc;
    }

    public CreditCompanyAllocation(Institution creditCompany, double allocatedAmount) {
        this.creditCompany = creditCompany;
        this.allocatedAmount = allocatedAmount;
    }

    public CreditCompanyAllocation(double allocatedAmount, boolean patientPortion) {
        this.allocatedAmount = allocatedAmount;
        this.patientPortion = patientPortion;
    }

    private static final long serialVersionUID = 1L;

    private EncounterCreditCompany encounterCreditCompany;

    private Institution creditCompany;

    private double allocatedAmount;

    private boolean patientPortion;

    public String getCompanyName() {
        if (patientPortion) {
            return "Patient";
        }
        return creditCompany != null ? creditCompany.getName() : "";
    }

    public boolean isPatientPortion() {
        return patientPortion;
    }

    public void setPatientPortion(boolean patientPortion) {
        this.patientPortion = patientPortion;
    }

    public EncounterCreditCompany getEncounterCreditCompany() {
        return encounterCreditCompany;
    }

    public void setEncounterCreditCompany(EncounterCreditCompany encounterCreditCompany) {
        this.encounterCreditCompany = encounterCreditCompany;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public double getAllocatedAmount() {
        return allocatedAmount;
    }

    public void setAllocatedAmount(double allocatedAmount) {
        this.allocatedAmount = allocatedAmount;
    }
}
