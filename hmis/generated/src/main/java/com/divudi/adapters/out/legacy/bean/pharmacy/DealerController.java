package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DealerController implements Serializable {

    public DealerController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private InstitutionFacade ejbFacade;

    private Institution current;

    private List<Institution> items = null;

    List<Institution> dealor = null;

    List<Institution> institutionList;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    public List<Institution> completeDealor(String query) {
        String sql;
        Map m = new HashMap();
        sql = "select c from Institution c where c.retired=false and " + " c.institutionType =:t and (c.name) like :q order by c.name";
        m.put("t", InstitutionType.Dealer);
        m.put("q", ("%" + query.toUpperCase()) + "%");
        institutionList = getEjbFacade().findByJpql(sql, m);
        return institutionList;
    }

    public List<Institution> completeActiveDealor(String query) {
        String sql;
        Map m = new HashMap();
        sql = "select c from Institution c where c.retired=false and c.inactive=false and " + " c.institutionType =:t and (c.name) like :q order by c.name ";
        m.put("t", InstitutionType.Dealer);
        m.put("q", ("%" + query.toUpperCase()) + "%");
        institutionList = getEjbFacade().findByJpql(sql, m);
        return institutionList;
    }

    public List<Institution> getAllDealors() {
        String sql;
        Map m = new HashMap();
        sql = "select c from Institution c where " + " c.institutionType =:t and c.name is not null and c.name <> '' order by c.name";
        m.put("t", InstitutionType.Dealer);
        return getEjbFacade().findByJpql(sql, m);
    }

    public List<Institution> findAllDealors() {
        String sql;
        Map m = new HashMap();
        sql = "select c from Institution c where c.retired=false and " + " c.institutionType =:t and c.name is not null and c.name <> '' order by c.name";
        m.put("t", InstitutionType.Dealer);
        institutionList = getEjbFacade().findByJpql(sql, m);
        return institutionList;
    }

    public void generateCodeForDealor() {
        if(current == null){
            JsfUtil.addErrorMessage("Please select or add a supplier first.");
            return;
        }

        String prefix = configOptionApplicationController.getLongTextValueByKey("Prefix for supplier code generation", "SUP");
        List<Institution> allDealors = findAllDealors();

        // Build HashSet of existing codes for O(1) lookup
        Set<String> existingCodes = new HashSet<>();
        for(Institution dealer : allDealors){
            if(dealer.getInstitutionCode() != null){
                existingCodes.add(dealer.getInstitutionCode().toUpperCase());
            }
        }

        long number = 1;
        String generatedCode;

        // Find the next available code number using O(1) HashSet lookup
        while(true){
            String formattedNumber = String.format("%04d", number);
            generatedCode = prefix + formattedNumber;

            // O(1) check instead of O(n) loop
            if(!existingCodes.contains(generatedCode.toUpperCase())){
                current.setInstitutionCode(generatedCode);
                JsfUtil.addSuccessMessage("Code generated successfully: " + generatedCode);
                return;
            }
            number++;
        }
    }

    public void prepareAdd() {
        current = new Institution();
        current.setInstitutionType(InstitutionType.Dealer);
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if(current.getName() == null || current.getName().isEmpty()){
            JsfUtil.addErrorMessage("Please add name of the supplier.");
            return;
        }

        if(current.getInstitutionCode() == null || current.getInstitutionCode().isEmpty()){
            JsfUtil.addErrorMessage("Please add code of the supplier.");
            return;
        }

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

    public InstitutionFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(InstitutionFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Institution getCurrent() {
        if (current == null) {
            current = new Institution();
            current.setInstitutionType(InstitutionType.Dealer);
        }
        return current;
    }

    public void setCurrent(Institution current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        //      getItems();
        current = null;
        getCurrent();
    }

    public void deletedDealorList() {
        Map m = new HashMap();
        String sql = "SELECT i FROM Institution i where i.retired=true and i.institutionType =:tp" + " order by i.name";
        m.put("tp", InstitutionType.Dealer);
        dealor = getEjbFacade().findByJpql(sql, m);
    }

    private InstitutionFacade getFacade() {
        return ejbFacade;
    }

    public List<Institution> getDealor() {
        return dealor;
    }

    public void setDealor(List<Institution> dealor) {
        this.dealor = dealor;
    }

    public List<Institution> getItems() {
        String sql = ("SELECT i FROM Institution i " + " where i.retired=false and i.institutionType =:tp") + " order by i.name";
        HashMap hm = new HashMap();
        hm.put("tp", InstitutionType.Dealer);
        items = getEjbFacade().findByJpql(sql, hm);
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DealerControllerConverter {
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
