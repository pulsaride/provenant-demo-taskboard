package com.divudi.core.data.dto;

import com.divudi.core.data.DepartmentType;
import java.io.Serializable;

public class AmpDto implements Serializable {

    public AmpDto() {
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.barcode = barcode;
        this.inactive = inactive;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, DepartmentType departmentType) {
        this(id, name, code, barcode, inactive);
        this.departmentType = departmentType;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, Long vmpId, String vmpName) {
        this(id, name, code, barcode, inactive);
        this.vmpId = vmpId;
        this.vmpName = vmpName;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, Long vmpId, String vmpName, Long categoryId, String categoryName) {
        this(id, name, code, barcode, inactive, vmpId, vmpName);
        this.categoryId = categoryId;
        this.categoryName = categoryName;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, Long vmpId, String vmpName, Long categoryId, String categoryName, Long dosageFormId, String dosageFormName) {
        this(id, name, code, barcode, inactive, vmpId, vmpName, categoryId, categoryName);
        this.dosageFormId = dosageFormId;
        this.dosageFormName = dosageFormName;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, Long vmpId, String vmpName, Long categoryId, String categoryName, Long dosageFormId, String dosageFormName, Boolean discountAllowed, Boolean allowFractions, Boolean consumptionAllowed, Boolean refundsAllowed) {
        this(id, name, code, barcode, inactive, vmpId, vmpName, categoryId, categoryName, dosageFormId, dosageFormName);
        this.discountAllowed = discountAllowed;
        this.allowFractions = allowFractions;
        this.consumptionAllowed = consumptionAllowed;
        this.refundsAllowed = refundsAllowed;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, Boolean discountAllowed, Boolean allowFractions, Boolean consumptionAllowed, Boolean refundsAllowed) {
        this(id, name, code, barcode, inactive);
        this.discountAllowed = discountAllowed;
        this.allowFractions = allowFractions;
        this.consumptionAllowed = consumptionAllowed;
        this.refundsAllowed = refundsAllowed;
    }

    public AmpDto(Long id, String name, Long categoryId, String categoryName, Boolean discountAllowed, Boolean allowFractions, Boolean consumptionAllowed, Boolean refundsAllowed) {
        this.id = id;
        this.name = name;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.discountAllowed = discountAllowed;
        this.allowFractions = allowFractions;
        this.consumptionAllowed = consumptionAllowed;
        this.refundsAllowed = refundsAllowed;
    }

    public AmpDto(Long id, String name, String code, String barcode, Boolean inactive, String vmpName, String dosageFormName, String categoryName, int numberOfDaysToMarkAsShortExpiary, Boolean discountAllowed, boolean refundsAllowed, boolean consumptionAllowed, boolean allowFractions) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.barcode = barcode;
        this.inactive = inactive;
        this.vmpName = vmpName;
        this.dosageFormName = dosageFormName;
        this.categoryName = categoryName;
        this.numberOfDaysToMarkAsShortExpiary = numberOfDaysToMarkAsShortExpiary;
        this.discountAllowed = discountAllowed;
        this.refundsAllowed = refundsAllowed;
        this.consumptionAllowed = consumptionAllowed;
        this.allowFractions = allowFractions;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private String barcode;

    private Boolean inactive;

    private Long vmpId;

    private String vmpName;

    private Long categoryId;

    private String categoryName;

    private Long dosageFormId;

    private String dosageFormName;

    private Long issueUnitId;

    private String issueUnitName;

    private Long strengthUnitId;

    private String strengthUnitName;

    private DepartmentType departmentType;

    private Boolean discountAllowed;

    private Boolean allowFractions;

    private Boolean consumptionAllowed;

    private Boolean refundsAllowed;

    private int numberOfDaysToMarkAsShortExpiary;

    public String getStatusDisplay() {
        return (inactive != null && inactive) ? "Inactive" : "Active";
    }

    public String getStatusCssClass() {
        return (inactive != null && inactive) ? "badge-danger" : "badge-success";
    }

    public String getVmpDisplay() {
        return (vmpName != null && !vmpName.trim().isEmpty()) ? vmpName : "Not linked";
    }

    public String getCodeDisplay() {
        return (code != null && !code.trim().isEmpty()) ? code : "Not assigned";
    }

    public String getBarcodeDisplay() {
        return (barcode != null && !barcode.trim().isEmpty()) ? barcode : "Not assigned";
    }

    public String getCategoryDisplay() {
        return (categoryName != null && !categoryName.trim().isEmpty()) ? categoryName : "Uncategorized";
    }

    public boolean isActive() {
        return inactive == null || !inactive;
    }

    public boolean isInactive() {
        return (inactive != null) && inactive;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }

    public Boolean getInactive() {
        return inactive;
    }

    public void setInactive(Boolean inactive) {
        this.inactive = inactive;
    }

    public Long getVmpId() {
        return vmpId;
    }

    public void setVmpId(Long vmpId) {
        this.vmpId = vmpId;
    }

    public String getVmpName() {
        return vmpName;
    }

    public void setVmpName(String vmpName) {
        this.vmpName = vmpName;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public Long getDosageFormId() {
        return dosageFormId;
    }

    public void setDosageFormId(Long dosageFormId) {
        this.dosageFormId = dosageFormId;
    }

    public String getDosageFormName() {
        return dosageFormName;
    }

    public void setDosageFormName(String dosageFormName) {
        this.dosageFormName = dosageFormName;
    }

    public Long getIssueUnitId() {
        return issueUnitId;
    }

    public void setIssueUnitId(Long issueUnitId) {
        this.issueUnitId = issueUnitId;
    }

    public String getIssueUnitName() {
        return issueUnitName;
    }

    public void setIssueUnitName(String issueUnitName) {
        this.issueUnitName = issueUnitName;
    }

    public Long getStrengthUnitId() {
        return strengthUnitId;
    }

    public void setStrengthUnitId(Long strengthUnitId) {
        this.strengthUnitId = strengthUnitId;
    }

    public String getStrengthUnitName() {
        return strengthUnitName;
    }

    public void setStrengthUnitName(String strengthUnitName) {
        this.strengthUnitName = strengthUnitName;
    }

    public int getNumberOfDaysToMarkAsShortExpiary() {
        return numberOfDaysToMarkAsShortExpiary == 0 ? 30 : numberOfDaysToMarkAsShortExpiary;
    }

    public void setNumberOfDaysToMarkAsShortExpiary(int numberOfDaysToMarkAsShortExpiary) {
        this.numberOfDaysToMarkAsShortExpiary = numberOfDaysToMarkAsShortExpiary;
    }

    public Boolean getDiscountAllowed() {
        return discountAllowed;
    }

    public boolean isDiscountAllowed() {
        return (discountAllowed != null) && discountAllowed;
    }

    public void setDiscountAllowed(Boolean discountAllowed) {
        this.discountAllowed = discountAllowed;
    }

    public Boolean getAllowFractions() {
        return allowFractions;
    }

    public boolean isAllowFractions() {
        return (allowFractions != null) && allowFractions;
    }

    public void setAllowFractions(Boolean allowFractions) {
        this.allowFractions = allowFractions;
    }

    public Boolean getConsumptionAllowed() {
        return consumptionAllowed;
    }

    public boolean isConsumptionAllowed() {
        return (consumptionAllowed != null) && consumptionAllowed;
    }

    public void setConsumptionAllowed(Boolean consumptionAllowed) {
        this.consumptionAllowed = consumptionAllowed;
    }

    public Boolean getRefundsAllowed() {
        return refundsAllowed;
    }

    public boolean isRefundsAllowed() {
        return (refundsAllowed != null) && refundsAllowed;
    }

    public void setRefundsAllowed(Boolean refundsAllowed) {
        this.refundsAllowed = refundsAllowed;
    }

    public DepartmentType getDepartmentType() {
        return departmentType;
    }

    public void setDepartmentType(DepartmentType departmentType) {
        this.departmentType = departmentType;
    }

    public String getDepartmentTypeLabel() {
        return departmentType != null ? departmentType.getShortLabel() : "";
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;

        AmpDto ampDto = (AmpDto) obj;
        return id != null ? id.equals(ampDto.id) : ampDto.id == null;
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }

    @Override
    public String toString() {
        return "AmpDto{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", code='" + code + '\'' +
                ", barcode='" + barcode + '\'' +
                ", inactive=" + inactive +
                ", vmpName='" + vmpName + '\'' +
                ", categoryName='" + categoryName + '\'' +
                ", dosageFormName='" + dosageFormName + '\'' +
                '}';
    }
}
