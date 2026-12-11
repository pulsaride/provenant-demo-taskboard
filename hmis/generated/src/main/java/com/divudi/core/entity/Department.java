package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.data.DepartmentType;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;
import jakarta.persistence.Column;

@Entity
@Inheritance
public class Department implements Serializable {

    static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String departmentCode;

    String name;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Department.description
    String description;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Department.svgParentView
    private String svgParentView;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Department.svgChildView
    private String svgChildView;

    String code;

    String printingName;

    String address;

    String telephone1;

    String telephone2;

    String fax;

    String email;

    @ManyToOne
    Institution institution;

    @ManyToOne
    private Institution site;

    @ManyToOne
    Department superDepartment;

    @Enumerated(value = EnumType.STRING)
    DepartmentType departmentType;

    @ManyToOne
    Department sampleDepartment;

    @ManyToOne
    Department labDepartment;

    @ManyToOne
    Institution sampleInstitution;

    @ManyToOne
    Institution labInstitution;

    @ManyToOne
    WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date createdAt;

    boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    String retireComments;

    @Deprecated
    private Boolean active;

    private boolean inactive;

    double margin;

    double pharmacyMarginFromPurchaseRate;

    public double getPharmacyMarginFromPurchaseRate() {
        return pharmacyMarginFromPurchaseRate;
    }

    public void setPharmacyMarginFromPurchaseRate(double pharmacyMarginFromPurchaseRate) {
        this.pharmacyMarginFromPurchaseRate = pharmacyMarginFromPurchaseRate;
    }

    public double getMargin() {
        return margin;
    }

    public void setMargin(double margin) {
        this.margin = margin;
    }

    public Institution getSampleInstitution() {
        return sampleInstitution;
    }

    public void setSampleInstitution(Institution sampleInstitution) {
        this.sampleInstitution = sampleInstitution;
    }

    public Institution getLabInstitution() {
        return labInstitution;
    }

    public void setLabInstitution(Institution labInstitution) {
        this.labInstitution = labInstitution;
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
        if (!(object instanceof Department)) {
            return false;
        }
        Department other = (Department) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return name;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getSuperDepartment() {
        return superDepartment;
    }

    public void setSuperDepartment(Department superDepartment) {
        this.superDepartment = superDepartment;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCode() {
        if (code == null || code.trim().equals("")) {
            if (departmentCode != null && !departmentCode.trim().equals("")) {
                code = departmentCode;
            } else {
                code = CommonFunctions.nameToCode(name);
            }
        }
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getTname() {
        return code;
    }

    public void setTname(String tName) {
        this.code = tName;
    }

    public DepartmentType getDepartmentType() {
        return departmentType;
    }

    public void setDepartmentType(DepartmentType departmentType) {
        this.departmentType = departmentType;
    }

    public Department getSampleDepartment() {
        return sampleDepartment;
    }

    public void setSampleDepartment(Department sampleDepartment) {
        this.sampleDepartment = sampleDepartment;
    }

    public Department getLabDepartment() {
        return labDepartment;
    }

    public void setLabDepartment(Department labDepartment) {
        this.labDepartment = labDepartment;
    }

    public String getDepartmentCode() {
        if (departmentCode == null || departmentCode.trim().isEmpty()) {
            if (code != null && !code.trim().isEmpty()) {
                departmentCode = code;
            } else if (name != null && name.trim().length() >= 2) {
                departmentCode = name.trim().substring(0, 2).toUpperCase(); // Extract the first two letters and make them uppercase
            }
        }
        return departmentCode;
    }

    public void setDepartmentCode(String departmentCode) {
        this.departmentCode = departmentCode;
    }

    public String getPrintingName() {
        return printingName;
    }

    public void setPrintingName(String printingName) {
        this.printingName = printingName;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getTelephone1() {
        return telephone1;
    }

    public void setTelephone1(String telephone1) {
        this.telephone1 = telephone1;
    }

    public String getTelephone2() {
        return telephone2;
    }

    public void setTelephone2(String telephone2) {
        this.telephone2 = telephone2;
    }

    public String getFax() {
        return fax;
    }

    public void setFax(String fax) {
        this.fax = fax;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @Deprecated
    public Boolean getActive() {
        return active;
    }

    @Deprecated
    public void setActive(Boolean active) {
        this.active = active;
    }

    public boolean isInactive() {
        return inactive;
    }

    public void setInactive(boolean inactive) {
        this.inactive = inactive;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public String getSvgParentView() {
        return svgParentView;
    }

    public void setSvgParentView(String svgParentView) {
        this.svgParentView = svgParentView;
    }

    public String getSvgChildView() {
        return svgChildView;
    }

    public void setSvgChildView(String svgChildView) {
        this.svgChildView = svgChildView;
    }

    public String trim() {
        if (name != null) {
            return name.trim();
        }
        return null;
    }
}
