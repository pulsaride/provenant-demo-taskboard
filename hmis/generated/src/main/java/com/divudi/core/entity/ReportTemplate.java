package com.divudi.core.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.analytics.ReportTemplateColumn;
import com.divudi.domain.core.data.analytics.ReportTemplateFilter;
import com.divudi.domain.core.data.analytics.ReportTemplateType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import jakarta.persistence.OneToOne;

@Entity
public class ReportTemplate implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated
    private ReportTemplateType reportTemplateType;

    @OneToOne // implicit_one_to_one: ReportTemplate.parent
    private ReportTemplate parent;

    private String name;

    private String code;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: ReportTemplate.description
    private String description;

    private int orderNo;

    private String keywords;

    @ManyToOne
    private Category category;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: ReportTemplate.filters
    private String filters;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: ReportTemplate.billTypes
    private String billTypes;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: ReportTemplate.columns
    private String columns;

    @Column(name = "REPORT_ROWS", length = 2147483647) // lob_unbounded_length: ReportTemplate.rows
    @Lob
    private String rows;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: ReportTemplate.totals
    private String totals;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    @Transient
    private List<BillTypeAtomic> billTypeAtomics;

    @Transient
    private List<ReportTemplateColumn> reportColumns;

    @Transient
    private List<ReportTemplateFilter> reportFilters;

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
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof ReportTemplate)) {
            return false;
        }
        ReportTemplate other = (ReportTemplate) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.ReportTemplate[ id=" + id) + " ]";
    }

    public ReportTemplateType getReportTemplateType() {
        return reportTemplateType;
    }

    public void setReportTemplateType(ReportTemplateType reportTemplateType) {
        this.reportTemplateType = reportTemplateType;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(int orderNo) {
        this.orderNo = orderNo;
    }

    public String getKeywords() {
        return keywords;
    }

    public void setKeywords(String keywords) {
        this.keywords = keywords;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String getFilters() {
        return filters;
    }

    public void setFilters(String filters) {
        this.reportFilters = null;
        this.filters = filters;
    }

    public String getColumns() {
        return columns;
    }

    public void setColumns(String columns) {
        this.reportColumns = null;
        this.columns = columns;
    }

    public String getTotals() {
        return totals;
    }

    public void setTotals(String totals) {
        this.totals = totals;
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

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public String getBillTypes() {
        return billTypes;
    }

    public void setBillTypes(String billTypes) {
        this.billTypeAtomics = null;
        this.billTypes = billTypes;
    }

    // TODO(annotation: Transient)
    public boolean matchesBillTypeAtomic(String input) {
        List<BillTypeAtomic> bts = getBillTypeAtomics();
        return bts.stream()
                .anyMatch(e -> e.name().equalsIgnoreCase(input.trim()));
    }

    // TODO(annotation: Transient)
    public boolean matchesReportTemplateColumn(String input) {
        List<ReportTemplateColumn> columns = getReportColumns();
        return columns.stream()
                .anyMatch(e -> e.name().equalsIgnoreCase(input.trim()));
    }

    // TODO(annotation: Transient)
    public boolean matchesReportTemplateFilter(String input) {
        List<ReportTemplateFilter> filters = getReportFilters();
        return filters.stream()
                .anyMatch(e -> e.name().equalsIgnoreCase(input.trim()));
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public List<BillTypeAtomic> getBillTypeAtomics() {
        if (billTypeAtomics == null) {
            billTypeAtomics = convertToBillTypeAtomicList(this.billTypes);
        }
        return billTypeAtomics;
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public List<ReportTemplateColumn> getReportColumns() {
        if (reportColumns == null) {
            reportColumns = convertToReportTemplateColumnList(this.columns);
        }
        return reportColumns;
    }

    // TODO(annotation: Transient)
    public List<BillTypeAtomic> convertToBillTypeAtomicList(String input) {
        return Arrays.stream(input.split("\n"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(s -> {
                    try {
                        return BillTypeAtomic.valueOf(s);
                    } catch (IllegalArgumentException e) {
                        return null;
                    }
                })
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    // TODO(annotation: Transient)
    public List<ReportTemplateColumn> convertToReportTemplateColumnList(String input) {
        return Arrays.stream(input.split("\n"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(s -> Arrays.stream(ReportTemplateColumn.values())
                .filter(e -> e.getLabel().equalsIgnoreCase(s))
                .findFirst()
                .orElse(null))
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    // TODO(annotation: Transient)
    public List<ReportTemplateFilter> convertToReportTemplateFilterList(String input) {
        return Arrays.stream(input.split("\n"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(s -> Arrays.stream(ReportTemplateFilter.values())
                .filter(e -> e.getLabel().equalsIgnoreCase(s))
                .findFirst()
                .orElse(null))
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public List<ReportTemplateFilter> getReportFilters() {
        if (reportFilters == null) {
            reportFilters = convertToReportTemplateFilterList(this.filters);
        }
        return reportFilters;
    }

    public String getRows() {
        return rows;
    }

    public void setRows(String rows) {
        this.rows = rows;
    }

    public ReportTemplate getParent() {
        return parent;
    }

    public void setParent(ReportTemplate parent) {
        this.parent = parent;
    }
}
