package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Packege;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.RetirableEntity;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Entity
public class PatientInvestigation implements Serializable, RetirableEntity {

    public PatientInvestigation() {
        if (status == null) {
            status = PatientInvestigationStatus.ORDERED;
        }
    }

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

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

    @ManyToOne
    private Patient patient;

    @ManyToOne
    private Investigation investigation;

    @OneToOne
    private BillItem billItem;

    @ManyToOne
    BillComponent billComponent;

    @ManyToOne
    private Packege packege;

    @ManyToOne
    private PatientEncounter encounter;

    private Boolean ordered = true;

    @ManyToOne
    private WebUser orderedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date orderedAt;

    @ManyToOne
    private Department orderedDepartment;

    private Boolean barcodeGenerated = false;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date barcodeGeneratedAt;

    @ManyToOne
    private WebUser barcodeGeneratedBy;

    private Boolean collected = false;

    @ManyToOne
    private WebUser sampleCollecter;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampledAt;

    private Boolean sampleOutside = false;

    private String sampleComments;

    private Boolean sampleSent = false;

    @ManyToOne
    private Staff sampleTransportedToLabByStaff;

    @ManyToOne
    private WebUser sampleSentBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleSentAt;

    private String sampleSentComments;

    @ManyToOne
    private Department sampleDepartment;

    @ManyToOne
    private Institution sampleInstitution;

    private Boolean received = false;

    @ManyToOne
    private WebUser receivedCollecter;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date receivedAt;

    private String receiveComments;

    @ManyToOne
    private Department receiveDepartment;

    @ManyToOne
    private Institution receiveInstitution;

    private Boolean performed = false;

    @ManyToOne
    private WebUser performedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date performedAt;

    private String performComments;

    @ManyToOne
    private Department performDepartment;

    @ManyToOne
    private Institution performInstitution;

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

    @ManyToOne
    private Institution outsourceInstitution;

    private Double outsourcedValue;

    private Boolean outsourced = false;

    @ManyToOne
    private WebUser outsourcedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date outsourcedAt;

    private String outsourcedComments;

    @ManyToOne
    private Department outsourcedDepartment;

    @ManyToOne
    private Institution outsourcedInstitution;

    @OneToMany(mappedBy = "patientInvestigation", fetch = FetchType.EAGER)
    List<PatientReport> patientReports;

    @Enumerated(value = EnumType.ORDINAL)
    private PatientInvestigationStatus status;

    private Boolean reportDistributed = false;

    @ManyToOne
    private WebUser reportDistributedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date reportDistributedAt;

    private Boolean reportHandedOver = false;

    @ManyToOne
    private WebUser reportHandedOverBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date reportHandedOverAt;

    private Boolean reportPrinted = false;

    @ManyToOne
    private WebUser reportPrintedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date reportPrintedAt;

    private Boolean reportReachedCollectingCentre = false;

    @ManyToOne
    private WebUser reportReachedCollectingCentreBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date reportReachedCollectingCentreAt;

    private Boolean sampleAccepted = false;

    @ManyToOne
    private WebUser sampleAcceptedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleAcceptedAt;

    private Boolean sampleApproved = false;

    @ManyToOne
    private WebUser sampleApprovedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleApprovedAt;

    private Boolean sampleApprovedAndRepeated = false;

    @ManyToOne
    private WebUser sampleApprovedAndRepeatedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleApprovedAndRepeatedAt;

    private Boolean sampleCollected = false;

    @ManyToOne
    private WebUser sampleCollectedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleCollectedAt;

    private Boolean sampleGenerated = false;

    @ManyToOne
    private WebUser sampleGeneratedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleGeneratedAt;

    private Boolean sampleInterfaced = false;

    @ManyToOne
    private WebUser sampleInterfacedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleInterfacedAt;

    private Boolean sampleRecollected = false;

    @ManyToOne
    private WebUser sampleRecollectedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleRecollectedAt;

    private Boolean sampleRejected = false;

    @ManyToOne
    private WebUser sampleRejectedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleRejectedAt;

    private Boolean sampleRepeated = false;

    @ManyToOne
    private WebUser sampleRepeatedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleRepeatedAt;

    private Boolean sampleResent = false;

    @ManyToOne
    private WebUser sampleResentBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleResentAt;

    private Boolean sampleReverted = false;

    @ManyToOne
    private WebUser sampleRevertedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date sampleRevertedAt;

    String sampleIds;

    public String getSampleIds() {
        if (sampleIds == null) {
            sampleIds = "";
        }
        return sampleIds;
    }

    public void setSampleIds(String sampleIds) {
        this.sampleIds = sampleIds;
    }

    public List<PatientReport> getPatientReports() {
        if (patientReports == null) {
            patientReports = new ArrayList<>();
        }
        return patientReports;
    }

    public void setPatientReports(List<PatientReport> patientReports) {
        this.patientReports = patientReports;
    }

    public BillComponent getBillComponent() {
        return billComponent;
    }

    public void setBillComponent(BillComponent billComponent) {
        this.billComponent = billComponent;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof PatientInvestigation)) {
            return false;
        }
        PatientInvestigation other = (PatientInvestigation) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.PatientInvestigation[ id=" + id) + " ]";
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public PatientEncounter getEncounter() {
        return encounter;
    }

    public void setEncounter(PatientEncounter encounter) {
        this.encounter = encounter;
    }

    public Boolean getCollected() {
        return collected;
    }

    public void setCollected(Boolean collected) {
        this.collected = collected;
    }

    public Boolean getSampleOutside() {
        return sampleOutside;
    }

    public void setSampleOutside(Boolean sampleOutside) {
        this.sampleOutside = sampleOutside;
    }

    public Department getSampleDepartment() {
        return sampleDepartment;
    }

    public void setSampleDepartment(Department sampleDepartment) {
        this.sampleDepartment = sampleDepartment;
    }

    public Institution getSampleInstitution() {
        return sampleInstitution;
    }

    public void setSampleInstitution(Institution sampleInstitution) {
        this.sampleInstitution = sampleInstitution;
    }

    public Boolean getReceived() {
        return received;
    }

    public void setReceived(Boolean received) {
        this.received = received;
    }

    public Department getReceiveDepartment() {
        return receiveDepartment;
    }

    public void setReceiveDepartment(Department receiveDepartment) {
        this.receiveDepartment = receiveDepartment;
    }

    public Institution getReceiveInstitution() {
        return receiveInstitution;
    }

    public void setReceiveInstitution(Institution receiveInstitution) {
        this.receiveInstitution = receiveInstitution;
    }

    public Boolean getPerformed() {
        return performed;
    }

    public void setPerformed(Boolean performed) {
        this.performed = performed;
    }

    public Department getPerformDepartment() {
        return performDepartment;
    }

    public void setPerformDepartment(Department performDepartment) {
        this.performDepartment = performDepartment;
    }

    public Institution getPerformInstitution() {
        return performInstitution;
    }

    public void setPerformInstitution(Institution performInstitution) {
        this.performInstitution = performInstitution;
    }

    public Boolean getDataEntered() {
        return dataEntered;
    }

    public void setDataEntered(Boolean dataEntered) {
        this.dataEntered = dataEntered;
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

    public WebUser getSampleCollecter() {
        return sampleCollecter;
    }

    public void setSampleCollecter(WebUser sampleCollecter) {
        this.sampleCollecter = sampleCollecter;
    }

    public Date getSampledAt() {
        return sampledAt;
    }

    public void setSampledAt(Date sampledAt) {
        this.sampledAt = sampledAt;
    }

    public String getSampleComments() {
        return sampleComments;
    }

    public void setSampleComments(String sampleComments) {
        this.sampleComments = sampleComments;
    }

    public WebUser getReceivedCollecter() {
        return receivedCollecter;
    }

    public void setReceivedCollecter(WebUser receivedCollecter) {
        this.receivedCollecter = receivedCollecter;
    }

    public Date getReceivedAt() {
        return receivedAt;
    }

    public void setReceivedAt(Date receivedAt) {
        this.receivedAt = receivedAt;
    }

    public String getReceiveComments() {
        return receiveComments;
    }

    public void setReceiveComments(String receiveComments) {
        this.receiveComments = receiveComments;
    }

    public WebUser getPerformedUser() {
        return performedUser;
    }

    public void setPerformedUser(WebUser performedUser) {
        this.performedUser = performedUser;
    }

    public Date getPerformedAt() {
        return performedAt;
    }

    public void setPerformedAt(Date performedAt) {
        this.performedAt = performedAt;
    }

    public String getPerformComments() {
        return performComments;
    }

    public void setPerformComments(String performComments) {
        this.performComments = performComments;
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

    public Institution getOutsourceInstitution() {
        return outsourceInstitution;
    }

    public void setOutsourceInstitution(Institution outsourceInstitution) {
        this.outsourceInstitution = outsourceInstitution;
    }

    public Double getOutsourcedValue() {
        return outsourcedValue;
    }

    public void setOutsourcedValue(Double outsourcedValue) {
        this.outsourcedValue = outsourcedValue;
    }

    public Boolean getOutsourced() {
        return outsourced;
    }

    public void setOutsourced(Boolean outsourced) {
        this.outsourced = outsourced;
    }

    public WebUser getOutsourcedUser() {
        return outsourcedUser;
    }

    public void setOutsourcedUser(WebUser outsourcedUser) {
        this.outsourcedUser = outsourcedUser;
    }

    public Date getOutsourcedAt() {
        return outsourcedAt;
    }

    public void setOutsourcedAt(Date outsourcedAt) {
        this.outsourcedAt = outsourcedAt;
    }

    public String getOutsourcedComments() {
        return outsourcedComments;
    }

    public void setOutsourcedComments(String outsourcedComments) {
        this.outsourcedComments = outsourcedComments;
    }

    public Department getOutsourcedDepartment() {
        return outsourcedDepartment;
    }

    public void setOutsourcedDepartment(Department outsourcedDepartment) {
        this.outsourcedDepartment = outsourcedDepartment;
    }

    public Institution getOutsourcedInstitution() {
        return outsourcedInstitution;
    }

    public void setOutsourcedInstitution(Institution outsourcedInstitution) {
        this.outsourcedInstitution = outsourcedInstitution;
    }

    public Packege getPackege() {
        return packege;
    }

    public void setPackege(Packege packege) {
        this.packege = packege;
    }

    public Boolean getBarcodeGenerated() {
        return barcodeGenerated;
    }

    public void setBarcodeGenerated(Boolean barcodeGenerated) {
        this.barcodeGenerated = barcodeGenerated;
    }

    public Date getBarcodeGeneratedAt() {
        return barcodeGeneratedAt;
    }

    public void setBarcodeGeneratedAt(Date barcodeGeneratedAt) {
        this.barcodeGeneratedAt = barcodeGeneratedAt;
    }

    public WebUser getBarcodeGeneratedBy() {
        return barcodeGeneratedBy;
    }

    public void setBarcodeGeneratedBy(WebUser barcodeGeneratedBy) {
        this.barcodeGeneratedBy = barcodeGeneratedBy;
    }

    public PatientInvestigationStatus getStatus() {
        return status;
    }

    public void setStatus(PatientInvestigationStatus status) {
        this.status = status;
    }

    public Boolean getSampleSent() {
        return sampleSent;
    }

    public void setSampleSent(Boolean sampleSent) {
        this.sampleSent = sampleSent;
    }

    public WebUser getSampleSentBy() {
        return sampleSentBy;
    }

    public void setSampleSentBy(WebUser sampleSentBy) {
        this.sampleSentBy = sampleSentBy;
    }

    public Date getSampleSentAt() {
        return sampleSentAt;
    }

    public void setSampleSentAt(Date sampleSentAt) {
        this.sampleSentAt = sampleSentAt;
    }

    public String getSampleSentComments() {
        return sampleSentComments;
    }

    public void setSampleSentComments(String sampleSentComments) {
        this.sampleSentComments = sampleSentComments;
    }

    public Boolean getReportDistributed() {
        return reportDistributed;
    }

    public void setReportDistributed(Boolean reportDistributed) {
        this.reportDistributed = reportDistributed;
    }

    public WebUser getReportDistributedBy() {
        return reportDistributedBy;
    }

    public void setReportDistributedBy(WebUser reportDistributedBy) {
        this.reportDistributedBy = reportDistributedBy;
    }

    public Date getReportDistributedAt() {
        return reportDistributedAt;
    }

    public void setReportDistributedAt(Date reportDistributedAt) {
        this.reportDistributedAt = reportDistributedAt;
    }

    public Boolean getReportHandedOver() {
        return reportHandedOver;
    }

    public void setReportHandedOver(Boolean reportHandedOver) {
        this.reportHandedOver = reportHandedOver;
    }

    public WebUser getReportHandedOverBy() {
        return reportHandedOverBy;
    }

    public void setReportHandedOverBy(WebUser reportHandedOverBy) {
        this.reportHandedOverBy = reportHandedOverBy;
    }

    public Date getReportHandedOverAt() {
        return reportHandedOverAt;
    }

    public void setReportHandedOverAt(Date reportHandedOverAt) {
        this.reportHandedOverAt = reportHandedOverAt;
    }

    public Boolean getReportPrinted() {
        return reportPrinted;
    }

    public void setReportPrinted(Boolean reportPrinted) {
        this.reportPrinted = reportPrinted;
    }

    public WebUser getReportPrintedBy() {
        return reportPrintedBy;
    }

    public void setReportPrintedBy(WebUser reportPrintedBy) {
        this.reportPrintedBy = reportPrintedBy;
    }

    public Date getReportPrintedAt() {
        return reportPrintedAt;
    }

    public void setReportPrintedAt(Date reportPrintedAt) {
        this.reportPrintedAt = reportPrintedAt;
    }

    public Boolean getReportReachedCollectingCentre() {
        return reportReachedCollectingCentre;
    }

    public void setReportReachedCollectingCentre(Boolean reportReachedCollectingCentre) {
        this.reportReachedCollectingCentre = reportReachedCollectingCentre;
    }

    public WebUser getReportReachedCollectingCentreBy() {
        return reportReachedCollectingCentreBy;
    }

    public void setReportReachedCollectingCentreBy(WebUser reportReachedCollectingCentreBy) {
        this.reportReachedCollectingCentreBy = reportReachedCollectingCentreBy;
    }

    public Date getReportReachedCollectingCentreAt() {
        return reportReachedCollectingCentreAt;
    }

    public void setReportReachedCollectingCentreAt(Date reportReachedCollectingCentreAt) {
        this.reportReachedCollectingCentreAt = reportReachedCollectingCentreAt;
    }

    public Boolean getSampleAccepted() {
        return sampleAccepted;
    }

    public void setSampleAccepted(Boolean sampleAccepted) {
        this.sampleAccepted = sampleAccepted;
    }

    public WebUser getSampleAcceptedBy() {
        return sampleAcceptedBy;
    }

    public void setSampleAcceptedBy(WebUser sampleAcceptedBy) {
        this.sampleAcceptedBy = sampleAcceptedBy;
    }

    public Date getSampleAcceptedAt() {
        return sampleAcceptedAt;
    }

    public void setSampleAcceptedAt(Date sampleAcceptedAt) {
        this.sampleAcceptedAt = sampleAcceptedAt;
    }

    public Boolean getSampleApproved() {
        return sampleApproved;
    }

    public void setSampleApproved(Boolean sampleApproved) {
        this.sampleApproved = sampleApproved;
    }

    public WebUser getSampleApprovedBy() {
        return sampleApprovedBy;
    }

    public void setSampleApprovedBy(WebUser sampleApprovedBy) {
        this.sampleApprovedBy = sampleApprovedBy;
    }

    public Date getSampleApprovedAt() {
        return sampleApprovedAt;
    }

    public void setSampleApprovedAt(Date sampleApprovedAt) {
        this.sampleApprovedAt = sampleApprovedAt;
    }

    public Boolean getSampleApprovedAndRepeated() {
        return sampleApprovedAndRepeated;
    }

    public void setSampleApprovedAndRepeated(Boolean sampleApprovedAndRepeated) {
        this.sampleApprovedAndRepeated = sampleApprovedAndRepeated;
    }

    public WebUser getSampleApprovedAndRepeatedBy() {
        return sampleApprovedAndRepeatedBy;
    }

    public void setSampleApprovedAndRepeatedBy(WebUser sampleApprovedAndRepeatedBy) {
        this.sampleApprovedAndRepeatedBy = sampleApprovedAndRepeatedBy;
    }

    public Date getSampleApprovedAndRepeatedAt() {
        return sampleApprovedAndRepeatedAt;
    }

    public void setSampleApprovedAndRepeatedAt(Date sampleApprovedAndRepeatedAt) {
        this.sampleApprovedAndRepeatedAt = sampleApprovedAndRepeatedAt;
    }

    public Boolean getSampleCollected() {
        return sampleCollected;
    }

    public void setSampleCollected(Boolean sampleCollected) {
        this.sampleCollected = sampleCollected;
    }

    public WebUser getSampleCollectedBy() {
        return sampleCollectedBy;
    }

    public void setSampleCollectedBy(WebUser sampleCollectedBy) {
        this.sampleCollectedBy = sampleCollectedBy;
    }

    public Date getSampleCollectedAt() {
        return sampleCollectedAt;
    }

    public void setSampleCollectedAt(Date sampleCollectedAt) {
        this.sampleCollectedAt = sampleCollectedAt;
    }

    public Boolean getSampleGenerated() {
        return sampleGenerated;
    }

    public void setSampleGenerated(Boolean sampleGenerated) {
        this.sampleGenerated = sampleGenerated;
    }

    public WebUser getSampleGeneratedBy() {
        return sampleGeneratedBy;
    }

    public void setSampleGeneratedBy(WebUser sampleGeneratedBy) {
        this.sampleGeneratedBy = sampleGeneratedBy;
    }

    public Date getSampleGeneratedAt() {
        return sampleGeneratedAt;
    }

    public void setSampleGeneratedAt(Date sampleGeneratedAt) {
        this.sampleGeneratedAt = sampleGeneratedAt;
    }

    public Boolean getSampleInterfaced() {
        return sampleInterfaced;
    }

    public void setSampleInterfaced(Boolean sampleInterfaced) {
        this.sampleInterfaced = sampleInterfaced;
    }

    public WebUser getSampleInterfacedBy() {
        return sampleInterfacedBy;
    }

    public void setSampleInterfacedBy(WebUser sampleInterfacedBy) {
        this.sampleInterfacedBy = sampleInterfacedBy;
    }

    public Date getSampleInterfacedAt() {
        return sampleInterfacedAt;
    }

    public void setSampleInterfacedAt(Date sampleInterfacedAt) {
        this.sampleInterfacedAt = sampleInterfacedAt;
    }

    public Boolean getSampleRecollected() {
        return sampleRecollected;
    }

    public void setSampleRecollected(Boolean sampleRecollected) {
        this.sampleRecollected = sampleRecollected;
    }

    public WebUser getSampleRecollectedBy() {
        return sampleRecollectedBy;
    }

    public void setSampleRecollectedBy(WebUser sampleRecollectedBy) {
        this.sampleRecollectedBy = sampleRecollectedBy;
    }

    public Date getSampleRecollectedAt() {
        return sampleRecollectedAt;
    }

    public void setSampleRecollectedAt(Date sampleRecollectedAt) {
        this.sampleRecollectedAt = sampleRecollectedAt;
    }

    public Boolean getSampleRejected() {
        return sampleRejected;
    }

    public void setSampleRejected(Boolean sampleRejected) {
        this.sampleRejected = sampleRejected;
    }

    public WebUser getSampleRejectedBy() {
        return sampleRejectedBy;
    }

    public void setSampleRejectedBy(WebUser sampleRejectedBy) {
        this.sampleRejectedBy = sampleRejectedBy;
    }

    public Date getSampleRejectedAt() {
        return sampleRejectedAt;
    }

    public void setSampleRejectedAt(Date sampleRejectedAt) {
        this.sampleRejectedAt = sampleRejectedAt;
    }

    public Boolean getSampleRepeated() {
        return sampleRepeated;
    }

    public void setSampleRepeated(Boolean sampleRepeated) {
        this.sampleRepeated = sampleRepeated;
    }

    public WebUser getSampleRepeatedBy() {
        return sampleRepeatedBy;
    }

    public void setSampleRepeatedBy(WebUser sampleRepeatedBy) {
        this.sampleRepeatedBy = sampleRepeatedBy;
    }

    public Date getSampleRepeatedAt() {
        return sampleRepeatedAt;
    }

    public void setSampleRepeatedAt(Date sampleRepeatedAt) {
        this.sampleRepeatedAt = sampleRepeatedAt;
    }

    public Boolean getSampleResent() {
        return sampleResent;
    }

    public void setSampleResent(Boolean sampleResent) {
        this.sampleResent = sampleResent;
    }

    public WebUser getSampleResentBy() {
        return sampleResentBy;
    }

    public void setSampleResentBy(WebUser sampleResentBy) {
        this.sampleResentBy = sampleResentBy;
    }

    public Date getSampleResentAt() {
        return sampleResentAt;
    }

    public void setSampleResentAt(Date sampleResentAt) {
        this.sampleResentAt = sampleResentAt;
    }

    public Boolean getSampleReverted() {
        return sampleReverted;
    }

    public void setSampleReverted(Boolean sampleReverted) {
        this.sampleReverted = sampleReverted;
    }

    public WebUser getSampleRevertedBy() {
        return sampleRevertedBy;
    }

    public void setSampleRevertedBy(WebUser sampleRevertedBy) {
        this.sampleRevertedBy = sampleRevertedBy;
    }

    public Date getSampleRevertedAt() {
        return sampleRevertedAt;
    }

    public void setSampleRevertedAt(Date sampleRevertedAt) {
        this.sampleRevertedAt = sampleRevertedAt;
    }

    public Staff getSampleTransportedToLabByStaff() {
        return sampleTransportedToLabByStaff;
    }

    public void setSampleTransportedToLabByStaff(Staff sampleTransportedToLabByStaff) {
        this.sampleTransportedToLabByStaff = sampleTransportedToLabByStaff;
    }

    public Department getOrderedDepartment() {
        if (orderedDepartment == null) {
            if (this.getBillItem() != null) {
                if (this.getBillItem().getBill() != null) {
                    orderedDepartment = this.getBillItem().getBill().getFromDepartment();
                }
            }
        }
        return orderedDepartment;
    }

    public void setOrderedDepartment(Department orderedDepartment) {
        this.orderedDepartment = orderedDepartment;
    }

    public Boolean getOrdered() {
        return ordered;
    }

    public void setOrdered(Boolean ordered) {
        this.ordered = ordered;
    }

    public WebUser getOrderedBy() {
        if (orderedBy == null) {
            if (this.getBillItem() != null) {
                if (this.getBillItem().getBill() != null) {
                    orderedBy = this.getBillItem().getBill().getCreater();
                }
            }
        }
        return orderedBy;
    }

    public void setOrderedBy(WebUser orderedBy) {
        this.orderedBy = orderedBy;
    }

    public Date getOrderedAt() {
        if (orderedAt == null) {
            if (this.getBillItem() != null) {
                if (this.getBillItem().getBill() != null) {
                    orderedAt = this.getBillItem().getBill().getCreatedAt();
                }
            }
        }
        return orderedAt;
    }

    public void setOrderedAt(Date orderedAt) {
        this.orderedAt = orderedAt;
    }
}
