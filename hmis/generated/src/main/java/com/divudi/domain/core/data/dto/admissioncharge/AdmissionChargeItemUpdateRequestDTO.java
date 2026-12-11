package com.divudi.domain.core.data.dto.admissioncharge;

public class AdmissionChargeItemUpdateRequestDTO {

    public AdmissionChargeItemUpdateRequestDTO() {
    }

    private Long itemId;

    private Long admissionTypeId;

    private Boolean clearAdmissionType;

    private String paymentMethod;

    private Boolean clearPaymentMethod;

    private Double price;

    private Double qty;

    private Integer orderNo;

    public boolean isValid() {
        return (((((((itemId != null) || (admissionTypeId != null)) || Boolean.TRUE.equals(clearAdmissionType)) || (paymentMethod != null)) || Boolean.TRUE.equals(clearPaymentMethod)) || (price != null)) || (qty != null)) || (orderNo != null);
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public Long getAdmissionTypeId() {
        return admissionTypeId;
    }

    public void setAdmissionTypeId(Long admissionTypeId) {
        this.admissionTypeId = admissionTypeId;
    }

    public Boolean getClearAdmissionType() {
        return clearAdmissionType;
    }

    public void setClearAdmissionType(Boolean clearAdmissionType) {
        this.clearAdmissionType = clearAdmissionType;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Boolean getClearPaymentMethod() {
        return clearPaymentMethod;
    }

    public void setClearPaymentMethod(Boolean clearPaymentMethod) {
        this.clearPaymentMethod = clearPaymentMethod;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    public Integer getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(Integer orderNo) {
        this.orderNo = orderNo;
    }
}
