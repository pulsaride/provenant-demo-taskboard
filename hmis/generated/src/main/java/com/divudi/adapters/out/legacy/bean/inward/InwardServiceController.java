package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.ServiceSubCategoryController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.SessionNumberType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ServiceFee;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.inward.InwardService;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InwardServiceFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSubCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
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
public class InwardServiceController implements Serializable {

    public InwardServiceController() {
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
    private InwardServiceFacade ejbFacade;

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

    List<InwardService> selectedItems;

    private InwardService current;

    private List<InwardService> items = null;

    private List<InwardService> filterItem;

    String selectText = "";

    String bulkText = "";

    boolean billedAs;

    boolean reportedAs;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    List<InwardService> itemsToRemove;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    public List<InwardService> getItemsToRemove() {
        return itemsToRemove;
    }

    public void setItemsToRemove(List<InwardService> itemsToRemove) {
        this.itemsToRemove = itemsToRemove;
    }

    public void removeSelectedItems() {
        for (InwardService s : itemsToRemove) {
            s.setRetired(true);
            s.setRetireComments("Bulk Remove");
            s.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(s);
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

    public List<InwardService> completeService(String query) {
        List<InwardService> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ("select c from InwardService c where c.retired=false and (c.name) like '%" + query.toUpperCase()) + "%' order by c.name";
            suggestions = getFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public List<InwardService> getSelectedItems() {
        if (selectText.trim().equals("")) {
            selectedItems = getFacade().findByJpql("select c from InwardService c where c.retired=false order by c.name");
        } else {
            selectedItems = getFacade().findByJpql(("select c from InwardService c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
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

    public List<InwardService> completeItem(String qry) {
        List<InwardService> completeItems = getFacade().findByJpql(("select c from Item c where ( type(c) = InwardService or type(c) = Packege ) and c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        return completeItems;
    }

    public void prepareAdd() {
        current = new InwardService();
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

                InwardService tix = new InwardService();
                tix.setCode(code);
                tix.setName(ix);
                tix.setDepartment(null);

            } catch (Exception e) {
            }

        }
    }

    public void setSelectedItems(List<InwardService> selectedItems) {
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
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            //////// // System.out.println("4");
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(getCurrent());
            if (billedAs == false) {
                //////// // System.out.println("5");
                getCurrent().setBilledAs(getCurrent());
            }
            if (reportedAs == false) {
                //////// // System.out.println("6");
                getCurrent().setReportedAs(getCurrent());
            }
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        recreateModel();
        this.selectText = selectText;
    }

    public InwardServiceFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(InwardServiceFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public InwardService getCurrent() {
        if (current == null) {
            current = new InwardService();
        }
        return current;
    }

    public void setCurrent(InwardService current) {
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
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private InwardServiceFacade getFacade() {
        return ejbFacade;
    }

    public List<ItemFee> getItemFee() {
        List<ItemFee> temp;
        HashMap hash = new HashMap();
        String sql = "select c from ItemFee c where c.retired = false and type(c.item) = :ser order by c.item.name";
        hash.put("ser", InwardService.class);
        temp = getItemFeeFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP);

        if (temp == null) {
            return new ArrayList<ItemFee>();
        }

        return temp;
    }

    public List<ServiceFee> getServiceFee() {
        List<ServiceFee> temp = new ArrayList<ServiceFee>();

        for (InwardService s : getItem()) {
            ServiceFee si = new ServiceFee();
            si.setService(s);

            String sql = "select c from ItemFee c where c.retired = false and c.item.id =" + s.getId();

            si.setItemFees(getItemFeeFacade().findByJpql(sql));

            temp.add(si);
        }

        return temp;
    }

    public List<InwardService> getItems() {
        if (items == null) {
            items = findInwardServices();
        }
        return items;
    }

    public List<InwardService> findInwardServices() {
        String sql = "select c from InwardService c where c.retired=false order by c.name";
        return getFacade().findByJpql(sql);
    }

    public List<InwardService> getItem() {
        String sql;
        if (selectText.isEmpty()) {
            sql = "select c from InwardService c where c.retired=false order by c.category.name,c.name";
        } else {
            sql = ("select c from InwardService c where c.retired=false and (c.name) like '%" + selectText.toUpperCase()) + "%' order by c.category.name,c.name";
        }
        items = getFacade().findByJpql(sql);
        if (items == null) {
            items = new ArrayList<InwardService>();
        }
        return items;
    }

    public List<InwardService> getServiceDep() {
        if (items == null) {
            String sql;
            sql = "select c from InwardService c where c.retired=false order by c.category.name,c.name";

            //////// // System.out.println(sql);
            items = getFacade().findByJpql(sql);

            for (InwardService i : items) {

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
                items = new ArrayList<InwardService>();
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

    public List<InwardService> getFilterItem() {
        return filterItem;
    }

    public void setFilterItem(List<InwardService> filterItem) {
        this.filterItem = filterItem;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class InwardServiceControllerConverter {

        public InwardServiceControllerConverter() {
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
