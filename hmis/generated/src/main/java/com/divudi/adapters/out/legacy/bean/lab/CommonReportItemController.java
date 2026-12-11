package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.UploadController;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.ReportItemType;
import com.divudi.adapters.out.legacy.core.data.lab.ReportPageSettings;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.lab.CommonReportItem;
import com.divudi.core.entity.lab.ReportFormat;
import com.divudi.core.entity.lab.ReportItem;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.CommonReportItemFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class CommonReportItemController implements Serializable {

    public CommonReportItemController() {
    }

    @Autowired
    @Lazy
    private CommonReportItemFacade ejbFacade;

    @Autowired
    @Lazy
    CategoryFacade categoryFacade;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    SessionController sessionController;

    @Inject
    private ReportFormatController reportFormatController;

    @Inject
    private UploadController uploadController;

    private static final long serialVersionUID = 1L;

    List<CommonReportItem> selectedItems;

    private CommonReportItem current;

    private List<CommonReportItem> items = null;

    String selectText = "";

    Category category;

    boolean showBorders;

    private int bulkPageNo;
    // TODO(methods_dropped_legacy_signature: getImage)

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
        items = null;
    }

    public void addNewLabel() {
        current = new CommonReportItem();
        current.setName("New Label");
        current.setCategory(category);

        CommonReportItem lastItem = getLastCommonReportItem();
        if (lastItem != null) {
            current.setCssFontFamily(lastItem.getCssFontFamily());
            current.setCssFontSize(lastItem.getCssFontSize());
            current.setCssFontStyle(lastItem.getCssFontStyle());
            current.setCssFontWeight(lastItem.getCssFontWeight());
        }

        getEjbFacade().create(current);
    }

    // getImage() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public CommonReportItem getLastCommonReportItem() {
        String j = "select i from CommonReportItem i order by i.id desc";
        return getEjbFacade().findFirstByJpql(j);
    }

    public void addNewCombo() {
        current = new CommonReportItem();
        current.setName("New Combo");
        current.setCategory(category);
        current.setIxItemType(InvestigationItemType.ItemsCatetgory);
        getEjbFacade().create(current);
    }

    public void removeItem() {
        current.setRetired(true);
        current.setRetirer(getSessionController().getLoggedUser());
        current.setRetiredAt(new Date());
        getEjbFacade().edit(getCurrent());
        getItems().remove(getCurrent());
    }

    public void duplicateItem() {
        CommonReportItem newItem = new CommonReportItem();

        ReportItem.copyReportItem(current, newItem);

        newItem.setName(current.getName() + " 1");
        newItem.setCreatedAt(new Date());
        newItem.setCreater(getSessionController().getLoggedUser());

        getEjbFacade().create(newItem);
        getItems().add(newItem);

        current = newItem;
    }

    public List<CommonReportItem> listCommonRportItems(Category commenReportFormat) {
        reportFormatController.setUpload(uploadController.findUpload(commenReportFormat));
        String temSql;
        temSql = "SELECT i FROM CommonReportItem i where i.retired=false and i.category=:cat order by i.name";
        Map m = new HashMap();
        m.put("cat", commenReportFormat);
        items = getFacade().findByJpql(temSql, m);
        return items;
    }

    public List<CommonReportItem> listCommonReportItemsForPage(Category commenReportFormat, int page) {
        List<CommonReportItem> onPage = new ArrayList<>();
        for (CommonReportItem i : listCommonRportItems(commenReportFormat)) {
            if (i.getPageNo() < 1 || i.getPageNo() == page) {
                onPage.add(i);
            }
        }
        return onPage;
    }

    public boolean isMultiPageEnabled() {
        return configOptionApplicationController.getBooleanValueByKey(ReportPageSettings.CONFIG_KEY_ENABLED, false);
    }

    public int getBulkPageNo() {
        return bulkPageNo;
    }

    public void setBulkPageNo(int bulkPageNo) {
        this.bulkPageNo = bulkPageNo;
    }

    public void applyPageToAllItems() {
        if (category == null) {
            JsfUtil.addErrorMessage("Select a report format");
            return;
        }
        for (CommonReportItem i : listCommonRportItems(category)) {
            i.setPageNo(bulkPageNo);
            getFacade().edit(i);
        }
        JsfUtil.addSuccessMessage("Show on updated for all items of the format");
    }

    public void addNewValue() {
        current = new CommonReportItem();
        current.setName("New Value");
        current.setReportItemType(ReportItemType.PatientName);
        current.setCategory(category);
        CommonReportItem lastItem = getLastCommonReportItem();
        if (lastItem != null) {
            current.setCssFontFamily(lastItem.getCssFontFamily());
            current.setCssFontSize(lastItem.getCssFontSize());
            current.setCssFontStyle(lastItem.getCssFontStyle());
            current.setCssFontWeight(lastItem.getCssFontWeight());
        }
        getEjbFacade().create(current);
    }

    public void addNewCss() {
        current = new CommonReportItem();
        current.setName("New Css");
        current.setReportItemType(ReportItemType.PatientName);
        current.setCategory(category);
        CommonReportItem lastItem = getLastCommonReportItem();
        if (lastItem != null) {
            current.setCssFontFamily(lastItem.getCssFontFamily());
            current.setCssFontSize(lastItem.getCssFontSize());
            current.setCssFontStyle(lastItem.getCssFontStyle());
            current.setCssFontWeight(lastItem.getCssFontWeight());
        }
        getEjbFacade().create(current);
    }

    public void prepareAdd() {
        current = new CommonReportItem();
    }

    public void setSelectedItems(List<CommonReportItem> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        current = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
//        recreateModel();
//        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public CommonReportItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(CommonReportItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public CommonReportItem getCurrent() {
        if (current == null) {
            current = new CommonReportItem();
        }
        return current;
    }

    public void setCurrent(CommonReportItem current) {
        this.current = current;
    }

    private CommonReportItemFacade getFacade() {
        return ejbFacade;
    }

    public void duplicate() {
        if (category == null) {
            JsfUtil.addErrorMessage("Please selet a format");
            return;
        }
        List<CommonReportItem> ris = getItems();
        ReportFormat c = new ReportFormat();
        c.setName(category.getName() + "_1");
        c.setCode(category.getCode() + "_1");
        c.setDescription(category.getDescription() + "_1");
        c.setCreatedAt(new Date());
        c.setCreater(sessionController.getLoggedUser());
        getCategoryFacade().create(c);

        for (CommonReportItem ri : ris) {
            CommonReportItem tri = new CommonReportItem();
            ReportItem.copyReportItem(ri, tri);
            tri.setCategory(c);
            getFacade().create(tri);
        }

        reportFormatController.setItems(null);
    }

    public void addAllToCat() {
        List<CommonReportItem> is = getFacade().findAll();
        for (CommonReportItem ci : is) {
            ci.setCategory(category);
            getFacade().edit(ci);
        }
    }

    public List<CommonReportItem> getItems() {
        if (items != null) {
            return items;
        }
        String temSql;
        if (category != null) {
            temSql = "SELECT i FROM CommonReportItem i where i.retired=false and i.category=:cat order by i.name";
            Map m = new HashMap();
            m.put("cat", category);
            items = getFacade().findByJpql(temSql, m);
        } else {
            items = new ArrayList<>();
        }
        return items;
    }

    public boolean isShowBorders() {
        return showBorders;
    }

    public void setShowBorders(boolean showBorders) {
        this.showBorders = showBorders;
    }

    public List<CommonReportItem> getCategoryItems(Category cat) {
        List<CommonReportItem> cis;
        String temSql;
        if (cat != null) {
            temSql = "SELECT i FROM CommonReportItem i where i.retired=false and i.category=:cat order by i.name";
            Map m = new HashMap();
            m.put("cat", cat);
            cis = getFacade().findByJpql(temSql, m);
        } else {
            cis = new ArrayList<>();
        }
        return cis;
    }

    public ReportFormatController getReportFormatController() {
        return reportFormatController;
    }

    public UploadController getUploadController() {
        return uploadController;
    }

    public void setUploadController(UploadController uploadController) {
        this.uploadController = uploadController;
    }

    public CategoryFacade getCategoryFacade() {
        return categoryFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class CommonReportItemControllerConverter {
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
