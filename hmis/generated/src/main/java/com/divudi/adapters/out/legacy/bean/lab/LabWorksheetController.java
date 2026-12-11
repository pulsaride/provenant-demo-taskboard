package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.WorksheetItem;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.WorksheetItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class LabWorksheetController implements Serializable {

    public LabWorksheetController() {
    }

    @Autowired
    @Lazy
    InvestigationFacade ixFacade;

    @Autowired
    @Lazy
    WorksheetItemFacade wiFacade;

    WorksheetItem current;

    Investigation investigation;

    public InvestigationFacade getIxFacade() {
        return ixFacade;
    }

    public void setIxFacade(InvestigationFacade ixFacade) {
        this.ixFacade = ixFacade;
    }

    public WorksheetItemFacade getWiFacade() {
        return wiFacade;
    }

    public void setWiFacade(WorksheetItemFacade wiFacade) {
        this.wiFacade = wiFacade;
    }

    public WorksheetItem getCurrent() {
        if (current == null) {
            current = new WorksheetItem();
        }
        current.setItem(investigation);
        return current;
    }

    public void setCurrent(WorksheetItem current) {
        this.current = current;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        current = null;
        this.investigation = investigation;
    }

    public void addWorksheetItem() {
        if(current==null){
            JsfUtil.addErrorMessage("No worksheet");
            return;
        }
        if(investigation==null){
            JsfUtil.addErrorMessage("No Ix");
            return;
        }
        getInvestigation().getWorksheetItems().add(current);
        getIxFacade().edit(investigation);
        JsfUtil.addSuccessMessage("Added");
        current=null;
    }

    public void removeWorksheetItem() {
        if(current==null){
            JsfUtil.addErrorMessage("No worksheet");
            return;
        }
        if(investigation==null){
            JsfUtil.addErrorMessage("No Ix");
            return;
        }
        getInvestigation().getWorksheetItems().remove(current);
        getIxFacade().edit(investigation);
        JsfUtil.addSuccessMessage("Removed");
        current=null;
    }

    public void saveIx() {
    for(WorksheetItem wsi:investigation.getWorksheetItems()){
        getWiFacade().edit(wsi);
    }
    getIxFacade().edit(investigation);
    JsfUtil.addSuccessMessage("Updated");
    }
}
