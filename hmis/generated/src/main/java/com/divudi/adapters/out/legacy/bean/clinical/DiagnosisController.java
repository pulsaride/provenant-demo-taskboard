package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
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

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class DiagnosisController implements Serializable {

    public DiagnosisController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ClinicalEntityFacade ejbFacade;

    List<ClinicalEntity> selectedItems;

    private ClinicalEntity current;

    private List<ClinicalEntity> items = null;

    String selectText = "";

    public String navigateToManageDiagnoses() {
        return "/emr/admin/diagnoses?faces-redirect=true";
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    public List<ClinicalEntity> completeDiagnosis(String qry) {
        List<ClinicalEntity> c;
        Map m = new HashMap();
        m.put("t", SymanticType.Disease_or_Syndrome);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        String sql;
        sql = "select c from ClinicalEntity c where c.retired=false and (c.name) like :n and c.symanticType=:t order by c.name";
        c = getFacade().findByJpql(sql, m, 10);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public ClinicalEntity findAndSaveDiagnosis(String dxName) {
        ClinicalEntity c;
        Map m = new HashMap();
        m.put("t", SymanticType.Disease_or_Syndrome);
        m.put("n", dxName);
        m.put("ret", false);
        String sql;
        sql = "select c "
                + " from ClinicalEntity c "
                + " where c.retired=:ret "
                + " and c.name=:n "
                + " and c.symanticType=:t ";
        c = getFacade().findFirstByJpql(sql, m);
        if (c == null) {
            c = new ClinicalEntity();
            c.setSymanticType(SymanticType.Disease_or_Syndrome);
            c.setName(dxName);
            c.setCode(CommonFunctions.nameToCode("Disease_or_Syndrome_" + dxName));
            getFacade().create(c);
        }
        return c;
    }

    public List<ClinicalEntity> getSelectedItems() {
        Map m = new HashMap();
        m.put("t", SymanticType.Disease_or_Syndrome);
        m.put("n", ("%" + getSelectText().toUpperCase()) + "%");
        String sql;
        sql = "select c from ClinicalEntity c where c.retired=false and (c.name) like :n and c.symanticType=:t order by c.name";
        selectedItems = getFacade().findByJpql(sql, m);
        return selectedItems;
    }

    public void prepareAdd() {
        current = new ClinicalEntity();
        current.setSymanticType(SymanticType.Disease_or_Syndrome);
    }

    public void setSelectedItems(List<ClinicalEntity> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        current.setSymanticType(SymanticType.Disease_or_Syndrome);
        if (getCurrent().getName() == null || getCurrent().getName().trim().isEmpty()){
            JsfUtil.addErrorMessage("Please enter a Diagnosis Name before saving.");
            return;
        }
        if(getCurrent().getCode() == null || getCurrent().getCode().trim().isEmpty()){
            JsfUtil.addErrorMessage("Please enter a Diagnosis Code before saving.");
            return;
        }
        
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
        fillItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public ClinicalEntityFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ClinicalEntityFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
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

    private ClinicalEntityFacade getFacade() {
        return ejbFacade;
    }

    public List<ClinicalEntity> getItems() {
        if (items == null) {
            Map m = new HashMap();
            m.put("t", SymanticType.Disease_or_Syndrome);
            String sql;
            sql = "select c from ClinicalEntity c where c.retired=false and c.symanticType=:t order by c.name";
            items = getFacade().findByJpql(sql, m);
        }
        return items;
    }

    public String navigateToListDiagnoses() {
        Map m = new HashMap();
        m.put("t", SymanticType.Disease_or_Syndrome);
        m.put("ret", false);
        String jpql;
        jpql = ((("select c " + " from ClinicalEntity c ") + " where c.retired=:ret ") + " and c.symanticType=:t ") + " order by c.name";
        items = getFacade().findByJpql(jpql, m);
        return "/emr/reports/diagnoses";
    }

    public void fillItems() {
        List<ClinicalEntity> c;
        Map m = new HashMap();
        m.put("t", SymanticType.Disease_or_Syndrome);
        String sql;
        sql = ((("select c " + " from ClinicalEntity c ") + " where c.retired=false ") + " and c.symanticType=:t ") + " order by c.name";
        c = getFacade().findByJpql(sql, m);
        items = c;
    }
}
