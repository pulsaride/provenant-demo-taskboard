package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.WebContent;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.InputStream;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UploadController implements Serializable {

    public UploadController() {
    }

    @Autowired
    @Lazy
    private UploadFacade ejbFacade;

    @Inject
    private WebUserController webUserController;

    @Inject
    WebContentController webContentController;

    private List<Upload> items = null;

    private List<Upload> diagnosisCardTemplates;

    private Upload selected;
    // TODO(methods_dropped_legacy_signature: downloadModifiedWordFile, getFile, setFile)

    public String toAddNewWebImageUpload() {
        selected = new Upload();
        selected.setUploadType(UploadType.Web_Image);
        selected.setWebContent(new WebContent());
        return "/webcontent/upload?faces-redirect=true";
    }

    public String toAddNewDiagnosisCardTemplateUpload() {
        selected = new Upload();
        selected.setUploadType(UploadType.Diagnosis_Card_Template);
        selected.setWebContent(new WebContent());
        return "/inward/upload?faces-redirect=true";
    }

    public String toAddNewUpload() {
        selected = new Upload();
        selected.setWebContent(new WebContent());
        return "/webcontent/upload?faces-redirect=true";
    }

    // downloadModifiedWordFile() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public String toListWebImageUploads() {
        listUploads(UploadType.Web_Image);
        return "/webcontent/uploads?faces-redirect=true";
    }

    public String toListUploads() {
        listUploads(UploadType.Web_Image);
        return "/webcontent/uploads?faces-redirect=true";
    }

    public String toListDiagnosisCardUploads() {
        listUploads(UploadType.Diagnosis_Card_Template);
        return "/inward/uploads?faces-redirect=true";
    }

    public String toViewUpload() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Nothing");
            return "";
        }
        if (selected.getWebContent() == null) {
            selected.setWebContent(new WebContent());
        }
        return "/webcontent/upload?faces-redirect=true";
    }

    public String toViewDiagnosisCardTemplateUpload() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Nothing");
            return "";
        }
        if (selected.getWebContent() == null) {
            selected.setWebContent(new WebContent());
        }
        return "/inward/upload_view?faces-redirect=true";
    }

    public void listUploads() {
        listUploads(null);
    }

    public void listUploads(UploadType type) {
        items = fillUploads(type);
    }

    public List<Upload> fillUploads(UploadType type) {
        String j = ("select u " + " from Upload u ") + " where u.retired=:ret ";
        Map m = new HashMap();
        m.put("ret", false);
        if (type != null) {
            j += " and u.uploadType=:type ";
            m.put("type", type);
        }
        j += " order by u.webContent.name";
        return getFacade().findByJpql(j, m, TemporalType.DATE);
    }

    public Upload findUpload(Category category) {
        String j = ((("select u " + " from Upload u ") + " where u.retired=:ret") + " and u.category=:cat") + " and (u.uploadType is null or u.uploadType<>:pb)";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("cat", category);
        m.put("pb", UploadType.Lab_Report_Page_Background);
        return getFacade().findFirstByJpql(j, m, TemporalType.DATE);
    }

    public Upload findPageUpload(Category category, int page) {
        String j = ((((("select u " + " from Upload u ") + " where u.retired=:ret") + " and u.category=:cat") + " and u.uploadType=:pb") + " and u.comments=:pg") + " order by u.id desc";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("cat", category);
        m.put("pb", UploadType.Lab_Report_Page_Background);
        m.put("pg", "page=" + page);
        return getFacade().findFirstByJpql(j, m, TemporalType.DATE);
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String upload() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for upload — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String uploadDiagnosisCardTemplate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadDiagnosisCardTemplate — see lower::lir's module docs");
    }

    public String save() {
        saveUpload(selected);
        listUploads();
        return toListWebImageUploads();
    }

    public String saveDiagnosisCardTemplateUpload() {
        saveUpload(selected);
        return toListDiagnosisCardUploads();
    }

    public void saveUpload(Upload u) {
        if (u == null) {
            return;
        }
        if (u.getWebContent() != null) {
            webContentController.saveWebContent(u.getWebContent());
        }
        if (u.getId() == null) {
            getFacade().create(u);
        } else {
            getFacade().edit(u);
        }
    }

    public Upload getSelected() {
        return selected;
    }

    public void setSelected(Upload selected) {
        this.selected = selected;
    }

    protected void setEmbeddableKeys() {
    }

    protected void initializeEmbeddableKey() {
    }

    private UploadFacade getFacade() {
        return ejbFacade;
    }

    public Upload prepareCreate() {
        selected = new Upload();
        initializeEmbeddableKey();
        return selected;
    }

    public List<Upload> getItems() {
        return items;
    }

    public Upload getUpload(java.lang.Long id) {
        return getFacade().find(id);
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public UploadFacade getEjbFacade() {
        return ejbFacade;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public List<Upload> getDiagnosisCardTemplates() {
        if (diagnosisCardTemplates == null) {
            diagnosisCardTemplates = fillUploads(UploadType.Diagnosis_Card_Template);
        }
        return diagnosisCardTemplates;
    }

    public void setDiagnosisCardTemplates(List<Upload> diagnosisCardTemplates) {
        this.diagnosisCardTemplates = diagnosisCardTemplates;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UploadControllerConverter {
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
