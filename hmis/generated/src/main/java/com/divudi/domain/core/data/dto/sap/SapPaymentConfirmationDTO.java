package com.divudi.domain.core.data.dto.sap;

public class SapPaymentConfirmationDTO {

    public SapPaymentConfirmationDTO() {
    }

    private String sapDocumentNumber;

    private String hmsBillReference;

    private double amount;

    private String currency;

    private String postingDate;

    private String note;

    public String getSapDocumentNumber() {
        return sapDocumentNumber;
    }

    public void setSapDocumentNumber(String sapDocumentNumber) {
        this.sapDocumentNumber = sapDocumentNumber;
    }

    public String getHmsBillReference() {
        return hmsBillReference;
    }

    public void setHmsBillReference(String hmsBillReference) {
        this.hmsBillReference = hmsBillReference;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getPostingDate() {
        return postingDate;
    }

    public void setPostingDate(String postingDate) {
        this.postingDate = postingDate;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }
}
