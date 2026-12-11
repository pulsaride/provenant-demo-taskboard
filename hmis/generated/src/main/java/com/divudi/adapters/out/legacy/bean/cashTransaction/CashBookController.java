package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.cashTransaction.CashBook;
import com.divudi.adapters.out.legacy.core.facade.CashBookFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class CashBookController implements Serializable {

    public CashBookController() {
    }

    @Autowired
    @Lazy
    private CashBookFacade cashbookFacade;

    @Inject
    private SessionController sessionController;

    private CashBook cashBook;

    @Deprecated
    public CashBook findAndSaveCashBookBySite(Institution site, Institution ins, Department dept) {
        if (site == null) {
            return null;
        }
        if (ins == null) {
            return null;
        }
        if (dept == null) {
            return null;
        }
        String sql;
        Map m = new HashMap();
        m.put("ins", ins);
        m.put("dept", dept);
        m.put("site", site);
        m.put("ret", false);
        sql = (((("select cb " + " from CashBook cb ") + " where cb.institution=:ins") + " and cb.department=:dept") + " and cb.site=:site") + " and cb.retired=:ret";
        CashBook cb = cashbookFacade.findFirstByJpql(sql, m);
        if (cb == null) {
            cb = new CashBook();
            cb.setInstitution(ins);
            cb.setDepartment(dept);
            cb.setSite(site);
            cashbookFacade.create(cb);
        }
        return cb;
    }

    public String getCashBookLabel(CashBook cb) {
        if (cb == null) {
            return "";
        }
        String dept = (cb.getDepartment() != null && cb.getDepartment().getName() != null) ? cb.getDepartment().getName() : "";
        String inst = (cb.getInstitution() != null && cb.getInstitution().getName() != null) ? cb.getInstitution().getName() : "";
        return dept + " - " + inst;
    }

    public List<CashBook> completeCashBook(String qry) {
        String jpql = (((("select cb from CashBook cb " + " where cb.retired = false ") + " and (UPPER(cb.Name) like :q ") + " or UPPER(cb.department.name) like :q ") + " or UPPER(cb.institution.name) like :q) ") + " order by cb.department.name";
        Map<String, Object> params = new HashMap<>();
        params.put("q", ("%" + qry.toUpperCase()) + "%");
        return cashbookFacade.findByJpql(jpql, params);
    }

    public CashBookFacade getCashbookFacade() {
        return cashbookFacade;
    }

    public void setCashbookFacade(CashBookFacade CashbookFacade) {
        this.cashbookFacade = CashbookFacade;
    }

    public CashBook getCashBook() {
        return cashBook;
    }

    public void setCashBook(CashBook cashBook) {
        this.cashBook = cashBook;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class CashBookConverter {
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
