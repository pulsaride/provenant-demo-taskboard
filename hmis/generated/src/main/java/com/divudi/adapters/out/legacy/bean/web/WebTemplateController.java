package com.divudi.adapters.out.legacy.bean.web;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.web.WebTemplate;
import com.divudi.adapters.out.legacy.core.facade.web.WebTemplateFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class WebTemplateController implements Serializable {

    public WebTemplateController() {
    }

    @Autowired
    @Lazy
    WebTemplateFacade webTemplateFacade;

    private WebTemplate current;

    private List<WebTemplate> items;

    public String navigateToListWebTemplates() {
        listAllWebTemplates();
        return "/webcontent/templates?faces-redirect=true";
    }

    private void listAllWebTemplates() {
        String jpql = "select i " + " from WebTemplate i";
        items = webTemplateFacade.findByJpql(jpql);
    }

    public String navigateToAddNewTemplate() {
        current = new WebTemplate();
        return "/webcontent/template?faces-redirect=true";
    }

    public String navigateToEditTemplate() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to Edit");
            return "";
        }
        return "/webcontent/template?faces-redirect=true";
    }

    public void saveCurrent() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (current.getId() == null) {
            webTemplateFacade.create(current);
        } else {
            webTemplateFacade.edit(current);
        }
        JsfUtil.addSuccessMessage("Saved");
    }

    public WebTemplate getCurrent() {
        return current;
    }

    public void setCurrent(WebTemplate current) {
        this.current = current;
    }

    public List<WebTemplate> getItems() {
        return items;
    }

    public void setItems(List<WebTemplate> items) {
        this.items = items;
    }
}
