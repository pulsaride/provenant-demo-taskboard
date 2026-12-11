package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemCategoryFacade;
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
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmaceuticalItemCategoryController implements Serializable {

    public PharmaceuticalItemCategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PharmaceuticalItemCategoryFacade ejbFacade;

    private PharmaceuticalItemCategory current;

    private List<PharmaceuticalItemCategory> items = null;

    List<PharmaceuticalItemCategory> pharmaceuticalItemCategoryList = null;

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    public List<PharmaceuticalItemCategory> completeCategory(String qry) {
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        String sql = "select c from PharmaceuticalItemCategory c where " + " c.retired=false and (((c.name) like :n) or ((c.description) like :n)) order by c.name";
        pharmaceuticalItemCategoryList = getFacade().findByJpql(sql, m, 20);
        if (pharmaceuticalItemCategoryList == null) {
            pharmaceuticalItemCategoryList = new ArrayList<>();
        }
        return pharmaceuticalItemCategoryList;
    }

    public void prepareAdd() {
        current = new PharmaceuticalItemCategory();
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (errorCheck()) {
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

    private boolean errorCheck() {
        if (getCurrent() != null) {
            if ((getCurrent().getDescription() == null) || getCurrent().getDescription().isEmpty()) {
                JsfUtil.addErrorMessage("Please Fill Desciption.");
                return false;
            } else {
                String sql;
                Map m = new HashMap();
                sql = (" select c from PharmaceuticalItemCategory c where " + " c.retired=false ") + " and c.description=:dis ";
                m.put("dis", getCurrent().getDescription());
                List<PharmaceuticalItemCategory> list = getFacade().findByJpql(sql, m);
                if (list.size() > 0) {
                    JsfUtil.addErrorMessage(("Category Code " + getCurrent().getDescription()) + " is alredy exsist.");
                    return true;
                } else {
                    return false;
                }
            }
        }
        return false;
    }

    public PharmaceuticalItemCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PharmaceuticalItemCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PharmaceuticalItemCategory getCurrent() {
        if (current == null) {
            current = new PharmaceuticalItemCategory();
        }
        return current;
    }

    public void setCurrent(PharmaceuticalItemCategory current) {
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
        getItems();
        current = null;
        getCurrent();
    }

    private PharmaceuticalItemCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<PharmaceuticalItemCategory> getItems() {
        String sql = (" select c from PharmaceuticalItemCategory c where " + " c.retired=false ") + " order by c.name ";
        items = getFacade().findByJpql(sql);
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PharmaceuticalItemCategoryControllerConverter {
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
