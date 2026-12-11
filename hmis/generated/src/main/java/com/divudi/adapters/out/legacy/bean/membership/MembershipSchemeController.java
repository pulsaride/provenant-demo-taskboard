package com.divudi.adapters.out.legacy.bean.membership;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.membership.MembershipScheme;
import com.divudi.adapters.out.legacy.core.facade.MembershipSchemeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class MembershipSchemeController implements Serializable {

    public MembershipSchemeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private MembershipSchemeFacade ejbFacade;

    List<MembershipScheme> selectedItems;

    private MembershipScheme current;

    private List<MembershipScheme> items = null;

    String selectText = "";

    Institution lastInstitution;

    public List<MembershipScheme> completeMembershipScheme(String qry) {
        List<MembershipScheme> c;
        HashMap hm = new HashMap();
        String sql = "select c from MembershipScheme c where c.retired=false and (c.name) " + " like :q order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        c = getFacade().findByJpql(sql, hm);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<MembershipScheme> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from MembershipScheme c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new MembershipScheme();
        fillItems();
    }

    public String navigateToMembershipScheme() {
        prepareAdd();
        return "/admin/pricing/membership/membership_scheme?faces-redirect=true";
    }

    public void setSelectedItems(List<MembershipScheme> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
//        getCurrent().setInstitution(getSessionController().getInstitution());
//        if (getCurrent().getCode() == null || getCurrent().getCode().equals("")) {
//            JsfUtil.addErrorMessage("Please Select Code Like \"LM\"");
//            return;
//        }
//        if (getCurrent().getCode().length() > 2) {
//            JsfUtil.addErrorMessage("Please Set Code Using 2 Charactors");
//            return;
//        }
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
        fillItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public MembershipSchemeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(MembershipSchemeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public MembershipScheme getCurrent() {
        if (current == null) {
            current = new MembershipScheme();
        }
        return current;
    }

    public void setCurrent(MembershipScheme current) {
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
        fillItems();
        current = null;
        getCurrent();
    }

    private MembershipSchemeFacade getFacade() {
        return ejbFacade;
    }

    public List<MembershipScheme> getItems() {
        if (items == null) {
            fillItems();
        }
        return items;
    }

    public MembershipScheme fetchMembershipByName(String membershipName) {
        String j;
        j = "select s "
                + " from MembershipScheme s "
                + " where s.retired=:ret "
                + " and s.name=:mn ";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("mn", membershipName);
        MembershipScheme ms = getFacade().findFirstByJpql(j, m);
        if (ms == null) {
            ms = new MembershipScheme();
            ms.setName(membershipName);
            ms.setCreatedAt(new Date());
            ms.setCreater(sessionController.getLoggedUser());
            ms.setInstitution(sessionController.getInstitution());
            getFacade().create(ms);
        }
        return ms;
    }

    public void fillItems() {
        String j;
        j = (("select s " + " from MembershipScheme s ") + " where s.retired=:ret ") + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        items = getFacade().findByJpql(j, m);
    }

    public List<MembershipScheme> getPersonalSchemes() {
        String j = "select s from MembershipScheme s where s.retired=:ret and s.institution is null order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public List<MembershipScheme> getCorporateSchemes() {
        String j = "select s from MembershipScheme s where s.retired=:ret and s.institution is not null order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public Institution getLastInstitution() {
        return lastInstitution;
    }

    public void setLastInstitution(Institution lastInstitution) {
        this.lastInstitution = lastInstitution;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MembershipSchemeControllerConverter {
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
