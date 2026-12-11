package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Relation;
import com.divudi.adapters.out.legacy.core.facade.RelationFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.JsfUtil.PersistAction;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.ResourceBundle;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class RelationController implements Serializable {

    public RelationController() {
    }

    @Autowired
    @Lazy
    private RelationFacade ejbFacade;

    @Inject
    SessionController sessionController;

    private List<Relation> items = null;

    private Relation current;

    public void prepareAdd() {
        current = new Relation();
        fillItems();
    }

    public void fillItems() {
        String j;
        j = (("select s " + " from Relation s ") + " where s.retired=:ret ") + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        items = getFacade().findByJpql(j, m);
    }

    public void refreshItems() {
        recreateModel();
    }

    public Relation getCurrent() {
        return current;
    }

    public void setCurrent(Relation current) {
        this.current = current;
    }

    protected void setEmbeddableKeys() {
    }

    protected void initializeEmbeddableKey() {
    }

    private RelationFacade getFacade() {
        return ejbFacade;
    }

    public Relation prepareCreate() {
        current = new Relation();
        initializeEmbeddableKey();
        return current;
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void create() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void update() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void destroy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for destroy — see lower::lir's module docs");
    }

    public List<Relation> getItems() {
        if (items == null) {
            String j = "select r from Relation r where r.retired=false order by r.orderNo";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public List<Relation> getItemsIncluding(Relation relation) {
        List<Relation> itemsIncludingRelation = new ArrayList<>(getItems());
        if (relation != null && !itemsIncludingRelation.contains(relation)) {
            itemsIncludingRelation.add(relation);
        }
        return itemsIncludingRelation;
    }

    public Relation fetchRelationByName(String relationName) {
        String j = "select r from Relation r where r.name=:relationName";
        Map m = new HashMap();
        m.put("relationName", relationName);
        Relation relation = getFacade().findFirstByJpql(j, m);
        if (relation == null) {
            relation = new Relation();
            relation.setName(relationName);
            relation.setCreatedAt(new Date());
            relation.setCreater(sessionController.getLoggedUser());
            getFacade().create(relation);
        }
        relation.setRetired(false);
        getFacade().edit(relation);
        return relation;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(sessionController.getLoggedUser());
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

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(sessionController.getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        fillItems();
    }

    // TODO(body: ejb_exception_catch_not_carried)
    private void persist(PersistAction persistAction, String successMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persist — see lower::lir's module docs");
    }

    public Relation getRelation(java.lang.Long id) {
        return getFacade().find(id);
    }

    public List<Relation> getItemsAvailableSelectMany() {
        return getFacade().findAll();
    }

    public List<Relation> getItemsAvailableSelectOne() {
        return getFacade().findAll();
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class RelationControllerConverter {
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
