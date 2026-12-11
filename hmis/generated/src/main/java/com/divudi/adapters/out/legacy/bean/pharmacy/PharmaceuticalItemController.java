package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.pharmacy.PharmaceuticalItem;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PharmaceuticalItemController implements Serializable {

    @Autowired
    @Lazy
    private PharmaceuticalItemFacade pharmaceuticalItemFacade;

    private PharmaceuticalItem pharmaceuticalItem;

    @Autowired
    @Lazy
    private PharmaceuticalItemFacade ejbFacade;

    public List<PharmaceuticalItem> completeItem(String qry) {
        String jpql = ((("select c " + " from PharmaceuticalItem c ") + " where c.retired=:ret ") + " and c.name like :qry") + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("qry", ("%" + qry) + "%");
        return pharmaceuticalItemFacade.findByJpql(jpql, m);
    }

    public PharmaceuticalItemFacade getPharmaceuticalItemFacade() {
        return pharmaceuticalItemFacade;
    }

    public void setPharmaceuticalItemFacade(PharmaceuticalItemFacade pharmaceuticalItemFacade) {
        this.pharmaceuticalItemFacade = pharmaceuticalItemFacade;
    }

    public PharmaceuticalItem getPharmaceuticalItem() {
        return pharmaceuticalItem;
    }

    public void setPharmaceuticalItem(PharmaceuticalItem pharmaceuticalItem) {
        this.pharmaceuticalItem = pharmaceuticalItem;
    }

    public PharmaceuticalItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PharmaceuticalItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PharmaceuticalItemConverter {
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
