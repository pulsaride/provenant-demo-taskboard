package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyRequestForBhtController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController;
import com.divudi.core.data.dto.PatientRoomDTO;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.Admission;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class NursingWorkBenchController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private AdmissionFacade admissionFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Inject
    AdmissionController admissionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    SessionController sessionController;

    @Inject
    RoomChangeController roomChangeController;

    @Inject
    BillBhtController billBhtController;

    @Inject
    InwardAdditionalChargeController inwardAdditionalChargeController;

    @Inject
    InwardProfessionalBillController inwardProfessionalBillController;

    @Inject
    InwardTimedItemController inwardTimedItemController;

    @Inject
    SurgeryBillController surgeryBillController;

    @Inject
    PharmacyRequestForBhtController pharmacyRequestForBhtController;

    @Inject
    PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    SearchController searchController;

    private List<PatientRoomDTO> roomList;

    private List<PatientRoomDTO> bhtList;

    public void clearData() {
        inwardProfessionalBillController.setBatchBill(null);
        inwardProfessionalBillController.getCurrent().setPatientEncounter(null);
        inwardTimedItemController.setBatchBill(null);
        inwardTimedItemController.getCurrent().setPatientEncounter(null);
        surgeryBillController.getSurgeryBill().setPatientEncounter(null);
        inwardAdditionalChargeController.getCurrent().setPatientEncounter(null);
        billBhtController.setPatientEncounter(null);
        admissionController.setCurrent(null);
        roomChangeController.setCurrent(null);
        pharmacyRequestForBhtController.setPatientEncounter(null);
        pharmacySaleBhtController.setPatientEncounter(null);
        searchController.setPatientEncounter(null);
    }

    // TODO(body: retention_calls_stubbed_member:navigateToAdmissionProfilePage)
    public String navigateToAdmissionProfilePage(Long admissionId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAdmissionProfilePage — see lower::lir's module docs");
    }

    public void selectAdmission(Long admissionId) {
        PatientEncounter encounter = patientEncounterFacade.find(admissionId);
        if (encounter == null || !(encounter instanceof Admission)) {
            JsfUtil.addErrorMessage("No Admission Found");
            return;
        }
        admissionController.setCurrent((Admission) encounter);
    }

    public String navigateToNursingWorkBenchWithAdmission(Long admissionId) {
        PatientEncounter encounter = patientEncounterFacade.find(admissionId);
        if (encounter == null || !(encounter instanceof Admission)) {
            JsfUtil.addErrorMessage("No Admission Found");
            return "";
        }
        clearData();
        admissionController.setCurrent((Admission) encounter);
        loadLists();
        return "/nurse/index?faces-redirect=true";
    }

    public String navigatetoNursingWorkBench() {
        clearData();
        loadLists();
        return "/nurse/index?faces-redirect=true";
    }

    public String navigateToBackNursingWorkBench() {
        Admission savedCurrent = admissionController.getCurrent();
        clearData();
        admissionController.setCurrent(savedCurrent);
        loadLists();
        return "/nurse/index?faces-redirect=true";
    }

    private void loadLists() {
        bhtList = new ArrayList<>();
        roomList = new ArrayList<>();
        if (sessionController.getDepartment() == null) {
            return;
        }
        String baseCondition = (("from PatientEncounter p " + "where p.discharged = false ") + "and p.paymentFinalized = false ") + "and p.currentPatientRoom.roomFacilityCharge.department =:department ";
        HashMap params = new HashMap();
        params.put("department", sessionController.getDepartment());
        bhtList = patientEncounterFacade.findLightsByJpql(("select new com.divudi.core.data.dto.PatientRoomDTO( p.id, p.bhtNo, p.currentPatientRoom.roomFacilityCharge.room.name ) " + baseCondition) + "order by p.bhtNo asc", params);
        roomList = patientEncounterFacade.findLightsByJpql(("select new com.divudi.core.data.dto.PatientRoomDTO( p.id, p.bhtNo, p.currentPatientRoom.roomFacilityCharge.room.name ) " + baseCondition) + "order by p.currentPatientRoom.roomFacilityCharge.room.name asc, p.bhtNo asc", params);
    }

    public List<PatientRoomDTO> getPatientEncounter() {
        return bhtList;
    }

    public List<PatientRoomDTO> getBhtList() {
        return bhtList;
    }

    public void setBhtList(List<PatientRoomDTO> bhtList) {
        this.bhtList = bhtList;
    }

    public List<PatientRoomDTO> getRoomList() {
        return roomList;
    }

    public void setRoomList(List<PatientRoomDTO> roomList) {
        this.roomList = roomList;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AdmissionControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
