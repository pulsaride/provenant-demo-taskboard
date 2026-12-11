package com.divudi.core.entity.lab;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.ReportType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.RetirableEntity;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.CascadeType;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import jakarta.persistence.Column;

@Entity
public class PatientReport implements Serializable, RetirableEntity {

    public PatientReport() {
        if (status == null) {
            status = PatientInvestigationStatus.ORDERED;
        }
        printed = false;
        approved = false;
    }

    @OneToMany(mappedBy = "patientReport", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<PatientReportItemValue> patientReportItemValues;

    @OneToMany(mappedBy = "patientReport", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<PatientReportGroup> patientReportGroups;

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Item item;

    @ManyToOne
    private PatientInvestigation patientInvestigation;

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

    private Boolean automated = false;

    @ManyToOne
    private WebUser automatedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date automatedAt;

    @ManyToOne
    private Department automatedDepartment;

    @ManyToOne
    private Institution automatedInstitution;

    @ManyToOne
    private Machine automatedAnalyzer;

    @ManyToOne
    private DepartmentMachine automatedDepartmentAnalyzer;

    private Boolean dataEntered = false;

    @ManyToOne
    private WebUser dataEntryUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date dataEntryAt;

    private String dataEntryComments;

    @ManyToOne
    private Department dataEntryDepartment;

    @ManyToOne
    private Institution dataEntryInstitution;

    private Boolean approved = false;

    @ManyToOne
    private WebUser approveUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date approveAt;

    private String approveComments;

    @ManyToOne
    private Department approveDepartment;

    @ManyToOne
    private Institution approveInstitution;

    private Boolean printed = false;

    @ManyToOne
    private WebUser printingUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date printingAt;

    private String printingComments;

    @ManyToOne
    private Department printingDepartment;

    @ManyToOne
    private Institution printingInstitution;

    private Boolean cancelled = false;

    @ManyToOne
    private WebUser cancelledUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date cancelledAt;

    private String cancellComments;

    @ManyToOne
    private Department cancellDepartment;

    @ManyToOne
    private Institution cancellInstitution;

    private Boolean returned = false;

    @ManyToOne
    private WebUser returnedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date returnedAt;

    private String returnComments;

    @ManyToOne
    private Department returnDepartment;

    @ManyToOne
    private Institution returnInstitution;

    @Transient
    Boolean transHasAbst;

    @Transient
    Investigation transInvestigation;

    @Transient
    Boolean containValues;

    @Transient
    Boolean containCalculations;

    @Transient
    Boolean containFlags;

    @Transient
    Boolean containTemplates;

    @Transient
    Boolean containDynamicLabels;

    @Transient
    PatientReportItemValue templateItem;

    @ManyToOne
    private Category reportFormat;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientReport.qrCodeContentsDetailed
    private String qrCodeContentsDetailed;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientReport.qrCodeContentsLink
    private String qrCodeContentsLink;

    @Enumerated(value = EnumType.ORDINAL)
    private PatientInvestigationStatus status;

    private String sampleIDs;

    @ManyToOne
    private Upload uploadedReport;

    @Enumerated(value = EnumType.STRING)
    private ReportType reportType;

    private String patientName;

    private String patientAge;

    private String patientGender;

    private Boolean requiresImmediateDoctorReview;

    private Boolean handoverComplete = false;

    private Boolean printComplete = false;

    private Boolean sendSMSComplete = false;

    private Boolean sendEmailComplete = false;

    @Transient
    boolean filteredAndSorted = false;

    public PatientReportItemValue getTemplateItem() {
        if (templateItem == null) {
            for (PatientReportItemValue v : this.getPatientReportItemValues()) {
                if (v.getInvestigationItem().getIxItemType() == InvestigationItemType.Template) {
                    templateItem = v;
                    if (templateItem.getLobValue() == null) {
                        templateItem.setLobValue("");
                    }
                }
            }
        }
        return templateItem;
    }

    public void setTemplateItem(PatientReportItemValue templateItem) {
        this.templateItem = templateItem;
    }

    public Investigation getTransInvestigation() {
        if (item != null && item instanceof Investigation) {
            transInvestigation = (Investigation) item;
        } else {
            transInvestigation = null;
        }
        return transInvestigation;
    }

    private void checkContains() {
        containValues = false;
        containCalculations = false;
        containFlags = false;
        containTemplates = false;
        containDynamicLabels = false;
        if (getTransInvestigation() == null) {
            return;
        }
        for (InvestigationItem ii : getTransInvestigation().getReportItems()) {

            switch (ii.getIxItemType()) {
                case Value:
                    containValues = true;
                    break;
                case Calculation:
                    containCalculations = true;
                    break;
                case Flag:
                    containFlags = true;
                    break;
                case Template:
                    containTemplates = true;
                    break;
                case DynamicLabel:
                    containDynamicLabels = true;
                    break;
            }
        }
    }

    public Boolean getContainDynamicLabels() {
        if (containDynamicLabels == null) {
            checkContains();
        }
        return containDynamicLabels;
    }

    public void setContainDynamicLabels(Boolean containDynamicLabels) {
        this.containDynamicLabels = containDynamicLabels;
    }

    public Boolean getContainValues() {
        if (containValues == null) {
            checkContains();
        }
        return containValues;
    }

    public void setContainValues(Boolean containValues) {
        this.containValues = containValues;
    }

    public Boolean getContainCalculations() {
        if (containCalculations == null) {
            checkContains();
        }
        return containCalculations;
    }

    public void setContainCalculations(Boolean containCalculations) {
        this.containCalculations = containCalculations;
    }

    public Boolean getContainFlags() {
        if (containFlags == null) {
            checkContains();
        }
        return containFlags;
    }

    public void setContainFlags(Boolean containFlags) {
        this.containFlags = containFlags;
    }

    public Boolean getContainTemplates() {
        if (containTemplates == null) {
            checkContains();
        }
        return containTemplates;
    }

    public void setContainTemplates(Boolean containTemplates) {
        this.containTemplates = containTemplates;
    }

    public boolean isFilteredAndSorted() {
        return filteredAndSorted;
    }

    public void setFilteredAndSorted(boolean filteredAndSorted) {
        this.filteredAndSorted = filteredAndSorted;
    }

    public void sortValues() {
        if (patientReportItemValues != null) {
            try {
                Collections.sort(patientReportItemValues, new PatientReportItemValueComparator());
            } catch (Exception e) {
            }
            filteredAndSorted = true;
        }
    }

    public List<PatientReportItemValue> getPatientReportItemValues() {
        if (patientReportItemValues != null) {
            if (filteredAndSorted == false) {
                try {
                    Collections.sort(patientReportItemValues, new PatientReportItemValueComparator());
                } catch (Exception e) {
                }
                filteredAndSorted = true;
            }
        } else {
            patientReportItemValues = new ArrayList<>();
        }
        return patientReportItemValues;
    }

    public void setPatientReportItemValues(List<PatientReportItemValue> patientReportItemValues) {
        this.patientReportItemValues = patientReportItemValues;
    }

    public Boolean getDataEntered() {
        return dataEntered;
    }

    public void setDataEntered(Boolean dataEntered) {
        this.dataEntered = dataEntered;
    }

    public WebUser getDataEntryUser() {
        return dataEntryUser;
    }

    public void setDataEntryUser(WebUser dataEntryUser) {
        this.dataEntryUser = dataEntryUser;
    }

    public Date getDataEntryAt() {
        return dataEntryAt;
    }

    public void setDataEntryAt(Date dataEntryAt) {
        this.dataEntryAt = dataEntryAt;
    }

    public String getDataEntryComments() {
        return dataEntryComments;
    }

    public void setDataEntryComments(String dataEntryComments) {
        this.dataEntryComments = dataEntryComments;
    }

    public Department getDataEntryDepartment() {
        return dataEntryDepartment;
    }

    public void setDataEntryDepartment(Department dataEntryDepartment) {
        this.dataEntryDepartment = dataEntryDepartment;
    }

    public Institution getDataEntryInstitution() {
        return dataEntryInstitution;
    }

    public void setDataEntryInstitution(Institution dataEntryInstitution) {
        this.dataEntryInstitution = dataEntryInstitution;
    }

    public Boolean getApproved() {
        return approved;
    }

    public void setApproved(Boolean approved) {
        this.approved = approved;
    }

    public WebUser getApproveUser() {
        return approveUser;
    }

    public void setApproveUser(WebUser approveUser) {
        this.approveUser = approveUser;
    }

    public Date getApproveAt() {
        return approveAt;
    }

    public void setApproveAt(Date approveAt) {
        this.approveAt = approveAt;
    }

    public String getApproveComments() {
        return approveComments;
    }

    public void setApproveComments(String approveComments) {
        this.approveComments = approveComments;
    }

    public Department getApproveDepartment() {
        return approveDepartment;
    }

    public void setApproveDepartment(Department approveDepartment) {
        this.approveDepartment = approveDepartment;
    }

    public Institution getApproveInstitution() {
        return approveInstitution;
    }

    public void setApproveInstitution(Institution approveInstitution) {
        this.approveInstitution = approveInstitution;
    }

    public Boolean getPrinted() {
        return printed;
    }

    public void setPrinted(Boolean printed) {
        this.printed = printed;
    }

    public WebUser getPrintingUser() {
        return printingUser;
    }

    public void setPrintingUser(WebUser printingUser) {
        this.printingUser = printingUser;
    }

    public Date getPrintingAt() {
        return printingAt;
    }

    public void setPrintingAt(Date printingAt) {
        this.printingAt = printingAt;
    }

    public String getPrintingComments() {
        return printingComments;
    }

    public void setPrintingComments(String printingComments) {
        this.printingComments = printingComments;
    }

    public Department getPrintingDepartment() {
        return printingDepartment;
    }

    public void setPrintingDepartment(Department printingDepartment) {
        this.printingDepartment = printingDepartment;
    }

    public Institution getPrintingInstitution() {
        return printingInstitution;
    }

    public void setPrintingInstitution(Institution printingInstitution) {
        this.printingInstitution = printingInstitution;
    }

    public Boolean getCancelled() {
        return cancelled;
    }

    public void setCancelled(Boolean cancelled) {
        this.cancelled = cancelled;
    }

    public WebUser getCancelledUser() {
        return cancelledUser;
    }

    public void setCancelledUser(WebUser cancelledUser) {
        this.cancelledUser = cancelledUser;
    }

    public Date getCancelledAt() {
        return cancelledAt;
    }

    public void setCancelledAt(Date cancelledAt) {
        this.cancelledAt = cancelledAt;
    }

    public String getCancellComments() {
        return cancellComments;
    }

    public void setCancellComments(String cancellComments) {
        this.cancellComments = cancellComments;
    }

    public Department getCancellDepartment() {
        return cancellDepartment;
    }

    public void setCancellDepartment(Department cancellDepartment) {
        this.cancellDepartment = cancellDepartment;
    }

    public Institution getCancellInstitution() {
        return cancellInstitution;
    }

    public void setCancellInstitution(Institution cancellInstitution) {
        this.cancellInstitution = cancellInstitution;
    }

    public Boolean getReturned() {
        return returned;
    }

    public void setReturned(Boolean returned) {
        this.returned = returned;
    }

    public WebUser getReturnedUser() {
        return returnedUser;
    }

    public void setReturnedUser(WebUser returnedUser) {
        this.returnedUser = returnedUser;
    }

    public Date getReturnedAt() {
        return returnedAt;
    }

    public void setReturnedAt(Date returnedAt) {
        this.returnedAt = returnedAt;
    }

    public String getReturnComments() {
        return returnComments;
    }

    public void setReturnComments(String returnComments) {
        this.returnComments = returnComments;
    }

    public Department getReturnDepartment() {
        return returnDepartment;
    }

    public void setReturnDepartment(Department returnDepartment) {
        this.returnDepartment = returnDepartment;
    }

    public Institution getReturnInstitution() {
        return returnInstitution;
    }

    public void setReturnInstitution(Institution returnInstitution) {
        this.returnInstitution = returnInstitution;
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
        if (!(object instanceof PatientReport)) {
            return false;
        }
        PatientReport other = (PatientReport) object;
        return (this.id != null || other.id == null) && (this.id == null || this.id.equals(other.id));
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.lab.PatientReport[ id=" + id) + " ]";
    }

    public PatientInvestigation getPatientInvestigation() {
        return patientInvestigation;
    }

    public void setPatientInvestigation(PatientInvestigation patientInvestigation) {
        this.patientInvestigation = patientInvestigation;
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

    @Override
    public boolean isRetired() {
        return retired;
    }

    @Override
    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    @Override
    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    @Override
    public Date getRetiredAt() {
        return retiredAt;
    }

    @Override
    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    @Override
    public String getRetireComments() {
        return retireComments;
    }

    @Override
    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public boolean getTransHasAbst() {
        transHasAbst = false;
        for (PatientReportItemValue priva : this.patientReportItemValues) {
            if (priva.getStrValue() != null) {
                if (priva.getStrValue().equals("SENSITIVE") || priva.getStrValue().equals("Resistant") || priva.getStrValue().equals("Intermediate")) {
                    transHasAbst = true;
                    return transHasAbst;
                }
            }
        }

        return transHasAbst;
    }

    public void setTransHasAbst(Boolean transHasAbst) {
        this.transHasAbst = transHasAbst;
    }

    public Category getReportFormat() {
        if (reportFormat == null) {
            if (getTransInvestigation() != null) {
                reportFormat = getTransInvestigation().getReportFormat();
            }
        }
        return reportFormat;
    }

    public void setReportFormat(Category reportFormat) {
        this.reportFormat = reportFormat;
    }

    public String getQrCodeContentsDetailed() {
        return qrCodeContentsDetailed;
    }

    public void setQrCodeContentsDetailed(String qrCodeContentsDetailed) {
        this.qrCodeContentsDetailed = qrCodeContentsDetailed;
    }

    public String getQrCodeContentsLink() {
        return qrCodeContentsLink;
    }

    public void setQrCodeContentsLink(String qrCodeContentsLink) {
        this.qrCodeContentsLink = qrCodeContentsLink;
    }

    public Machine getAutomatedAnalyzer() {
        return automatedAnalyzer;
    }

    public void setAutomatedAnalyzer(Machine automatedAnalyzer) {
        this.automatedAnalyzer = automatedAnalyzer;
    }

    public DepartmentMachine getAutomatedDepartmentAnalyzer() {
        return automatedDepartmentAnalyzer;
    }

    public void setAutomatedDepartmentAnalyzer(DepartmentMachine automatedDepartmentAnalyzer) {
        this.automatedDepartmentAnalyzer = automatedDepartmentAnalyzer;
    }

    public Boolean getAutomated() {
        return automated;
    }

    public void setAutomated(Boolean automated) {
        this.automated = automated;
    }

    public WebUser getAutomatedUser() {
        return automatedUser;
    }

    public void setAutomatedUser(WebUser automatedUser) {
        this.automatedUser = automatedUser;
    }

    public Date getAutomatedAt() {
        return automatedAt;
    }

    public void setAutomatedAt(Date automatedAt) {
        this.automatedAt = automatedAt;
    }

    public Department getAutomatedDepartment() {
        return automatedDepartment;
    }

    public void setAutomatedDepartment(Department automatedDepartment) {
        this.automatedDepartment = automatedDepartment;
    }

    public Institution getAutomatedInstitution() {
        return automatedInstitution;
    }

    public void setAutomatedInstitution(Institution automatedInstitution) {
        this.automatedInstitution = automatedInstitution;
    }

    public PatientInvestigationStatus getStatus() {
        return status;
    }

    public void setStatus(PatientInvestigationStatus status) {
        this.status = status;
    }

    public String getSampleIDs() {
        return sampleIDs;
    }

    public void setSampleIDs(String sampleIDs) {
        this.sampleIDs = sampleIDs;
    }

    public Upload getUploadedReport() {
        return uploadedReport;
    }

    public void setUploadedReport(Upload uploadedReport) {
        this.uploadedReport = uploadedReport;
    }

    public ReportType getReportType() {
        return reportType;
    }

    public void setReportType(ReportType reportType) {
        this.reportType = reportType;
    }

    public List<PatientReportGroup> getPatientReportGroups() {
        return patientReportGroups;
    }

    public void setPatientReportGroups(List<PatientReportGroup> patientReportGroups) {
        this.patientReportGroups = patientReportGroups;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getPatientAge() {
        return patientAge;
    }

    public void setPatientAge(String patientAge) {
        this.patientAge = patientAge;
    }

    public String getPatientGender() {
        return patientGender;
    }

    public void setPatientGender(String patientGender) {
        this.patientGender = patientGender;
    }

    public Boolean getRequiresImmediateDoctorReview() {
        return requiresImmediateDoctorReview;
    }

    public void setRequiresImmediateDoctorReview(Boolean requiresImmediateDoctorReview) {
        this.requiresImmediateDoctorReview = requiresImmediateDoctorReview;
    }

    public Boolean getHandoverComplete() {
        return handoverComplete;
    }

    public void setHandoverComplete(Boolean handoverComplete) {
        this.handoverComplete = handoverComplete;
    }

    public Boolean getPrintComplete() {
        return printComplete;
    }

    public void setPrintComplete(Boolean printComplete) {
        this.printComplete = printComplete;
    }

    public Boolean getSendSMSComplete() {
        return sendSMSComplete;
    }

    public void setSendSMSComplete(Boolean sendSMSComplete) {
        this.sendSMSComplete = sendSMSComplete;
    }

    public Boolean getSendEmailComplete() {
        return sendEmailComplete;
    }

    public void setSendEmailComplete(Boolean sendEmailComplete) {
        this.sendEmailComplete = sendEmailComplete;
    }

    static class PatientReportItemValueComparator implements Comparator<PatientReportItemValue> {

        // TODO(annotation: Override)
        // TODO(body: retention_shadowed_type_name)
        public int compare(PatientReportItemValue o1, PatientReportItemValue o2) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for compare — see lower::lir's module docs");
        }

        private int compareByIdNullSafe(PatientReportItemValue o1, PatientReportItemValue o2) {
            return compareLongNullSafe(o1.getId(), o2.getId());
        }

        private int compareLongNullSafe(Long id1, Long id2) {
            if (id1 == null && id2 == null) {
                return 0;
            }
            if (id1 == null) {
                return 1;
            }
            if (id2 == null) {
                return -1;
            }
            return id1.compareTo(id2);
        }
    }
}
