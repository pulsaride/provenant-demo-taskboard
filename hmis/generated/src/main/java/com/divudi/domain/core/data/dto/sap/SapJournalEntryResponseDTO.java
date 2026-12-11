package com.divudi.domain.core.data.dto.sap;

public class SapJournalEntryResponseDTO {

    public SapJournalEntryResponseDTO() {
    }

    private String companyCode;

    private String fiscalYear;

    private String accountingDocument;

    public String getCompanyCode() {
        return companyCode;
    }

    public void setCompanyCode(String companyCode) {
        this.companyCode = companyCode;
    }

    public String getFiscalYear() {
        return fiscalYear;
    }

    public void setFiscalYear(String fiscalYear) {
        this.fiscalYear = fiscalYear;
    }

    public String getAccountingDocument() {
        return accountingDocument;
    }

    public void setAccountingDocument(String accountingDocument) {
        this.accountingDocument = accountingDocument;
    }
}
