package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.PersonInstitutionType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PersonInstitution;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.PersonInstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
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

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PersonInstitutionController implements Serializable {

    public PersonInstitutionController() {
    }

    private PersonInstitution personInstitution = null;

    private List<PersonInstitution> personInstitutionItems = null;

    private PersonInstitutionFacade jpaController = null;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Autowired
    @Lazy
    PersonInstitutionFacade personInstitutionFacade;

    ReportKeyWord reportKeyWord;

    Institution institution;

    Speciality speciality;

    List<PersonInstitution> institutionPersons;

    List<Staff> selectedList;

    List<Staff> withOutInstitutionPersonsStaffs;
    // TODO(methods_dropped_legacy_signature: getPersonInstitutionItemsAvailableSelectMany, getPersonInstitutionItemsAvailableSelectOne)

    public Institution getInstitution() {
        if (institution == null) {
            institution = getSessionController().getInstitution();
        }
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<PersonInstitution> getInstitutionPersons() {
        return institutionPersons;
    }

    public void setInstitutionPersons(List<PersonInstitution> institutionPersons) {
        this.institutionPersons = institutionPersons;
    }

    public List<Staff> getSelectedList() {
        return selectedList;
    }

    public void setSelectedList(List<Staff> selectedList) {
        this.selectedList = selectedList;
    }

    public List<Staff> getWithOutInstitutionPersonsStaffs() {
        return withOutInstitutionPersonsStaffs;
    }

    public void setWithOutInstitutionPersonsStaffs(List<Staff> withOutInstitutionPersonsStaffs) {
        this.withOutInstitutionPersonsStaffs = withOutInstitutionPersonsStaffs;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    private PersonInstitutionFacade getPersonInstitutionFacade() {
        return personInstitutionFacade;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public void addStaffToInstitutionPersons() {
        //Search database for same persons institution >> If retired > active, it not error
        // New Person Institition
        // Institution Person List Update
        // staff null
        if (institution == null) {
            JsfUtil.addErrorMessage("Please Select Institution");
            return;
        }

        if (selectedList == null || selectedList.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing To Add.");
            return;
        }

        for (Staff s : selectedList) {
            PersonInstitution pi = findDeactivatedPersonInstitution(institution, s, true);
            if (findDeactivatedPersonInstitution(institution, s, false) != null) {
                continue;
            }
            if (pi == null) {
                PersonInstitution p = new PersonInstitution();
                p.setStaff(s);
                p.setInstitution(institution);
                p.setCreater(getSessionController().getLoggedUser());
                p.setCreatedAt(new Date());
                p.setType(PersonInstitutionType.Channelling);
                getPersonInstitutionFacade().create(p);
            } else {
                pi.setRetired(false);
                getPersonInstitutionFacade().edit(pi);
            }
        }
        JsfUtil.addSuccessMessage("Sucessfull " + selectedList.size() + " Doctors added");
        selectedList = new ArrayList<>();
        withOutInstitutionPersonsStaffs = new ArrayList<>();
        createWithOutInstitutionPersonsStaffs();
    }

    public void removeStaffToInstitutionPersons(PersonInstitution pi) {
        if (pi == null) {
            return;
        }
        pi.setRetired(true);
        pi.setRetirer(getSessionController().getLoggedUser());
        pi.setRetiredAt(new Date());
        getPersonInstitutionFacade().edit(pi);
        fillStaffInstitutionPersons();
        JsfUtil.addSuccessMessage("Removed");
    }

    public void fillStaffInstitutionPersons() {
        if (reportKeyWord == null) {
            return;
        }
        institutionPersons = findPersonInstitutions(reportKeyWord.getInstitution(), reportKeyWord.getStaff(), reportKeyWord.getSpeciality());
    }

    public void createWithOutInstitutionPersonsStaffs() {
        if (institution == null) {
            JsfUtil.addErrorMessage("Please Select Institution");
            return;
        }
        List<Staff> staffsWithInstitutionPersons = new ArrayList<>();
        List<Staff> staffsAll = new ArrayList<>();
        withOutInstitutionPersonsStaffs = new ArrayList<>();
        String sql;
        Map m = new HashMap();

        sql = " select pi.staff from PersonInstitution pi where pi.retired=false "
                + " and pi.staff.retired=false "
                + " and pi.institution=:ins "
                + " and pi.type=:typ ";
        if (speciality != null) {
            sql += " and pi.staff.speciality=:spe ";
            m.put("spe", speciality);
        }

        m.put("ins", institution);

        m.put("typ", PersonInstitutionType.Channelling);

        staffsWithInstitutionPersons = getStaffFacade().findByJpql(sql, m);

        m = new HashMap();

        sql = " select s from Staff s where s.retired=false "
                + " and type(s)=:class ";

        if (speciality != null) {
            sql += " and s.speciality=:spe ";
            m.put("spe", speciality);
        }

        sql += " order by s.person.name ";

        m.put("class", Consultant.class);

        staffsAll = getStaffFacade().findByJpql(sql, m);

        withOutInstitutionPersonsStaffs.addAll(staffsAll);
        withOutInstitutionPersonsStaffs.removeAll(staffsWithInstitutionPersons);
    }

    public PersonInstitution findDeactivatedPersonInstitution(Institution i, Staff s, boolean b) {
        String sql;
        Map m = new HashMap();
        sql = (" select pi from PersonInstitution pi where pi.staff=:staff " + " and pi.institution=:ins ") + " and pi.type=:typ ";
        if (b) {
            sql += " and pi.retired=true ";
        } else {
            sql += " and pi.retired=false ";
        }
        m.put("ins", i);
        m.put("typ", PersonInstitutionType.Channelling);
        m.put("staff", s);
        return getPersonInstitutionFacade().findFirstByJpql(sql, m);
    }

    public List<PersonInstitution> findPersonInstitutions(Institution i, Staff s, Speciality sp) {
        String sql;
        Map m = new HashMap();
        sql = " select pi from PersonInstitution pi where pi.retired=false " + " and pi.type=:typ ";
        if (i != null) {
            sql += " and pi.institution=:ins ";
            m.put("ins", i);
        }
        if (s != null) {
            sql += " and pi.staff=:staff ";
            m.put("staff", s);
        }
        if (sp != null) {
            sql += " and pi.staff.speciality=:spe ";
            m.put("spe", sp);
        }
        sql += " order by pi.staff.person.name ";
        m.put("typ", PersonInstitutionType.Channelling);
        return getPersonInstitutionFacade().findByJpql(sql, m);
    }

    // TODO(body: legacy_framework_local_type)
    public PersonInstitutionFacade getJpaController() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getJpaController — see lower::lir's module docs");
    }

    // getPersonInstitutionItemsAvailableSelectMany() not reproduced: its real signature needs javax.faces.model.SelectItem — no equivalent in the target stack.

    // getPersonInstitutionItemsAvailableSelectOne() not reproduced: its real signature needs javax.faces.model.SelectItem — no equivalent in the target stack.

    public PersonInstitution getPersonInstitution() {
        if (personInstitution == null) {
            personInstitution = new PersonInstitution();
        }
        return personInstitution;
    }

    public String listSetup() {
        reset(true);
        return "/personinstitution/personinstitution/personInstitution_list";
    }

    public String createSetup() {
        reset(false);
        personInstitution = new PersonInstitution();
        return "personInstitution_create";
    }

    private void reset(boolean resetFirstItem) {
        personInstitution = null;
        personInstitutionItems = null;
    }

    private PersonInstitutionFacade getFacade() {
        return personInstitutionFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PersonInstitutionConverter {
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
