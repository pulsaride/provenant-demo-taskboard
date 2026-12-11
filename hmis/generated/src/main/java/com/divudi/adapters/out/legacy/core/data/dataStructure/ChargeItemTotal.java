package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.inward.PatientRoom;
import java.util.ArrayList;
import java.util.List;

public class ChargeItemTotal {

    private InwardChargeType inwardChargeType;

    private double total = 0;

    private double discount = 0;

    private double chargeTypeDiscount = 0;

    private double netTotal = 0;

    private double adjustedTotal = 0.0;

    private double gross = 0;

    private double margin = 0;

    private double vat = 0;

    private double ownVatItemsAmount = 0;

    private String comments;

    private List<PatientRoom> patientRooms;

    List<BillFee> billFees;

    private List<AdditionalChargeItem> additionalChargeItems;

    public List<AdditionalChargeItem> getAdditionalChargeItems() {
        if (additionalChargeItems == null) {
            additionalChargeItems = new ArrayList<>();
        }
        return additionalChargeItems;
    }

    public void setAdditionalChargeItems(List<AdditionalChargeItem> additionalChargeItems) {
        this.additionalChargeItems = additionalChargeItems;
    }

    public double getOwnVatItemsAmount() {
        return ownVatItemsAmount;
    }

    public void setOwnVatItemsAmount(double ownVatItemsAmount) {
        this.ownVatItemsAmount = ownVatItemsAmount;
    }

    public List<BillFee> getBillFees() {
        return billFees;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public InwardChargeType getInwardChargeType() {
        return inwardChargeType;
    }

    public void setInwardChargeType(InwardChargeType inwardChargeType) {
        this.inwardChargeType = inwardChargeType;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getChargeTypeDiscount() {
        return chargeTypeDiscount;
    }

    public void setChargeTypeDiscount(double chargeTypeDiscount) {
        this.chargeTypeDiscount = chargeTypeDiscount;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getNetTotal() {
        netTotal = (total - discount) - chargeTypeDiscount;
        return netTotal;
    }

    public double getAdjustedTotal() {
        return adjustedTotal;
    }

    public void setAdjustedTotal(double adjustedTotal) {
        this.adjustedTotal = adjustedTotal;
    }

    public double getGross() {
        return gross;
    }

    public void setGross(double gross) {
        this.gross = gross;
    }

    public double getMargin() {
        return margin;
    }

    public void setMargin(double margin) {
        this.margin = margin;
    }

    public double getVat() {
        return vat;
    }

    public void setVat(double vat) {
        this.vat = vat;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public List<PatientRoom> getPatientRooms() {
        if (patientRooms == null) {
            patientRooms = new ArrayList<>();
        }
        return patientRooms;
    }

    public void setPatientRooms(List<PatientRoom> patientRooms) {
        this.patientRooms = patientRooms;
    }

    public static class AdditionalChargeItem {

        public AdditionalChargeItem(String name, double amount) {
            this.name = name;
            this.amount = amount;
        }
        private final String name;
        private final double amount;

        public String getName() {
            return name;
        }

        public double getAmount() {
            return amount;
        }
    }
}
