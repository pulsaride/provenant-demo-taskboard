package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InpatientClinicalDataController;
import com.divudi.domain.core.data.clinical.CoveringLetterColumn;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.clinical.DocumentTemplate;
import com.divudi.adapters.out.legacy.core.facade.DocumentTemplateFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DocumentTemplateController implements Serializable {

    public DocumentTemplateController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    InpatientClinicalDataController inpatientClinicalDataController;

    @Autowired
    @Lazy
    private DocumentTemplateFacade ejbFacade;

    private DocumentTemplate current;

    private List<DocumentTemplate> items = null;

    public ArrayList<DocumentTemplateType> getDocumentTemplateTypes() {
        return new ArrayList<>(Arrays.asList(DocumentTemplateType.values()));
    }

    public List<DocumentTemplate> completeDocumentTemplate(String qry) {
        List<DocumentTemplate> c;
        Map m = new HashMap();
        m.put("ret", false);
        m.put("n", ("%" + qry) + "%");
        String sql;
        sql = (((("select c " + " from DocumentTemplate c ") + " where c.retired=:ret ") + " and c.name like :n ") + " and c.symanticType=:t ") + " order by c.name";
        c = getFacade().findByJpql(sql, m, 10);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<DocumentTemplate> fillAllItems() {
        return fillAllItems(null);
    }

    public List<DocumentTemplate> fillAllItems(WebUser u) {
        Map m = new HashMap();
        m.put("ret", false);
        String j;
        j = ("select c " + " from DocumentTemplate c ") + " where c.retired=:ret ";
        if (u != null) {
            j += " and c.webUser=:u ";
            m.put("u", u);
        }
        j += " order by c.name";
        return getFacade().findByJpql(j, m);
    }

    public List<DocumentTemplate> fillByType(DocumentTemplateType type) {
        Map m = new HashMap();
        m.put("ret", false);
        m.put("type", type);
        String j = (("select c from DocumentTemplate c " + "where c.retired=:ret ") + "and c.type=:type ") + "order by c.name";
        return getFacade().findByJpql(j, m);
    }

    public String navigateToAddNewUserDocumentTemplate() {
        current = new DocumentTemplate();
        current.setWebUser(sessionController.getLoggedUser());
        current.setContents(generateDefaultTemplateContents());
        return "/emr/settings/document_template?faces-redirect=true";
    }

    public String generateDefaultTemplateContents() {
        String contents = "";
        contents = (((((((((((((((((((((((((((((((" Name : {name}<br/>" + "Age : {age}<br/>") + "Sex : {sex}<br/>") + "Address : {address}<br/>") + "Phone : {phone}<br/>") + "Medicines : {medicines}<br/>") + "Comments : {comments}<br/>") + "Outdoor : {outdoor}<br/>") + "Indoor : {indoor}<br/>") + "Order Tests For Visit : {ix}<br/>") + "Order Tests For Visit Same Line: {ix-same-line}<br/>") + "Plan of Action : {pa}<br/>") + "Past Diagnosis : {past-dx}<br/>") + "Visit Diagnosis : {visit-dx}<br/>") + "Routine Medicines : {routine-medicines}<br/>") + "Allergies : {allergies}<br/>") + "Visit Date : {visit-date}<br/>") + "Height : {height}<br/>") + "Weight : {weight}<br/>") + "BMI : {bmi}<br/>") + "Blood Pressure : {bp}<br/>") + "Pulse Rate : {pr}<br/>") + "Blood Pressure and Pulse Rate Same Line: {bp-pr-sameLine}<br/>") + "Peak Flow Rate : {pfr}<br/>") + "Respiratory Rate : {rr}<br/>") + "Saturation : {sat}<br/>") + "Patient's Name : {patient_name}<br/>") + "Patient's Age : {patient_age}<br/>") + "Patient's PHN Number : {patient_phn_number}<br/>") + "Patient's National Identity Card Number : {patient_nic}<br/>") + "Medical Start Date : {medical_start_date}<br/>") + "Medical End Days : {medical_end_days}<br/>") + "Duration of Medical Certificate : {medical_certificate_duration}<br/>";
        return contents;
    }

    public String navigateToEditUserDocumentTemplates() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return "";
        }
        return "/emr/settings/document_template?faces-redirect=true";
    }

    public String navigateToListUserDocumentTemplate() {
        items = fillAllItems(null);
        return "/emr/settings/document_templates?faces-redirect=true";
    }

    public String navigateToAddDiagnosisCardTemplate() {
        current = new DocumentTemplate();
        current.setWebUser(sessionController.getLoggedUser());
        current.setType(DocumentTemplateType.InpatientDiagnosisCard);
        current.setContents(generateDefaultTemplateContents());
        return "/emr/settings/document_template?faces-redirect=true";
    }

    public String navigateToListDiagnosisCardTemplates() {
        items = fillByType(DocumentTemplateType.InpatientDiagnosisCard);
        return "/emr/settings/document_templates?faces-redirect=true";
    }

    public String navigateToAddLetterTemplate() {
        current = new DocumentTemplate();
        current.setWebUser(sessionController.getLoggedUser());
        current.setType(DocumentTemplateType.InpatientLetter);
        current.setContents(generateDefaultLetterTemplateContents());
        return "/emr/settings/document_template?faces-redirect=true";
    }

    public String generateDefaultLetterTemplateContents() {
        return ((((((((((((("Date: {letter_date}<br/>" + "To: {credit_company}<br/>") + "{credit_company_address}<br/><br/>") + "Dear Sir/Madam,<br/><br/>") + "Re: {patient_name} ({patient_age} / {patient_sex})<br/>") + "BHT No: {bht}<br/>") + "Policy No: {policy_no}<br/>") + "Reference No: {reference_no}<br/><br/>") + "Date of Admission: {doa}<br/>") + "Admitting Doctor: {doctor}<br/>") + "Final Bill Value: {final_bill}<br/><br/>") + "Please find the covering letter for the above admission.<br/><br/>") + "Yours faithfully,<br/>") + "{institution}<br/>") + "{department}<br/>";
    }

    public String navigateToListLetterTemplates() {
        items = fillByType(DocumentTemplateType.InpatientLetter);
        return "/emr/settings/document_templates?faces-redirect=true";
    }

    public String navigateToAddCoveringLetterTemplate() {
        current = new DocumentTemplate();
        current.setWebUser(sessionController.getLoggedUser());
        current.setType(DocumentTemplateType.CoveringLetter);
        current.setContents(generateDefaultCoveringLetterTemplateContents());
        return "/emr/settings/document_template?faces-redirect=true";
    }

    public String generateDefaultCoveringLetterTemplateContents() {
        return ((((((("Date: {letter_date}<br/>" + "Reference No: {reference_no}<br/><br/>") + "To: {credit_company}<br/>") + "{credit_company_address}<br/><br/>") + "Dear Sir/Madam,<br/><br/>") + "Please find below the details of the records included in this letter.<br/><br/>") + "{rows_table}<br/>") + "Yours faithfully,<br/>") + "{issuer}<br/>";
    }

    public String navigateToListCoveringLetterTemplates() {
        items = fillByType(DocumentTemplateType.CoveringLetter);
        return "/emr/settings/document_templates?faces-redirect=true";
    }

    public List<CoveringLetterColumn> getCoveringLetterColumns() {
        return Arrays.asList(CoveringLetterColumn.values());
    }

    public void saveUserDocumentTemplate() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return;
        }
         
        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Template name is required");
            return;
        }

        if (current.getType() == null) {
            JsfUtil.addErrorMessage("Template type is required");
            return;
        }
        
        if (current.getWebUser() == null) {
            current.setWebUser(sessionController.getLoggedUser());
        }
        saveSelected();
        fillAllItems(null);
        inpatientClinicalDataController.refreshDiagnosisCardTemplates();
        inpatientClinicalDataController.refreshLetterTemplates();
    }

    public void removeUserDocumentTemplate() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return;
        }
        current.setWebUser(sessionController.getLoggedUser());
        delete();
        fillAllItems(sessionController.getLoggedUser());
        inpatientClinicalDataController.refreshDiagnosisCardTemplates();
        inpatientClinicalDataController.refreshLetterTemplates();
        JsfUtil.addSuccessMessage("Saved");
    }

    private void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved");
        }
        items = null;
    }

    public DocumentTemplateFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public DocumentTemplate getCurrent() {
        if (current == null) {
            current = new DocumentTemplate();
        }
        return current;
    }

    public void setCurrent(DocumentTemplate current) {
        this.current = current;
    }

    private void delete() {
        if (current != null) {
            current.setRetired(true);
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        items = null;
        current = null;
    }

    private DocumentTemplateFacade getFacade() {
        return ejbFacade;
    }

    public List<DocumentTemplate> getItems() {
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DocumentTemplateConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
