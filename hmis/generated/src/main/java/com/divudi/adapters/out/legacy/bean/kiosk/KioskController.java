package com.divudi.adapters.out.legacy.bean.kiosk;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.domain.core.data.PatientRegistrationSource;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class KioskController implements Serializable {

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    private Patient patient;

    private String searchPhone;

    private List<Patient> searchResults;

    private boolean showSearch = true;

    private boolean showResults = false;

    private boolean showNewForm = false;

    private boolean showDone = false;

    public void searchByPhone() {
        if ((searchPhone == null) || searchPhone.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a phone number to search.");
            return;
        }
        Long phone = CommonFunctions.removeSpecialCharsInPhonenumber(searchPhone.trim());
        if (phone == null) {
            JsfUtil.addErrorMessage("Please enter a valid phone number (digits only, e.g. 0771234567).");
            return;
        }
        searchPhone = phone.toString();
        Map<String, Object> params = new HashMap<>();
        params.put("ph", phone);
        searchResults = patientFacade.findByJpql("select p from Patient p where p.retired=false and (p.patientPhoneNumber=:ph or p.patientMobileNumber=:ph) order by p.id desc", params);
        showSearch = false;
        showResults = true;
    }

    public void selectExistingPatient(Patient selectedPt) {
        this.patient = selectedPt;
        showResults = false;
        showDone = true;
    }

    public void startNewPatient() {
        patient = new Patient();
        patient.setPerson(new Person());
        patient.getPerson().setPhone(searchPhone);
        patient.getPerson().setMobile(searchPhone);
        showResults = false;
        showNewForm = true;
    }

    public void saveNewPatient() {
        if (patient == null || patient.getPerson() == null) {
            JsfUtil.addErrorMessage("Unexpected error. Please start over.");
            return;
        }
        if (patient.getPerson().getTitle() == null) {
            JsfUtil.addErrorMessage("Title is required.");
            return;
        }
        if (patient.getPerson().getName() == null || patient.getPerson().getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Full name is required.");
            return;
        }
        if (patient.getPerson().getSex() == null) {
            JsfUtil.addErrorMessage("Gender is required.");
            return;
        }
        if (patient.getPerson().getDob() == null) {
            JsfUtil.addErrorMessage("Date of birth is required.");
            return;
        }
        if (!Person.checkAgeSex(patient.getPerson().getDob(), patient.getPerson().getSex(), patient.getPerson().getTitle())) {
            JsfUtil.addErrorMessage("Title and Gender do not match. Please check Title, Age and Sex.");
            return;
        }

        Long phone = CommonFunctions.removeSpecialCharsInPhonenumber(searchPhone);
        if (phone == null) {
            JsfUtil.addErrorMessage("Invalid phone number. Please start over.");
            return;
        }
        patient.setPatientPhoneNumber(phone);
        patient.setPatientMobileNumber(phone);
        patient.getPerson().setPhone(phone.toString());
        patient.getPerson().setMobile(phone.toString());
        patient.setRegistrationSource(PatientRegistrationSource.KIOSK);
        patient.getPerson().setCreatedAt(new Date());
        // Saved by the patient's create below (Patient.person is cascade = ALL, #23900).
        patient.setCreatedAt(new Date());
        patientFacade.create(patient);

        showNewForm = false;
        showDone = true;
    }

    public void reset() {
        patient = null;
        searchPhone = null;
        searchResults = null;
        showSearch = true;
        showResults = false;
        showNewForm = false;
        showDone = false;
    }

    public void updateSexByTitle() {
        if (patient == null || patient.getPerson() == null || patient.getPerson().getTitle() == null) {
            return;
        }
        Title title = patient.getPerson().getTitle();
        switch (title) {
            case Mrs:
            case Ms:
            case Miss:
            case DrMrs:
            case DrMs:
            case DrMiss:
            case ProfMrs:
                patient.getPerson().setSex(Sex.Female);
                break;
            case Mr:
            case Master:
                patient.getPerson().setSex(Sex.Male);
                break;
            default:
                break;
        }
    }

    public Title[] getTitles() {
        return Title.values();
    }

    public Sex[] getSexValues() {
        return Sex.values();
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public String getSearchPhone() {
        return searchPhone;
    }

    public void setSearchPhone(String searchPhone) {
        this.searchPhone = searchPhone;
    }

    public List<Patient> getSearchResults() {
        return searchResults;
    }

    public boolean isShowSearch() {
        return showSearch;
    }

    public boolean isShowResults() {
        return showResults;
    }

    public boolean isShowNewForm() {
        return showNewForm;
    }

    public boolean isShowDone() {
        return showDone;
    }
}
