package com.divudi.domain.core.data.dto.pricing;

public class CollectingCentreFeeCreateRequestDTO {

    public CollectingCentreFeeCreateRequestDTO() {
    }

    private Long collectingCentreId;

    private Long itemId;

    private String name;

    private String feeType;

    private Double fee;

    private Double ffee;

    private boolean discountAllowed;

    private Long institutionId;

    private Long departmentId;

    private Long specialityId;

    private Long staffId;

    public boolean isValid() {
        return collectingCentreId != null
                && itemId != null
                && name != null && !name.trim().isEmpty()
                && feeType != null && !feeType.trim().isEmpty()
                && fee != null;
    }

    public Long getCollectingCentreId() {
        return collectingCentreId;
    }

    public void setCollectingCentreId(Long collectingCentreId) {
        this.collectingCentreId = collectingCentreId;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getFeeType() {
        return feeType;
    }

    public void setFeeType(String feeType) {
        this.feeType = feeType;
    }

    public Double getFee() {
        return fee;
    }

    public void setFee(Double fee) {
        this.fee = fee;
    }

    public Double getFfee() {
        return ffee;
    }

    public void setFfee(Double ffee) {
        this.ffee = ffee;
    }

    public boolean isDiscountAllowed() {
        return discountAllowed;
    }

    public void setDiscountAllowed(boolean discountAllowed) {
        this.discountAllowed = discountAllowed;
    }

    public Long getInstitutionId() {
        return institutionId;
    }

    public void setInstitutionId(Long institutionId) {
        this.institutionId = institutionId;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public Long getSpecialityId() {
        return specialityId;
    }

    public void setSpecialityId(Long specialityId) {
        this.specialityId = specialityId;
    }

    public Long getStaffId() {
        return staffId;
    }

    public void setStaffId(Long staffId) {
        this.staffId = staffId;
    }
}
