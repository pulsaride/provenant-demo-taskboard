package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationValidaterComponent;
import com.divudi.core.entity.lab.InvestigationValidator;
import com.divudi.adapters.out.legacy.core.facade.InvestigationValidatorFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InvestigationValidatorComponentController implements Serializable {

    public InvestigationValidatorComponentController() {
    }

    Investigation currentInvestigation;

    InvestigationValidaterComponent current;

    InvestigationValidator currentValidator;

    private List<InvestigationValidator> investigationItemValidators;

    @Autowired
    @Lazy
    private InvestigationValidatorFacade investigationItemValidatorFacade;

    private String newValidatorName;

    public void addNewValidator() {
        if(currentInvestigation==null){
            JsfUtil.addErrorMessage("Select an investigation");
            return;
        }
        currentValidator = new InvestigationValidator();
        currentValidator.setName(newValidatorName);
        currentValidator.setItem(currentInvestigation);
        getInvestigationItemValidatorFacade().create(currentValidator);
        listItemValidator();
        setNewValidatorName(null);
    }

    public void listItemValidator() {
        investigationItemValidators = new ArrayList<>();
        String sql;
        sql = "select i from InvestigationValidator i where " + " i.retired=false ";
        investigationItemValidators = getInvestigationItemValidatorFacade().findByJpql(sql);
    }

    public void setCurrentInvestigation(Investigation currentInvestigation) {
        this.currentInvestigation = currentInvestigation;
    }

    public Investigation getCurrentInvestigation() {
        return currentInvestigation;
    }

    public InvestigationValidaterComponent getCurrent() {
        return current;
    }

    public void setCurrent(InvestigationValidaterComponent current) {
        this.current = current;
    }

    public List<InvestigationValidator> getInvestigationItemValidators() {
        return investigationItemValidators;
    }

    public void setInvestigationItemValidators(List<InvestigationValidator> investigationItemValidators) {
        this.investigationItemValidators = investigationItemValidators;
    }

    public InvestigationValidatorFacade getInvestigationItemValidatorFacade() {
        return investigationItemValidatorFacade;
    }

    public void setInvestigationItemValidatorFacade(InvestigationValidatorFacade investigationItemValidatorFacade) {
        this.investigationItemValidatorFacade = investigationItemValidatorFacade;
    }

    public String getNewValidatorName() {
        return newValidatorName;
    }

    public void setNewValidatorName(String newValidatorName) {
        this.newValidatorName = newValidatorName;
    }

    public InvestigationValidator getCurrentValidator() {
        return currentValidator;
    }

    public void setCurrentValidator(InvestigationValidator currentValidator) {
        this.currentValidator = currentValidator;
    }
}
