package com.divudi.adapters.out.legacy.bean.common.membership;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Family;
import com.divudi.core.entity.FamilyMember;
import com.divudi.adapters.out.legacy.core.facade.FamilyFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyMemberFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class FamilyController implements Serializable {

    public FamilyController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private FamilyFacade ejbFacade;

    @Autowired
    @Lazy
    FamilyMemberFacade familyMemberFacade;

    private Family current;

    private List<Family> families = null;

    private List<FamilyMember> members = null;

    public String navigateToListFamilies() {
        families = fetchAllFamilies();
        return "/membership/analytics/lists/families?faces-redirect=true";
    }

    public String navigateToListFamilyMembers() {
        members = fetchAllMembers();
        return "/membership/analytics/lists/members?faces-redirect=true";
    }

    public List<Family> fetchAllFamilies() {
        String jpql = (("select f " + " from Family f ") + " where f.retired=:ret ") + " order by f.membershipCardNo";
        Map m = new HashMap();
        m.put("ret", false);
        return ejbFacade.findByJpql(jpql, m);
    }

    public List<FamilyMember> fetchAllMembers() {
        String jpql = (("select fm " + " from FamilyMember fm ") + " where fm.retired=:ret ") + " order by fm.id";
        Map m = new HashMap();
        m.put("ret", false);
        return familyMemberFacade.findByJpql(jpql, m);
    }

    public void save(Family family) {
        if (family == null) {
            return;
        }
        if (family.getId() != null) {
            getFacade().edit(family);
        } else {
            family.setCreatedAt(new Date());
            family.setCreater(sessionController.getLoggedUser());
            getFacade().create(family);
        }
    }

    public FamilyFacade getEjbFacade() {
        return ejbFacade;
    }

    public Family getCurrent() {
        if (current == null) {
            current = new Family();
        }
        return current;
    }

    public void setCurrent(Family current) {
        this.current = current;
    }

    private FamilyFacade getFacade() {
        return ejbFacade;
    }

    public List<FamilyMember> getMembers() {
        return members;
    }

    public void setMembers(List<FamilyMember> members) {
        this.members = members;
    }

    public List<Family> getFamilies() {
        return families;
    }

    public void setFamilies(List<Family> families) {
        this.families = families;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class FamilyConverter {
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
