package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.Title;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.adapters.out.legacy.core.facade.DoctorFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DoctorController implements Serializable {

    public DoctorController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    SpecialityController specialityController;

    @Autowired
    @Lazy
    private DoctorFacade ejbFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PersonService personService;

    @Autowired
    @Lazy
    private AuditService auditService;

    List<Doctor> selectedItems;

    private Doctor current;

    private List<Doctor> items = null;

    String selectText = "";

    List<Doctor> doctors;

    Speciality speciality;

    private Map<String, Object> initialPerson;

    public Doctor getDoctorsByName(String name) {
        String jpql = (("select d " + " from Doctor d ") + " where d.retired=:ret ") + " and d.person.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public List<Doctor> listDoctors(Speciality speciality) {
        List<Doctor> suggestions;
        String sql;
        sql = ((" select p " + " from Doctor p ") + " where p.retired=false ") + " order by p.person.name";
        HashMap hm = new HashMap();
        if (speciality != null) {
            sql += " and p.speciality=:spe ";
            hm.put("spe", speciality);
        }
        suggestions = getFacade().findByJpql(sql, hm);
        return suggestions;
    }

    public List<Doctor> completeDoctor(String query) {
        List<Doctor> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((" select p from Doctor p " + " where p.retired=false ") + " and ((p.person.name) like :q or (p.code) like :q) ") + " order by p.person.name";
            HashMap hm = new HashMap();
            hm.put("q", ("%" + query.toUpperCase()) + "%");
            suggestions = getFacade().findByJpql(sql, hm, 30);
        }
        return suggestions;
    }

    public void listDoctors() {
        Date startTime = new Date();
        String temSql;
        temSql = "SELECT d FROM Doctor d where d.retired=false ";
        doctors = getFacade().findByJpql(temSql);
    }

    public List<Doctor> getSelectedItems() {
        if (selectedItems == null) {
            selectedItems = new ArrayList<>();
        }
        return selectedItems;
    }

    public void changeStaff() {
        initialPerson = new HashMap<>();
        if (current.getPerson() != null) {
            personService.personToAuditMap(initialPerson, current.getPerson());
        }
    }

    public String navigateToDoctorsIncludingConsultants() {
        fillDoctorsIncludingConsultants();
        return "/admin/staff/doctors_including_consultants?faces-redirect=true";
    }

    public String navigateToDoctorsExcludingConsultants() {
        fillDoctorsExcludingConsultants();
        return "/admin/staff/doctors_excluding_consultants?faces-redirect=true";
    }

    private void fillDoctorsIncludingConsultants() {
        String j;
        j = (("select c " + " from Doctor c ") + " where c.retired=:ret") + " order by c.person.name";
        Map m = new HashMap();
        m.put("ret", false);
        selectedItems = getFacade().findByJpql(j, m);
    }

    public void reloadDoctorsIncludingConsultants() {
        fillDoctorsIncludingConsultants();
    }

    public void reloadDoctorsExcludingConsultants() {
        fillDoctorsExcludingConsultants();
    }

    private void fillDoctorsExcludingConsultants() {
        String j;
        j = ((("select c " + "from Doctor c ") + "where c.retired = :ret ") + "and TYPE(c) != Consultant ") + "order by c.person.name";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        selectedItems = getFacade().findByJpql(j, m);
    }

    public List<Doctor> fillDoctorsIncludingConsultantsWithSpeciality(Speciality speciality) {
        String j;
        Map m = new HashMap();
        j = ("select c " + " from Doctor c ") + " where c.retired=:ret";
        if (speciality != null) {
            j += " and c.speciality=:sp";
            m.put("sp", speciality);
        }
        j += " order by c.person.name";
        m.put("ret", false);
        List<Doctor> docList = getFacade().findByJpql(j, m);
        return docList;
    }

    public List<Doctor> fillDoctorsAndConsultants() {
        String j;
        j = (("select c " + " from Doctor c ") + " where c.retired=:ret") + " order by c.person.name";
        Map m = new HashMap();
        m.put("ret", false);
        List<Doctor> docList = getFacade().findByJpql(j, m);
        return docList;
    }

    public void prepareAdd() {
        current = new Doctor();
        specialityController.recreateModel();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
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
        fillDoctorsExcludingConsultants();
    }

    public void setSelectedItems(List<Doctor> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public void save(Doctor doc) {
        if (doc == null) {
            return;
        }
        if (doc.getPerson() == null) {
            return;
        }
        if (doc.getPerson().getName().trim().equals("")) {
            return;
        }
        if (doc.getSpeciality() == null) {
            return;
        }
        if (doc.getPerson().getId() == null || doc.getPerson().getId() == 0) {
            getPersonFacade().create(doc.getPerson());
        } else {
            getPersonFacade().edit(doc.getPerson());
        }
        if (doc.getId() != null && doc.getId() > 0) {
            getFacade().edit(doc);
        } else {
            doc.setCreatedAt(new Date());
            doc.setCreater(getSessionController().getLoggedUser());
            getFacade().create(doc);
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public DoctorFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(DoctorFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Doctor getCurrent() {
        if (current == null) {
            Person p = new Person();
            current = new Doctor();
            current.setPerson(p);
        }
        return current;
    }

    public void setCurrent(Doctor current) {
        this.current = current;
    }

    public List<Doctor> getDoctors() {
        return doctors;
    }

    public void setDoctors(List<Doctor> doctors) {
        this.doctors = doctors;
    }

    private DoctorFacade getFacade() {
        return ejbFacade;
    }

    public List<Doctor> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Doctor i where i.retired=false ";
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

    public Doctor findDoctor(Long id) {
        return getFacade().find(id);
    }

    public Doctor findDoctor(Person person) {
        String jpql = (("select d " + " from Staff d ") + " where d.person = :person ") + " and d.retired = :ret";
        Map<String, Object> m = new HashMap<>();
        m.put("person", person);
        m.put("ret", false);
        return getFacade().findFirstByJpql(jpql, m);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DoctorControllerConverter {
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
