package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.inward.TimedItem;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.TimedItemFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PatientHistoryController implements Serializable {

    public PatientHistoryController() {
    }

    private Patient searchedPatient;

    private List<PatientEncounter> patientEncounters;

    private List<BillItem> service;

    private List<BillItem> timedItems;

    private List<BillItem> investigations;

    @Autowired
    @Lazy
    private TimedItemFacade timedItemFacade;

    @Autowired
    @Lazy
    private BillItemFacade serviceFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    public Patient getSearchedPatient() {
        return searchedPatient;
    }

    public void setSearchedPatient(Patient searchedPatient) {
        this.searchedPatient = searchedPatient;
        gettingData();
    }

    private void gettingData() {
        if (searchedPatient == null) {
            return;
        }
        //and TYPE(bt.item)=Service
        String sql = "SELECT bt FROM BillItem bt WHERE bt.retired=false and  bt.bill.id in (SELECT  b.id FROM BilledBill b WHERE b.retired=false  and b.patient=:pt)";
        HashMap hm = new HashMap();
        hm.put("pt", getSearchedPatient());

        List<BillItem> temp = getServiceFacade().findByJpql(sql, hm);

        for (BillItem b : temp) {
            if (b.getItem() instanceof Service) {
                service.add(b);
            } else if (b.getItem() instanceof TimedItem) {
                timedItems.add(b);
            } else if (b.getItem() instanceof Investigation) {
                investigations.add(b);
            }
        }

        if (service == null) {
            service = new ArrayList<BillItem>();
        }
        if (timedItems == null) {
            timedItems = new ArrayList<BillItem>();
        }
        if (investigations == null) {
            investigations = new ArrayList<BillItem>();
        }
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public void setPatientEncounters(List<PatientEncounter> patientEncounters) {
        this.patientEncounters = patientEncounters;
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public List<BillItem> getService() {
        if (service == null) {
            service = new ArrayList<BillItem>();
        }
        return service;
    }

    public void setService(List<BillItem> service) {
        this.service = service;
    }

    public BillItemFacade getServiceFacade() {
        return serviceFacade;
    }

    public void setServiceFacade(BillItemFacade serviceFacade) {
        this.serviceFacade = serviceFacade;
    }

    public List<BillItem> getTimedItems() {
        if (timedItems == null) {
            timedItems = new ArrayList<BillItem>();
        }
        return timedItems;
    }

    public void setTimedItems(List<BillItem> timedItems) {
        this.timedItems = timedItems;
    }

    public TimedItemFacade getTimedItemFacade() {
        return timedItemFacade;
    }

    public void setTimedItemFacade(TimedItemFacade timedItemFacade) {
        this.timedItemFacade = timedItemFacade;
    }

    public List<BillItem> getInvestigations() {
        if (investigations == null) {
            investigations = new ArrayList<BillItem>();
        }
        return investigations;
    }

    public void setInvestigations(List<BillItem> investigations) {
        this.investigations = investigations;
    }
}
