package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.ServiceSubCategoryController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.SessionNumberType;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.inward.TheatreService;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSubCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
import com.divudi.adapters.out.legacy.core.facade.TheatreServiceFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class TheatreServiceController implements Serializable {

    public TheatreServiceController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    private ServiceSubCategoryController serviceSubCategoryController;

    @Inject
    private ItemController itemController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    TheatreServiceFacade theatreServiceFacade;

    @Autowired
    @Lazy
    private SpecialityFacade specialityFacade;

    @Inject
    private BillBeanController billBean;

    @Autowired
    @Lazy
    private ServiceCategoryFacade serviceCategoryFacade;

    @Autowired
    @Lazy
    private ServiceSubCategoryFacade serviceSubCategoryFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    List<TheatreService> selectedItems;

    TheatreService current;

    List<TheatreService> items = null;

    List<TheatreService> filterItem;

    String selectText = "";

    String bulkText = "";

    boolean billedAs;

    boolean reportedAs;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    List<TheatreService> itemsToRemove;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    public void removeSelectedItems() {
        for (TheatreService s : itemsToRemove) {
            s.setRetired(true);
            s.setRetireComments("Bulk Remove");
            s.setRetirer(getSessionController().getLoggedUser());
            getTheatreServiceFacade().edit(s);
        }
    }

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getCurrent().getInstitution() == null) {
            return new ArrayList<>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution.id=" + getCurrent().getInstitution().getId();
            d = getDepartmentFacade().findByJpql(sql);
        }
        return d;
    }

    public List<TheatreService> getSelectedItems() {
        if (selectText.trim().equals("")) {
            selectedItems = getTheatreServiceFacade().findByJpql("select c from TheatreService c where c.retired=false order by c.name");
        } else {
            selectedItems = getTheatreServiceFacade().findByJpql(("select c from TheatreService c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        }
        return selectedItems;
    }

    public boolean isBilledAs() {
        return billedAs;
    }

    public void setBilledAs(boolean billedAs) {
        this.billedAs = billedAs;
    }

    public boolean isReportedAs() {
        return reportedAs;
    }

    public void setReportedAs(boolean reportedAs) {
        this.reportedAs = reportedAs;
    }

    public String getBulkText() {
        return bulkText;
    }

    public void setBulkText(String bulkText) {
        this.bulkText = bulkText;
    }

    public List<TheatreService> completeItem(String qry) {
        List<TheatreService> completeItems = getTheatreServiceFacade().findByJpql(("select c from Item c where ( type(c) = TheatreService or type(c) = Packege ) and c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        return completeItems;
    }

    public void prepareAdd() {
        current = new TheatreService();
    }

    public void bulkUpload() {
        List<String> lstLines = Arrays.asList(getBulkText().split("\\r?\\n"));
        for (String s : lstLines) {
            List<String> w = Arrays.asList(s.split(","));
            try {
                String code = w.get(0);
                String ix = w.get(1);
                String ic = w.get(2);
                String f = w.get(4);
                //////// // System.out.println(code + " " + ix + " " + ic + " " + f);

                TheatreService tix = new TheatreService();
                tix.setCode(code);
                tix.setName(ix);
                tix.setDepartment(null);

            } catch (Exception e) {
            }

        }
    }

    public void setSelectedItems(List<TheatreService> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    public void recreateModel() {
        items = null;
        filterItem = null;
    }

    private boolean errorCheck() {
        if (getCurrent().isUserChangable() && (getCurrent().isDiscountAllowed() == true)) {
            JsfUtil.addErrorMessage("Cant tick both User can Change & Discount Allowed");
            return true;
        }
        return false;
    }

    public void generateCode() {
        String code = itemController.generateNextItemCode(getCurrent().getInstitution(), getCurrent().getDepartment());
        getCurrent().setCode(code);
    }

    public void saveSelected() {
        if (getCurrent().getDepartment() == null) {
            JsfUtil.addErrorMessage("Please Select Department");
            return;
        }
        if (getCurrent().getInwardChargeType() == null) {
            JsfUtil.addErrorMessage("Please Select Inward Charge type");
            return;
        }

        if (configOptionApplicationController.getBooleanValueByKey("Item Codes Generate - Automatically create Item Codes by Department.", false)) {
            if (getCurrent().getId() == null) {
                if (getCurrent().getCode() == null || getCurrent().getCode().trim().isEmpty()) {
                    String code = itemController.generateNextItemCode(getCurrent().getInstitution(), getCurrent().getDepartment());
                    getCurrent().setCode(code);
                }
            }
        }

        if (itemController.isItemCodeDuplicate(getCurrent().getCode(), getCurrent().getId())) {
            JsfUtil.addErrorMessage("Item code is already used");
            return;
        }

        itemController.warnIfItemNameDuplicated(getCurrent());

//        if (errorCheck()) {
//            return;
//        }
//        if (getServiceSubCategoryController().getParentCategory() != null) {
//            getCurrent().setCategory(getServiceSubCategoryController().getParentCategory());
//        }
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            //////// // System.out.println("1");
            if (billedAs == false) {
                //////// // System.out.println("2");
                getCurrent().setBilledAs(getCurrent());

            }
            if (reportedAs == false) {
                //////// // System.out.println("3");
                getCurrent().setReportedAs(getCurrent());
            }
            getTheatreServiceFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            //////// // System.out.println("4");
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getTheatreServiceFacade().create(getCurrent());
            if (billedAs == false) {
                //////// // System.out.println("5");
                getCurrent().setBilledAs(getCurrent());
            }
            if (reportedAs == false) {
                //////// // System.out.println("6");
                getCurrent().setReportedAs(getCurrent());
            }
            getTheatreServiceFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
        current=null;
        getCurrent();
    }

    public void setSelectText(String selectText) {
        recreateModel();
        this.selectText = selectText;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public void setCurrent(TheatreService current) {
        this.current = current;
        if (current != null) {
            if (current.getBilledAs() == current) {
                billedAs = false;
            } else {
                billedAs = true;
            }
            if (current.getReportedAs() == current) {
                reportedAs = false;
            } else {
                reportedAs = true;
            }
        }
    }

    public void delete() {
        for (ItemFee it : getFees(current)) {
            it.setRetired(true);
            it.setRetiredAt(new Date());
            it.setRetirer(getSessionController().getLoggedUser());
            getItemFeeFacade().edit(it);
        }

        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getTheatreServiceFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current=null;
        getCurrent();
    }

    public List<ItemFee> getItemFee() {
        List<ItemFee> temp;
        HashMap hash = new HashMap();
        String sql = "select c from ItemFee c where c.retired = false and type(c.item) = :ser order by c.item.name";
        hash.put("ser", TheatreService.class);
        temp = getItemFeeFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP);

        if (temp == null) {
            return new ArrayList<ItemFee>();
        }

        return temp;
    }

    public List<TheatreService> getItems() {
        String sql = "select c from TheatreService c where c.retired=false order by c.category.name,c.department.name";
        //////// // System.out.println(sql);
        items = getTheatreServiceFacade().findByJpql(sql);

        for (TheatreService i : items) {

            List<ItemFee> tmp = getFees(i);
            for (ItemFee itf : tmp) {
                i.setItemFee(itf);
            }
        }

        if (items == null) {
            items = new ArrayList<TheatreService>();
        }
        return items;
    }

    public List<TheatreService> getItem() {
        String sql;
        if (selectText.isEmpty()) {
            sql = "select c from TheatreService c where c.retired=false order by c.category.name,c.name";
        } else {
            sql = ("select c from TheatreService c where c.retired=false and (c.name) like '%" + selectText.toUpperCase()) + "%' order by c.category.name,c.name";
        }
        items = getTheatreServiceFacade().findByJpql(sql);
        if (items == null) {
            items = new ArrayList<TheatreService>();
        }
        return items;
    }

    public List<TheatreService> getServiceDep() {
        if (items == null) {
            String sql;
            sql = "select c from TheatreService c where c.retired=false order by c.category.name,c.name";

            //////// // System.out.println(sql);
            items = getTheatreServiceFacade().findByJpql(sql);

            for (TheatreService i : items) {

                List<ItemFee> tmp = getFees(i);
                for (ItemFee itf : tmp) {
                    i.setItemFee(itf);
                    if (itf.getFeeType() == FeeType.OwnInstitution) {
                        i.setHospitalFee(i.getHospitalFee() + itf.getFee());
                        i.setHospitalFfee(i.getHospitalFfee() + itf.getFfee());
                    } else if (itf.getFeeType() == FeeType.Staff) {
                        i.setProfessionalFee(i.getProfessionalFee() + itf.getFee());
                        i.setProfessionalFfee(i.getProfessionalFfee() + itf.getFfee());
                    }
                }
            }

            if (items == null) {
                items = new ArrayList<TheatreService>();
            }

        }
        return items;
    }

    private List<ItemFee> getFees(Item i) {
        String sql = "Select f From ItemFee f where f.retired=false and f.item.id=" + i.getId();
        return getItemFeeFacade().findByJpql(sql);
    }

    public SpecialityFacade getSpecialityFacade() {
        return specialityFacade;
    }

    public void setSpecialityFacade(SpecialityFacade specialityFacade) {
        this.specialityFacade = specialityFacade;
    }

    public ServiceSubCategoryController getServiceSubCategoryController() {
        return serviceSubCategoryController;
    }

    public void setServiceSubCategoryController(ServiceSubCategoryController serviceSubCategoryController) {
        this.serviceSubCategoryController = serviceSubCategoryController;
    }

    public ServiceCategoryFacade getServiceCategoryFacade() {
        return serviceCategoryFacade;
    }

    public void setServiceCategoryFacade(ServiceCategoryFacade serviceCategoryFacade) {
        this.serviceCategoryFacade = serviceCategoryFacade;
    }

    public ServiceSubCategoryFacade getServiceSubCategoryFacade() {
        return serviceSubCategoryFacade;
    }

    public void setServiceSubCategoryFacade(ServiceSubCategoryFacade serviceSubCategoryFacade) {
        this.serviceSubCategoryFacade = serviceSubCategoryFacade;
    }

    public CategoryFacade getCategoryFacade() {
        return categoryFacade;
    }

    public void setCategoryFacade(CategoryFacade categoryFacade) {
        this.categoryFacade = categoryFacade;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public InwardChargeType[] getInwardChargeTypes() {
        return InwardChargeType.values();
    }

    public SessionNumberType[] getSessionNumberType() {
        return SessionNumberType.values();
    }

    public ItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    public void setItemFeeFacade(ItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public TheatreServiceFacade getTheatreServiceFacade() {
        return theatreServiceFacade;
    }

    public void setTheatreServiceFacade(TheatreServiceFacade theatreServiceFacade) {
        this.theatreServiceFacade = theatreServiceFacade;
    }

    public TheatreService getCurrent() {
        if (current == null) {
            current = new TheatreService();
        }
        return current;
    }

    public void setItems(List<TheatreService> items) {
        this.items = items;
    }

    public List<TheatreService> getFilterItem() {
        return filterItem;
    }

    public void setFilterItem(List<TheatreService> filterItem) {
        this.filterItem = filterItem;
    }

    public List<TheatreService> getItemsToRemove() {
        return itemsToRemove;
    }

    public void setItemsToRemove(List<TheatreService> itemsToRemove) {
        this.itemsToRemove = itemsToRemove;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ServiceControllerConverter {

        public ServiceControllerConverter() {
        }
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
