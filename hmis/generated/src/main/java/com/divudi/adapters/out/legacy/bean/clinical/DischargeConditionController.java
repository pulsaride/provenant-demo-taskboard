package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class DischargeConditionController implements Serializable {

    public DischargeConditionController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ClinicalEntityFacade ejbFacade;

    private ClinicalEntity current;

    private List<ClinicalEntity> items = null;

    private String selectText = "";

    public void prepareAdd() {
        current = new ClinicalEntity();
        current.setSymanticType(SymanticType.Discharge_Condition);
    }

    public void saveSelected() {
        current.setSymanticType(SymanticType.Discharge_Condition);
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved");
        }
        recreateModel();
        getItems();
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
        getItems();
        current = null;
        getCurrent();
    }

    public List<ClinicalEntity> getItems() {
        if (items == null) {
            Map m = new HashMap();
            m.put("t", SymanticType.Discharge_Condition);
            String sql = "select c from ClinicalEntity c where c.retired=false and c.symanticType=:t order by c.name";
            items = getFacade().findByJpql(sql, m);
        }
        return items;
    }

    public List<ClinicalEntity> completeDischargeConditions(String qry) {
        if (qry == null) {
            qry = "";
        }
        List<ClinicalEntity> c;
        Map m = new HashMap();
        m.put("t", SymanticType.Discharge_Condition);
        m.put("n", ("%" + qry.trim().toUpperCase()) + "%");
        String sql = "select c from ClinicalEntity c where c.retired=false and upper(c.name) like :n and c.symanticType=:t order by c.name";
        c = getFacade().findByJpql(sql, m, 10);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    private void recreateModel() {
        items = null;
    }

    private ClinicalEntityFacade getFacade() {
        return ejbFacade;
    }

    public ClinicalEntity getCurrent() {
        if (current == null) {
            current = new ClinicalEntity();
        }
        return current;
    }

    public void setCurrent(ClinicalEntity current) {
        this.current = current;
    }

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ClinicalEntityFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ClinicalEntityFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DischargeConditionConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
