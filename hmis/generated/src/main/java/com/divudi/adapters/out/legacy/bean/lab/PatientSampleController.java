package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class PatientSampleController implements Serializable {

    public PatientSampleController() {
    }

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PatientSampleFacade ejbFacade;

    private PatientSample current;

    private List<PatientSample> items = null;

    private Date fromDate;

    private Date toDate;

    public List<PatientSample> fillAllItems() {
        String j = (("select s " + " from PatientSample s ") + " where s.retired=:ret ") + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public void prepareAdd() {
        current = new PatientSample();
    }

    private void recreateModel() {
        items = null;
    }

    public String navigateToPrintBarcodes(PatientSample pts) {
        items = new ArrayList<>();
        return "/lab/patient_sample_print?faces-rediret=true;";
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void savePatientSample(PatientSample pts) {
        if(pts==null){
            return;
        }
        if (pts.getId() != null) {
            getFacade().edit(pts);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            pts.setCreatedAt(new Date());
            pts.setCreater(getSessionController().getLoggedUser());
            getFacade().create(pts);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public PatientSample findAndCreatePatientSampleByName(String qry) {
        PatientSample s;
        String jpql;
        jpql = "select s from "
                + " PatientSample s "
                + " where s.retired=:ret "
                + " and s.name=:name "
                + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        s = getFacade().findFirstByJpql(jpql, m);
        if (s == null) {
            s = new PatientSample();
            s.setCreatedAt(new Date());
            getFacade().create(s);
        }
        return s;
    }

    private PatientSampleFacade getEjbFacade() {
        return ejbFacade;
    }

    private SessionController getSessionController() {
        return sessionController;
    }

    public PatientSample getCurrent() {
        if (current == null) {
            current = new PatientSample();
        }
        return current;
    }

    public String navigateToViewPatientSample(PatientSample ps) {
        if (ps == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return null;
        }
        current = ps;
        return "/lab/patient_sample?faces-redirect=true";
    }

    public String navigateToEditPatientSample(Long sampleId) {
        PatientSample sample = getFacade().find(sampleId);
        return navigateToEditPatientSample(sample);
    }

    public String navigateToEditPatientSample(PatientSample ps) {
        if (ps == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return null;
        }
        current = ps;
        return "/lab/patient_sample_edit?faces-redirect=true";
    }

    public PatientSample getAnyPatientSample() {
        return getItems().get(0);
    }

    public void setCurrent(PatientSample current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
//            current.setRetired(true);
//            current.setRetiredAt(new Date());
//            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
    }

    public String navigateToListPatientSamples() {
        return "/lab/patient_samples?faces-redirect=true";
    }

    private PatientSampleFacade getFacade() {
        return ejbFacade;
    }

    public List<PatientSample> getItems() {
        return items;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void listPatientSamples() {
        PatientSample s = new PatientSample();
        String jpql;
        jpql = "select s from "
                + " PatientSample s "
                + " where s.createdAt between :fd and :td "
                + " order by s.id";
        Map m = new HashMap();
        m.put("fd", fromDate);
        m.put("td", toDate);
        items = getFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
        if (s == null) {
            s = new PatientSample();
            s.setCreatedAt(new Date());
            getFacade().create(s);
        }
    }

    public List<PatientSample> listPatientSamples(PatientInvestigation pi) {
        String jpql;
        jpql = (("select s from " + " PatientSample s ") + " where patientInvestigation=:pi ") + " order by s.id";
        Map m = new HashMap();
        m.put("pi", pi);
        return getFacade().findByJpql(jpql, m);
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SampleControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(java.lang.Long value) {
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
