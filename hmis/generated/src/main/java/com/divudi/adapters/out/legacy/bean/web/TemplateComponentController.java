package com.divudi.adapters.out.legacy.bean.web;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.web.TemplateComponent;
import com.divudi.adapters.out.legacy.core.facade.web.TemplateComponentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class TemplateComponentController implements Serializable {

    public TemplateComponentController() {
    }

    @Autowired
    @Lazy
    TemplateComponentFacade facade;

    private TemplateComponent current;

    private List<TemplateComponent> items;

    public String navigateToAddNewTemplateComponent() {
        current = new TemplateComponent();
        return "/webcontent/template_component";
    }

    public String navigateToEditTemplateComponent() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        return "/webcontent/template_component";
    }

    public String navigateToListTemplateComponent() {
        listItems();
        return "/webcontent/template_components";
    }

    private void listItems() {
        String jpql = "select t " + " from TemplateComponent t";
        items = facade.findByJpql(jpql);
    }

    public void saveCurrent() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        if (current.getId() == null) {
            facade.create(current);
        } else {
            facade.edit(current);
        }
        JsfUtil.addSuccessMessage("Saved");
    }

    public TemplateComponent getCurrent() {
        return current;
    }

    public void setCurrent(TemplateComponent current) {
        this.current = current;
    }

    public List<TemplateComponent> getItems() {
        return items;
    }

    public void setItems(List<TemplateComponent> items) {
        this.items = items;
    }
}
