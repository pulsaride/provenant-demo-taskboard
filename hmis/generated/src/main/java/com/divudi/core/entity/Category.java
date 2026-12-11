package com.divudi.core.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.domain.core.data.CategoryType;
import com.divudi.domain.core.data.SymanticHyrachi;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import java.io.Serializable;
import java.util.Date;
import java.util.List;

@Entity
@Inheritance
public class Category implements Serializable {

    public Category() {
    }

    static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String name;

    String description;

    int orderNo;

    @Enumerated(value = EnumType.STRING)
    private CategoryType categoryType;

    @ManyToOne
    WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date createdAt;

    private boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    String retireComments;

    Double dblValue;

    Long longValue;

    @ManyToOne
    Category parentCategory;

    Double saleMargin = 0.0;

    Double wholeSaleMargin = 0.0;

    private Double pointesForThousand;

    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    List<Item> items;

    String code;

    @OneToMany(mappedBy = "parentCategory", fetch = FetchType.LAZY, cascade = CascadeType.REFRESH)
    List<Category> childCategories;

    @Enumerated
    SymanticHyrachi symanticType;

    @Transient
    private String entityClass;

    boolean filled;

    private double profitMargin;

    @ManyToOne
    private PaymentScheme paymentScheme;

    @ManyToOne
    private Institution institution;

    public boolean isFilled() {
        return filled;
    }

    public String getIdStr() {
        if (this.id == null) {
            return null;
        }
        return id + "";
    }

    public void setFilled(boolean filled) {
        this.filled = filled;
    }

    public SymanticHyrachi getSymanticType() {
        return symanticType;
    }

    public void setSymanticType(SymanticHyrachi symanticType) {
        this.symanticType = symanticType;
    }

    public List<Category> getChildCategories() {
        return childCategories;
    }

    public void setChildCategories(List<Category> childCategories) {
        this.childCategories = childCategories;
    }

    public String getCode() {
        if ((code == null) || code.trim().equals("")) {
            code = CommonFunctions.nameToCode(name);
        }
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public Double getSaleMargin() {
        return saleMargin;
    }

    public void setSaleMargin(Double saleMargin) {
        this.saleMargin = saleMargin;
    }

    public Double getWholeSaleMargin() {
        return wholeSaleMargin;
    }

    public void setWholeSaleMargin(Double wholeSaleMargin) {
        this.wholeSaleMargin = wholeSaleMargin;
    }

    public Double getDblValue() {
        return dblValue;
    }

    public void setDblValue(Double dblValue) {
        this.dblValue = dblValue;
    }

    public Long getLongValue() {
        return longValue;
    }

    public void setLongValue(Long longValue) {
        this.longValue = longValue;
    }

    public Category getParentCategory() {
        return parentCategory;
    }

    public void setParentCategory(Category parentCategory) {
        this.parentCategory = parentCategory;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public int getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(int orderNo) {
        this.orderNo = orderNo;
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
        if (!(object instanceof Category)) {
            return false;
        }
        Category other = (Category) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return name;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public String getEntityClass() {
        entityClass = this.getClass().toString();
        return entityClass;
    }

    public void setEntityClass(String entityClass) {
        this.entityClass = entityClass;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public double getProfitMargin() {
        return profitMargin;
    }

    public void setProfitMargin(double profitMargin) {
        this.profitMargin = profitMargin;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public Double getPointesForThousand() {
        return pointesForThousand;
    }

    public void setPointesForThousand(Double pointesForThousand) {
        this.pointesForThousand = pointesForThousand;
    }

    public CategoryType getCategoryType() {
        return this.categoryType;
    }

    public void setCategoryType(CategoryType categoryType) {
        this.categoryType = categoryType;
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: PrePersist)
    // TODO(annotation: PreUpdate)
    public void updateCategoryType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateCategoryType — see lower::lir's module docs");
    }
}
