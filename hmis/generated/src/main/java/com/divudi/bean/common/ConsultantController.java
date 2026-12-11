package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.adapters.out.legacy.core.facade.ConsultantFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.divudi.adapters.out.legacy.service.PersonService;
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
public class ConsultantController implements Serializable {

    public ConsultantController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ConsultantFacade ejbFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PersonService personService;

    @Autowired
    @Lazy
    private AuditService auditService;

    List<Consultant> selectedItems;

    private Consultant current;

    private List<Consultant> items = null;

    String selectText = "";

    private Speciality speciality;

    private Map<String, Object> initialPerson;

    public List<Consultant> getSelectedItems() {
        String sql;
        HashMap hm = new HashMap();
        if (selectText.trim().equals("")) {
            sql = "select c from Consultant c " + " where c.retired=false ";
            if (speciality != null) {
                sql += " and c.speciality=:s ";
                hm.put("s", speciality);
            }
            sql += " order by c.codeInterger, c.person.name ";
        } else {
            sql = ("select c from Consultant c " + " where c.retired=false") + " and (c.person.name) like :q ";
            sql += " and c.speciality=:s ";
            sql += " order by c.codeInterger , c.person.name ";
            hm.put("s", speciality);
            hm.put("q", ("%" + getSelectText().toUpperCase()) + "%");
        }
        selectedItems = getFacade().findByJpql(sql, hm);
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Consultant();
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
        //  getItems();
        current = null;
        getCurrent();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    public void createConsultantTable() {
        String sql;
        Map m = new HashMap();
        sql = "select c from Consultant c " + " where c.retired=false ";
        if (speciality != null) {
            sql += " and c.speciality=:s ";
            m.put("s", speciality);
        }
        sql += " order by c.codeInterger , c.person.name ";
        items = getFacade().findByJpql(sql, m);
    }

    public void setSelectedItems(List<Consultant> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    public void recreateModel() {
        items = null;
    }

    public void changeStaff() {
        initialPerson = new HashMap<>();
        if (current.getPerson() != null) {
            personService.personToAuditMap(initialPerson, current.getPerson());
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public void save(Consultant con) {
        if (con == null) {
            return;
        }
        if (con.getPerson() == null) {
            return;
        }
        if (con.getPerson().getName().trim().equals("")) {
            return;
        }
        if (con.getSpeciality() == null) {
            return;
        }
        if (con.getPerson().getId() == null || con.getPerson().getId() == 0) {
            getPersonFacade().create(con.getPerson());
        } else {
            getPersonFacade().edit(con.getPerson());
        }
        if (con.getId() != null && con.getId() > 0) {
            getFacade().edit(con);
        } else {
            con.setCreatedAt(new Date());
            con.setCreater(getSessionController().getLoggedUser());
            getFacade().create(con);
        }
    }

    public List<Doctor> completeConsultant(String query) {
        List<Doctor> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((" select p from Consultant p " + " where p.retired=false ") + " and ((p.person.name) like :q or (p.code) like :q) ") + " order by p.person.name";
            HashMap hm = new HashMap();
            hm.put("q", ("%" + query.toUpperCase()) + "%");
            suggestions = getFacade().findByJpql(sql, hm);
        }
        return suggestions;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public ConsultantFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ConsultantFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Consultant getConsultantByName(String name) {
        String jpql = (("select c " + " from Consultant c ") + " where c.retired=:ret ") + " and c.person.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public Consultant getConsultantById(Long id) {
        if (id == null) {
            return null;
        }
        String jpql = "select c from Consultant c where c.retired=:ret and c.id=:id";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("id", id);
        return getFacade().findFirstByJpql(jpql, params);
    }

    public Consultant getConsultantById(String idString) {
        if (idString == null || idString.trim().isEmpty()) {
            return null;
        }
        try {
            Long id = Long.parseLong(idString);
            return getConsultantById(id);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Consultant getConsultantById(Integer id) {
        if (id == null) {
            return null;
        }
        return getConsultantById(Long.valueOf(id));
    }

    public Consultant getCurrent() {
        if (current == null) {
            Person p = new Person();
            current = new Consultant();
            current.setPerson(p);
        }
        return current;
    }

    public void setCurrent(Consultant current) {
        this.current = current;
    }

    private ConsultantFacade getFacade() {
        return ejbFacade;
    }

    public List<Consultant> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Consultant i where i.retired=false ";
            items = getFacade().findByJpql(temSql);
        }
        return items;
    }

    @Deprecated
    public List<Consultant> completeConsultants() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Consultant i where i.retired=false ";
            items = getFacade().findByJpql(temSql);
        }
        return items;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ConsultantControllerConverter {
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
