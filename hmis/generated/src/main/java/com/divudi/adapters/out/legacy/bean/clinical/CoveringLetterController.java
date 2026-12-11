package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.clinical.CoveringLetterRecordType;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.core.data.dto.CoveringLetterRowDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.clinical.CoveringLetter;
import com.divudi.core.entity.clinical.CoveringLetterItem;
import com.divudi.core.entity.clinical.DocumentTemplate;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.CoveringLetterFacade;
import com.divudi.adapters.out.legacy.core.facade.DocumentTemplateFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.CoveringLetterService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "coveringLetterController")
@SessionScope
public class CoveringLetterController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String BATCH_PAGE = "/covering_letters/covering_letter_batch?faces-redirect=true";

    private static final String LIST_PAGE = "/covering_letters/covering_letter_list?faces-redirect=true";

    private static final String PRINT_PAGE = "/covering_letters/covering_letter_print?faces-redirect=true";

    @Autowired
    @Lazy
    private CoveringLetterService coveringLetterService;

    @Autowired
    @Lazy
    private CoveringLetterFacade coveringLetterFacade;

    @Autowired
    @Lazy
    private DocumentTemplateFacade documentTemplateFacade;

    private final SessionController sessionController;

    private CoveringLetterRecordType recordType = CoveringLetterRecordType.Admission;

    private Institution issuingInstitution;

    private Institution creditCompany;

    private Patient patient;

    private Date fromDate;

    private Date toDate;

    private AdmissionType admissionType;

    private Department department;

    private boolean onlyUnsettled = false;

    private List<CoveringLetterRowDTO> rows = new ArrayList<>();

    private List<CoveringLetterRowDTO> selectedRows = new ArrayList<>();

    private List<DocumentTemplate> templates;

    private DocumentTemplate selectedTemplate;

    private CoveringLetter current;

    private Date searchFromDate;

    private Date searchToDate;

    private Institution searchCreditCompany;

    private String searchReferenceNo;

    private List<CoveringLetter> letters = new ArrayList<>();

    private CoveringLetter selectedLetter;

    private String cancelComment;

    public CoveringLetterController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public String navigateToCoveringLetterBatch() {
        Calendar c = Calendar.getInstance();
        c.set(Calendar.DAY_OF_MONTH, 1);
        c.set(Calendar.HOUR_OF_DAY, 0);
        c.set(Calendar.MINUTE, 0);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        fromDate = c.getTime();
        toDate = new Date();
        recordType = CoveringLetterRecordType.Admission;
        onlyUnsettled = false;
        issuingInstitution = sessionController.getInstitution();
        creditCompany = null;
        patient = null;
        admissionType = null;
        department = null;
        rows = new ArrayList<>();
        selectedRows = new ArrayList<>();
        selectedTemplate = null;
        current = null;
        templates = null;
        getTemplates();
        return BATCH_PAGE;
    }

    public String navigateToCoveringLetterList() {
        Calendar c = Calendar.getInstance();
        searchToDate = c.getTime();
        c.add(Calendar.DAY_OF_MONTH, -30);
        c.set(Calendar.HOUR_OF_DAY, 0);
        c.set(Calendar.MINUTE, 0);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        searchFromDate = c.getTime();
        searchCreditCompany = null;
        searchReferenceNo = null;
        selectedLetter = null;
        cancelComment = null;
        searchLetters();
        return LIST_PAGE;
    }

    public void fillRows() {
        selectedRows = new ArrayList<>();
        rows = new ArrayList<>();
        if (creditCompany == null) {
            JsfUtil.addErrorMessage("Select a credit company");
            return;
        }
        if ((fromDate == null) || (toDate == null)) {
            JsfUtil.addErrorMessage("Select the date range");
            return;
        }
        rows = fetchRows();
        coveringLetterService.markAlreadyInLetter(rows);
        if (rows.isEmpty()) {
            JsfUtil.addErrorMessage("No records found");
        }
    }

    private List<CoveringLetterRowDTO> fetchRows() {
        if (recordType == CoveringLetterRecordType.OpdBill) {
            return coveringLetterService.fetchOpdBillRows(creditCompany, patient, fromDate, toDate, onlyUnsettled);
        }
        return coveringLetterService.fetchAdmissionRows(creditCompany, patient, fromDate, toDate, admissionType, department, onlyUnsettled);
    }

    private String refreshSelectedRows(List<CoveringLetterRowDTO> selected) {
        Map<Long, CoveringLetterRowDTO> fresh = new HashMap<>();
        for (CoveringLetterRowDTO f : fetchRows()) {
            fresh.put(f.getId(), f);
        }
        for (CoveringLetterRowDTO r : selected) {
            CoveringLetterRowDTO f = fresh.get(r.getId());
            if (f == null) {
                return r.getRefNo() + " no longer matches the filters (it may have been settled, cancelled or "
                        + "changed). Press Fill again.";
            }
            r.setRefNo(f.getRefNo());
            r.setDate(f.getDate());
            r.setPatientName(f.getPatientName());
            r.setPolicyNo(f.getPolicyNo());
            r.setAmount(f.getAmount());
            r.setCompanyAmount(f.getCompanyAmount());
        }
        return null;
    }

    public void recordTypeChanged() {
        rows = new ArrayList<>();
        selectedRows = new ArrayList<>();
    }

    // TODO(body: retention_calls_stubbed_member:createLetter)
    public String generateLetter() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateLetter — see lower::lir's module docs");
    }

    public double getSelectedTotal() {
        double t = 0;
        if (selectedRows != null) {
            for (CoveringLetterRowDTO r : selectedRows) {
                if (r != null && r.getAmount() != null) {
                    t += r.getAmount();
                }
            }
        }
        return t;
    }

    public String navigateBackFromPrint() {
        if (creditCompany != null && fromDate != null && toDate != null) {
            fillRows();
        }
        return BATCH_PAGE;
    }

    public void searchLetters() {
        Map<String, Object> m = new HashMap<>();
        StringBuilder j = new StringBuilder("select l from CoveringLetter l where l.retired=false ");
        if (searchFromDate != null && searchToDate != null) {
            j.append("and l.createdAt between :fd and :td ");
            m.put("fd", searchFromDate);
            m.put("td", searchToDate);
        }
        if (searchCreditCompany != null) {
            j.append("and l.creditCompany=:cc ");
            m.put("cc", searchCreditCompany);
        }
        if (searchReferenceNo != null && !searchReferenceNo.trim().isEmpty()) {
            j.append("and upper(l.referenceNo) like :rn ");
            m.put("rn", "%" + searchReferenceNo.trim().toUpperCase() + "%");
        }
        j.append("order by l.id desc");
        letters = coveringLetterFacade.findByJpql(j.toString(), m, TemporalType.TIMESTAMP);
        if (letters == null) {
            letters = new ArrayList<>();
        }
    }

    public String reprint(CoveringLetter l) {
        if (l == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        current = l;
        return PRINT_PAGE;
    }

    public void cancelSelectedLetter() {
        if (selectedLetter == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        if (cancelComment == null || cancelComment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("A comment is required to cancel a letter");
            return;
        }
        Date now = new Date();
        selectedLetter.setRetired(true);
        selectedLetter.setRetirer(sessionController.getLoggedUser());
        selectedLetter.setRetiredAt(now);
        selectedLetter.setRetireComments(cancelComment.trim());
        for (CoveringLetterItem i : selectedLetter.getItems()) {
            i.setRetired(true);
        }
        coveringLetterFacade.edit(selectedLetter);
        JsfUtil.addSuccessMessage("Letter " + selectedLetter.getReferenceNo() + " cancelled");
        selectedLetter = null;
        cancelComment = null;
        searchLetters();
    }

    public List<CoveringLetterRecordType> getRecordTypes() {
        return Arrays.asList(CoveringLetterRecordType.values());
    }

    @SuppressWarnings(value = "unchecked")
    public List<DocumentTemplate> getTemplates() {
        if (templates == null) {
            Map<String, Object> m = new HashMap<>();
            m.put("ret", false);
            m.put("type", DocumentTemplateType.CoveringLetter);
            templates = documentTemplateFacade.findByJpql("select c from DocumentTemplate c " + "where c.retired=:ret and c.type=:type order by c.name", m);
            if (templates == null) {
                templates = new ArrayList<>();
            }
        }
        return templates;
    }

    public CoveringLetterRecordType getRecordType() {
        return recordType;
    }

    public void setRecordType(CoveringLetterRecordType recordType) {
        this.recordType = recordType;
    }

    public Institution getIssuingInstitution() {
        return issuingInstitution;
    }

    public void setIssuingInstitution(Institution issuingInstitution) {
        this.issuingInstitution = issuingInstitution;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public boolean isOnlyUnsettled() {
        return onlyUnsettled;
    }

    public void setOnlyUnsettled(boolean onlyUnsettled) {
        this.onlyUnsettled = onlyUnsettled;
    }

    public List<CoveringLetterRowDTO> getRows() {
        return rows;
    }

    public void setRows(List<CoveringLetterRowDTO> rows) {
        this.rows = rows;
    }

    public List<CoveringLetterRowDTO> getSelectedRows() {
        if (selectedRows == null) {
            selectedRows = new ArrayList<>();
        }
        return selectedRows;
    }

    public void setSelectedRows(List<CoveringLetterRowDTO> selectedRows) {
        this.selectedRows = selectedRows;
    }

    public DocumentTemplate getSelectedTemplate() {
        return selectedTemplate;
    }

    public void setSelectedTemplate(DocumentTemplate selectedTemplate) {
        this.selectedTemplate = selectedTemplate;
    }

    public CoveringLetter getCurrent() {
        return current;
    }

    public void setCurrent(CoveringLetter current) {
        this.current = current;
    }

    public Date getSearchFromDate() {
        return searchFromDate;
    }

    public void setSearchFromDate(Date searchFromDate) {
        this.searchFromDate = searchFromDate;
    }

    public Date getSearchToDate() {
        return searchToDate;
    }

    public void setSearchToDate(Date searchToDate) {
        this.searchToDate = searchToDate;
    }

    public Institution getSearchCreditCompany() {
        return searchCreditCompany;
    }

    public void setSearchCreditCompany(Institution searchCreditCompany) {
        this.searchCreditCompany = searchCreditCompany;
    }

    public String getSearchReferenceNo() {
        return searchReferenceNo;
    }

    public void setSearchReferenceNo(String searchReferenceNo) {
        this.searchReferenceNo = searchReferenceNo;
    }

    public List<CoveringLetter> getLetters() {
        return letters;
    }

    public void setLetters(List<CoveringLetter> letters) {
        this.letters = letters;
    }

    public CoveringLetter getSelectedLetter() {
        return selectedLetter;
    }

    public void setSelectedLetter(CoveringLetter selectedLetter) {
        this.selectedLetter = selectedLetter;
    }

    public String getCancelComment() {
        return cancelComment;
    }

    public void setCancelComment(String cancelComment) {
        this.cancelComment = cancelComment;
    }
}
