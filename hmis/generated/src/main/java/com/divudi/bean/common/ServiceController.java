package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import org.apache.poi.ss.usermodel.*;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.SessionNumberType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ServiceFee;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.Service;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSubCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ServiceController implements Serializable {

    public ServiceController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    private ServiceSubCategoryController serviceSubCategoryController;

    @Inject
    private ItemController itemController;

    @Autowired
    @Lazy
    private ServiceFacade ejbFacade;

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

    @Autowired
    @Lazy
    private FeeFacade feeFacade;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    List<Service> selectedItems;

    List<Service> selectedRetiredItems;

    private Service current;

    Service currentInactiveService;

    private List<Service> items = null;

    private List<Service> filterItem;

    String selectText = "";

    String selectRetiredText = "";

    String bulkText = "";

    boolean billedAs;

    boolean reportedAs;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    List<Service> itemsToRemove;

    private Institution institution;

    private Department department;

    private Category category;

    private InwardChargeType inwardChargeType;

    private String genaratedServiceCode;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    List<Service> deletedServices;

    List<Service> deletingServices;
    // TODO(methods_dropped_legacy_signature: getFile, setFile)

    public List<Service> getItemsToRemove() {
        return itemsToRemove;
    }

    public void setItemsToRemove(List<Service> itemsToRemove) {
        this.itemsToRemove = itemsToRemove;
    }

    public String navigateToDownloadItems() {
        return "/admin/items/downloads";
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadServicesAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadServicesAsExcel — see lower::lir's module docs");
    }

    public void removeSelectedItems() {
        for (Service s : itemsToRemove) {
            s.setRetired(true);
            s.setRetireComments("Bulk Remove");
            s.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(s);
        }
        itemsToRemove = null;
        items = null;
    }

    public List<Service> getSelectedRetiredItems() {
        return selectedRetiredItems;
    }

    public void setSelectedRetiredItems(List<Service> selectedRetiredItems) {
        this.selectedRetiredItems = selectedRetiredItems;
    }

    public String getSelectRetiredText() {
        return selectRetiredText;
    }

    public void setSelectRetiredText(String selectRetiredText) {
        this.selectRetiredText = selectRetiredText;
    }

    public Service getCurrentInactiveService() {
        return currentInactiveService;
    }

    public void setCurrentInactiveService(Service currentInactiveService) {
        this.currentInactiveService = currentInactiveService;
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

    public List<Service> completeService(String query) {
        List<Service> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<Service>();
        } else {
            sql = ("select c from Service c where c.retired=false and (c.name) like '%" + query.toUpperCase()) + "%' order by c.name";
            suggestions = getFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public List<Service> getSelectedItems() {
        if (selectText.trim().isEmpty()) {
            selectedItems = getFacade().findByJpql("select c from Service c where c.retired=false order by c.name");
        } else {
            selectedItems = getFacade().findByJpql(("select c from Service c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        }
        return selectedItems;
    }

    public List<Service> getRetiredSelectedItems() {
        if (selectRetiredText.trim().isEmpty()) {
            selectedRetiredItems = getFacade().findByJpql("select c from Service c where c.retired=true order by c.name");
        } else {
            selectedRetiredItems = getFacade().findByJpql(("select c from Service c where c.retired=true and (c.name) like '%" + getSelectRetiredText().toUpperCase()) + "%' order by c.name");
        }
        return selectedRetiredItems;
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

    public List<Service> completeItem(String qry) {
        List<Service> completeItems = getFacade().findByJpql((((("select c from Item c " + " where ( type(c) = Service or type(c) = Packege ) ") + " and c.retired=false and (c.name) like '%") + qry.toUpperCase()) + "%'") + "  order by c.name");
        return completeItems;
    }

    public void prepareAdd() {
        current = new Service();
    }

    public void bulkUpload() {
        String[] lstLines = getBulkText().split("\\r?\\n");
        for (String s : lstLines) {
            List<String> w = Arrays.asList(s.split(","));
            try {
                String code = w.get(0);
                String ix = w.get(1);
                String ic = w.get(2);
                String f = w.get(4);
                //////// // System.out.println(code + " " + ix + " " + ic + " " + f);

                Service tix = new Service();
                tix.setCode(code);
                tix.setName(ix);
                tix.setDepartment(null);

            } catch (Exception ignored) {
            }

        }
    }

    public void setSelectedItems(List<Service> selectedItems) {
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
        if (getCurrent().isUserChangable() && getCurrent().isDiscountAllowed()) {
            JsfUtil.addErrorMessage("Cant tick both User can Change & Discount Allowed");
            return true;
        }
        return false;
    }

    public String generateShortCode(String name) {
        // Initialize the code as an empty string.
        StringBuilder code = new StringBuilder();
        if (name == null) {
            return "";
        }
        if (name.trim().isEmpty()) {
            return "";
        }

        // Split the name into words using space as the delimiter.
        String[] words = name.split(" ");

        // If there's only one word, take the first three letters as the code.
        if (words.length == 1 && words[0].length() >= 3) {
            code = new StringBuilder(words[0].substring(0, 3).toLowerCase());
        } else {
            // If there are multiple words, take the first letter of each word as the code.
            for (String word : words) {
                if (!word.isEmpty()) {
                    code.append(word.charAt(0));
                }
            }
            // Make the code lowercase for simplicity.
            code = new StringBuilder(code.toString().toLowerCase());
        }

        return code.toString();
    }

    public void genarateItemCode(List<Service> temp) {
        Integer max = 0;
        String itemPatternString = returnPatternForItemCode();
        if (temp != null && !temp.isEmpty()) {
            for (Service service : temp) {
                Integer itemCodeNumber = returnNumberForItemCode(service.getCode());
                if (itemCodeNumber > max) {
                    max = itemCodeNumber;
                }
            }
        }
        String ItemCode = itemPatternString + ((max + 1));
        setGenaratedServiceCode(ItemCode);
    }

    public Integer returnNumberForItemCode(String itemCode) {
        int code = 0;
        String[] parts = itemCode.split("\\D+");
        for (String part : parts) {
            if (!part.isEmpty()) {
                return Integer.valueOf(part);
            }
        }
        return code++;
    }

    public String returnPatternForItemCode() {
        String pattern = "";
        String ins = current.getInstitution().getName();
        String dep = current.getDepartment().getName();
        String charge = current.getInwardChargeType().getLabel();
        String insPat = "";
        String depPat = "";
        String chagPat = "";
        if (ins != null) {
            insPat = ins.substring(0, 3);
        }
        if (dep != null) {
            depPat = dep.substring(0, 3);
        }
        if (charge != null) {
            chagPat = charge.substring(0, 3);
        }
        pattern = ((((insPat.toUpperCase() + "/") + depPat.toUpperCase()) + "/") + chagPat.toUpperCase()) + "/";
        return pattern;
    }

    public void getItemsCategoryBased() {
        List<Service> temp;
        HashMap hash = new HashMap();
        String sql = "select c from Service c "
                + "where c.retired = false "
                + "and c.category = :sCat "
                + "order by c.id desc";

        hash.put("sCat", getCurrent().getCategory());
        temp = getItemFeeFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP, 10);
        genarateItemCode(temp);
    }

    public void setServiceCode() {
        getItemsCategoryBased();
        String serviceCode = genaratedServiceCode;
        if (serviceCode != null) {
            getCurrent().setCode(serviceCode);
        }
    }

    public void generateCode() {
        String code = itemController.generateNextItemCode(getCurrent().getInstitution(), getCurrent().getDepartment());
        getCurrent().setCode(code);
    }

    public Boolean checkServiceCodeDuplicate(String genaratedServiceCode) {
        return !itemController.isItemCodeDuplicate(genaratedServiceCode, getCurrent().getId());
    }

    public void saveSelected() {
        if (getCurrent().getName() == null || getCurrent().getName().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter a name");
            return;
        }

        if (getCurrent().getCategory() == null) {
            JsfUtil.addErrorMessage("Please Select Category");
            return;
        }

        if (getCurrent().getInwardChargeType() == null) {
            JsfUtil.addErrorMessage("Please Select Inward Charge type");
            return;
        }

        if (getCurrent().getDepartment() == null) {
            JsfUtil.addErrorMessage("Please Select Department");
            return;
        }

        if (getCurrent().getId() == null
                && (getCurrent().getCode() == null || getCurrent().getCode().trim().isEmpty())) {
            if (configOptionApplicationController.getBooleanValueByKey(
                    "Item Codes Generate - Automatically create Item Codes by Department.", true)) {
                String code = itemController.generateNextItemCode(getCurrent().getInstitution(), getCurrent().getDepartment());
                getCurrent().setCode(code);
            }
        }

        if (!checkServiceCodeDuplicate(getCurrent().getCode())) {
            JsfUtil.addErrorMessage("Service code is alredy used");
            return;
        }

        itemController.warnIfItemNameDuplicated(getCurrent());

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Update Successfully");
        } else {
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }

        recreateModel();
        getItems();
    }

    public void save(Service service) {
        if (service == null) {
            return;
        }
        if (service.getInwardChargeType() == null) {
            return;
        }
        if (service == null || service.getName().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter a name");
        } else {
            if (service.getFullName() == null) {
                service.setFullName(service.getName());
            }
            if (service.getPrintName() == null) {
                service.setPrintName(service.getName());
            }
            if (service.getCode() == null || service.getCode().isEmpty()) {
                service.setCode(genaratedServiceCode);
            }
        }

//        if (errorCheck()) {
//            return;
//        }
//        if (getServiceSubCategoryController().getParentCategory() != null) {
//            service.setCategory(getServiceSubCategoryController().getParentCategory());
//        }
        ////// // System.out.println("service.getId() = " + service);
        ////// // System.out.println("service.getId() = " + service.getId());
        if (service.getId() != null && service.getId() > 0) {
            //////// // System.out.println("1");
            if (billedAs == false) {
                //////// // System.out.println("2");
                service.setBilledAs(service);

            }
            if (reportedAs == false) {
                //////// // System.out.println("3");
                service.setReportedAs(service);
            }
            getFacade().edit(service);
            JsfUtil.addSuccessMessage("Saved Old Successfully");
        } else {
            //////// // System.out.println("4");
            service.setCreatedAt(new Date());
            service.setCreater(getSessionController().getLoggedUser());

            if (!checkServiceCodeDuplicate(getCurrent().getCode())) {
                JsfUtil.addErrorMessage("Service code is alredy used");
                return;
            } else {
                getFacade().create(service);
            }

            if (billedAs == false) {
                //////// // System.out.println("5");
                service.setBilledAs(service);
            }
            if (reportedAs == false) {
                //////// // System.out.println("6");
                service.setReportedAs(service);
            }

            if (!checkServiceCodeDuplicate(genaratedServiceCode)) {
                JsfUtil.addErrorMessage("Service code is alredy used");
                return;
            } else {
                getFacade().edit(service);
                JsfUtil.addSuccessMessage("Saved Successfully");
            }
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        recreateModel();
        this.selectText = selectText;
    }

    public ServiceFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ServiceFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Service getCurrent() {
        if (current == null) {
            current = new Service();
        }
        return current;
    }

    public void setCurrent(Service current) {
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
            JsfUtil.addSuccessMessage("Deleted Successfull");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    public void activateService() {
        for (ItemFee it : getFees(currentInactiveService)) {
            it.setRetired(true);
            it.setRetiredAt(new Date());
            it.setRetirer(getSessionController().getLoggedUser());
            getItemFeeFacade().edit(it);
        }

        if (currentInactiveService != null) {
            currentInactiveService.setRetired(false);
            currentInactiveService.setRetiredAt(new Date());
            currentInactiveService.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(currentInactiveService);
            JsfUtil.addSuccessMessage("Deleted Successfull");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getSelectedRetiredItems();
    }

    private ServiceFacade getFacade() {
        return ejbFacade;
    }

    public List<ItemFee> getItemFee() {
        List<ItemFee> temp;
        HashMap hash = new HashMap();
        String sql = "select c from ItemFee c where c.retired = false and type(c.item) = :ser order by c.item.name";
        hash.put("ser", Service.class);
        temp = getItemFeeFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP);

        if (temp == null) {
            return new ArrayList<ItemFee>();
        }

        return temp;
    }

    public List<ServiceFee> getServiceFee() {
        List<ServiceFee> temp = new ArrayList<ServiceFee>();

        for (Service s : getItem()) {
            ServiceFee si = new ServiceFee();
            si.setService(s);

            String sql = "select c from ItemFee c where c.retired = false and c.item.id =" + s.getId();

            si.setItemFees(getItemFeeFacade().findByJpql(sql));

            temp.add(si);
        }

        return temp;
    }

    public List<Service> getDeletedServices() {
        return deletedServices;
    }

    public void setDeletedServices(List<Service> deletedServices) {
        this.deletedServices = deletedServices;
    }

    public List<Service> getDeletingServices() {
        return deletingServices;
    }

    public void setDeletingServices(List<Service> deletingServices) {
        this.deletingServices = deletingServices;
    }

    public void listDeletedServices() {
        String sql = "select c from Service c where c.retired=true order by c.category.name,c.department.name";
        deletedServices = getFacade().findByJpql(sql);
        if (deletedServices == null) {
            deletedServices = new ArrayList<>();
        }
    }

    public void undeleteSelectedServices() {
        for (Service s : deletingServices) {
            s.setRetired(false);
            s.setRetiredAt(null);
            s.setRetirer(null);
            getFacade().edit(s);
            ////// // System.out.println("undeleted = " + s);
        }
        deletingServices = null;
        listDeletedServices();
    }

    public List<Service> getItems() {
        if (items == null) {
            fillItems();
        }
        return items;
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadOpdItemNamesAndFee() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadOpdItemNamesAndFee — see lower::lir's module docs");
    }

    public void addItemsAndFees(Map<String, Double> resultMap) {
        Department dept = getDepartment();
        Institution ins = getInstitution();
        Category cat = getCategory();
        InwardChargeType ic = getInwardChargeType();

        for (Map.Entry<String, Double> entry : resultMap.entrySet()) {
            String name = entry.getKey();
            Double fee = entry.getValue();
            Item item = addItem(name, fee, dept, ins, cat, ic);
            addFee(item, fee);
        }
    }

    private Service addItem(String name, Double fee, Department dept, Institution ins, Category cat, InwardChargeType ic) {
        Service i = new Service();
        i.setName(name);
        i.setFullName(name);
        i.setPrintName(name);
        i.setInwardChargeType(ic);
        i.setCreatedAt(new Date());
        i.setCreater(sessionController.getLoggedUser());
        i.setCategory(cat);
        i.setDblValue(fee);
        i.setDepartment(dept);
        i.setInstitution(ins);
        i.setDepartmentType(DepartmentType.Opd);
        i.setDiscountAllowed(true);
        i.setForBillType(BillType.OpdBill);
        i.setUserChangable(true);
        i.setTotalForForeigner(fee);
        i.setTotal(fee);
        i.setTotalFee(0);
        i.setTotalFfee(fee);
        i.setRequestForQuentity(true);
        ejbFacade.create(i);
        return i;
    }

    private void addFee(Item item, Double fee) {
        ItemFee f = new ItemFee();
        f.setItem(item);
        f.setFee(fee);
        f.setFeeType(FeeType.Service);
        f.setCode("hospital_fee");
        f.setCreatedAt(new Date());
        f.setCreater(sessionController.getLoggedUser());
        f.setDepartment(item.getDepartment());
        f.setInstitution(item.getInstitution());
        f.setDiscountAllowed(true);
        f.setFfee(fee);
        f.setHospitalFee(fee);
        f.setHospitalFfee(fee);
        f.setName("Hospital Fee");
        itemFeeFacade.create(f);
    }

    public void fillItems() {
        String sql = "select c "
                + " from Service c "
                + " where c.retired=false "
                + " order by c.category.name,c.department.name";
        items = getFacade().findByJpql(sql);
        for (Service i : items) {
            List<ItemFee> tmp = getFees(i);
            i.setItemFees(tmp);
            for (ItemFee itf : tmp) {
                i.setItemFee(itf);
            }
        }
        if (items == null) {
            items = new ArrayList<Service>();
        }
    }

    public List<Service> getItem() {
        String sql;
        if (selectText.isEmpty()) {
            sql = "select c from Service c where c.retired=false order by c.category.name,c.name";
        } else {
            sql = ("select c from Service c where c.retired=false and (c.name) like '%" + selectText.toUpperCase()) + "%' order by c.category.name,c.name";
        }
        items = getFacade().findByJpql(sql);
        if (items == null) {
            items = new ArrayList<Service>();
        }
        return items;
    }

    public List<Service> getServiceDep() {
        if (items == null) {
            String sql;
            sql = "select c from Service c where c.retired=false order by c.category.name,c.name";

            //////// // System.out.println(sql);
            items = getFacade().findByJpql(sql);

            for (Service i : items) {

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
                items = new ArrayList<Service>();
            }

        }
        return items;
    }

    public List<ItemFee> getFees(Item i) {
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

    public SessionNumberType[] getSessionNumberType() {
        return SessionNumberType.values();
    }

    public ItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public void setItemFeeFacade(ItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Service> getFilterItem() {
        return filterItem;
    }

    public void setFilterItem(List<Service> filterItem) {
        this.filterItem = filterItem;
    }

    public FeeFacade getFeeFacade() {
        return feeFacade;
    }

    public void setFeeFacade(FeeFacade feeFacade) {
        this.feeFacade = feeFacade;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public InwardChargeType getInwardChargeType() {
        return inwardChargeType;
    }

    public void setInwardChargeType(InwardChargeType inwardChargeType) {
        this.inwardChargeType = inwardChargeType;
    }

    public String getGenaratedServiceCode() {
        return genaratedServiceCode;
    }

    public void setGenaratedServiceCode(String genaratedServiceCode) {
        this.genaratedServiceCode = genaratedServiceCode;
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
