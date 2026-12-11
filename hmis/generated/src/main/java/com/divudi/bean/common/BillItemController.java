package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class BillItemController implements Serializable {

    public BillItemController() {
    }

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Inject
    SessionController sessionController;

    private List<BillItem> items = null;

    private BillItem selected;

    public List<BillItem> getItems() {
        return items;
    }

    public void save() {
        save(selected);
    }

    public void save(BillItem sbi) {
        if (sbi == null) {
            return;
        }
        if (sbi.getId() == null) {
            if (sbi.getCreatedAt() == null) {
                sbi.setCreatedAt(new Date());
            }
            if (sbi.getCreater() == null) {
                sbi.setCreater(sessionController.getLoggedUser());
            }
            getFacade().create(sbi);
        } else {
            getFacade().edit(sbi);
        }
    }

    public void save(PharmaceuticalBillItem sbi) {
        if (sbi == null) {
            return;
        }
        if (sbi.getId() == null) {
            if (sbi.getCreatedAt() == null) {
                sbi.setCreatedAt(new Date());
            }
            if (sbi.getCreater() == null) {
                sbi.setCreater(sessionController.getLoggedUser());
            }
            pharmaceuticalBillItemFacade.create(sbi);
        } else {
            pharmaceuticalBillItemFacade.edit(sbi);
        }
    }

    public void save(PatientInvestigation sbi) {
        if (sbi == null) {
            return;
        }
        if (sbi.getId() == null) {
            if (sbi.getCreatedAt() == null) {
                sbi.setCreatedAt(new Date());
            }
            if (sbi.getCreater() == null) {
                sbi.setCreater(sessionController.getLoggedUser());
            }
            patientInvestigationFacade.create(sbi);
        } else {
            patientInvestigationFacade.edit(sbi);
        }
    }

    public void save(List<BillItem> billItems) {
        if (billItems == null || billItems.isEmpty()) {
            return;
        }
        for (BillItem sbi : billItems) {
            save(sbi);
        }
    }

    public void savePharmaceuticalItems(List<PharmaceuticalBillItem> pharmaceuticalBillItems) {
        if (pharmaceuticalBillItems == null || pharmaceuticalBillItems.isEmpty()) {
            return;
        }
        for (PharmaceuticalBillItem sbi : pharmaceuticalBillItems) {
            save(sbi);
        }
    }

    public void setItems(List<BillItem> items) {
        this.items = items;
    }

    public BillItem getSelected() {
        return selected;
    }

    public void setSelected(BillItem selected) {
        this.selected = selected;
    }

    public BillItem findBillItemInListBySerial(Integer id) {
        if (items == null) {
            return null;
        }
        for (BillItem bi : items) {
            if (id.equals(bi.getSearialNo())) {
                return bi;
            }
        }
        return null;
    }

    private BillItemFacade getFacade() {
        return billItemFacade;
    }

    void savePatientInvestigations(List<PatientInvestigation> viewingPatientInvestigations) {
        if (viewingPatientInvestigations == null || viewingPatientInvestigations.isEmpty()) {
            return;
        }
        for (PatientInvestigation sbi : viewingPatientInvestigations) {
            save(sbi);
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class BillItemControllerConverter {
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
