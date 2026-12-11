package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.pharmacy.ConsumableCategoryController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmaceuticalItemCategoryController;
import com.divudi.domain.core.data.CategoryType;
import com.divudi.domain.core.data.SymanticHyrachi;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.DosageForm;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Nationality;
import com.divudi.core.entity.Religion;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.ServiceCategory;
import com.divudi.core.entity.ServiceSubCategory;
import com.divudi.core.entity.inward.InwardService;
import com.divudi.core.entity.inward.TimedItemCategory;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationCategory;
import com.divudi.core.entity.pharmacy.AssetCategory;
import com.divudi.core.entity.pharmacy.ConsumableCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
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
public class CategoryController implements Serializable {

    public CategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private CategoryFacade ejbFacade;

    List<Category> selectedItems;

    private Category current;

    private Category fromCategory;

    private Category toCategory;

    private List<Category> items = null;

    private List<Category> feeListTypes = null;

    private String selectText = "";

    @Inject
    ItemController itemController;

    @Inject
    PharmaceuticalItemCategoryController pharmaceuticalItemCategoryController;

    @Inject
    ConsumableCategoryController consumableCategoryController;

    private List<Category> serviceCategories;

    List<Category> nationalities;

    List<Category> religions;

    public String navigateToManageFeeListTypes() {
        fillFeeItemListTypes();
        return "/admin/pricing/fee_list_types?faces-redirect=true";
    }

    public String navigateToManageCategories() {
        return "/admin/items/category.xhtml?faces-redirect=true";
    }

    private void fillFeeItemListTypes() {
        String jpql = ((("Select c " + " from Category c ") + " where c.retired=:ret ") + " and c.symanticType=:st ") + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("st", SymanticHyrachi.Fee_List_Type);
        feeListTypes = getFacade().findByJpql(jpql, m);
    }

    public void saveFeeListType() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Entity to save");
            return;
        }
        current.setSymanticType(SymanticHyrachi.Fee_List_Type);
        save(current);
        fillFeeItemListTypes();
    }

    public void prepareAddFeeListType() {
        current = new Category();
        current.setSymanticType(SymanticHyrachi.Fee_List_Type);
    }

    public void deleteFeeListType() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Entity to save");
            return;
        }
        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetirer(sessionController.getLoggedUser());
        save(current);
        fillFeeItemListTypes();
        JsfUtil.addSuccessMessage("Deleted");
    }

    public void fromTransferItemsFromFromCategoryToToCategory() {
        if (fromCategory == null) {
            JsfUtil.addErrorMessage("From Category ?");
            return;
        }
        if (toCategory == null) {
            JsfUtil.addErrorMessage("To Category");
            return;
        }
        List<Item> cis = itemController.getItems(fromCategory);
        for (Item i : cis) {
            ////// // System.out.println("i.getName() = " + i.getName());
            i.setCategory(toCategory);
            itemController.saveSelected(i);
        }
    }

    public Category getFromCategory() {
        return fromCategory;
    }

    public void setFromCategory(Category fromCategory) {
        this.fromCategory = fromCategory;
    }

    public Category getToCategory() {
        return toCategory;
    }

    public void setToCategory(Category toCategory) {
        this.toCategory = toCategory;
    }

    public List<Category> completeCategory(String qry) {
        if (qry == null || qry.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = "SELECT c FROM Category c WHERE c.retired = false AND c.name LIKE :q ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("q", "%" + qry.trim() + "%");
        List<Category> c = getFacade().findByJpql(jpql, params);
        return c != null ? c : new ArrayList<>();
    }

    public List<Category> completeCategory(String qry, CategoryType categoryType) {
        if (qry == null || qry.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String jpql = "SELECT c FROM Category c WHERE c.retired = false "
                + "AND c.name LIKE :q AND c.categoryType = :type ORDER BY c.name";

        Map<String, Object> params = new HashMap<>();
        params.put("q", "%" + qry.trim() + "%");
        params.put("type", categoryType);

        List<Category> c = getFacade().findByJpql(jpql, params);
        return c != null ? c : new ArrayList<>();
    }

    public List<Category> completeFinancialCategory(String qry) {
        return completeCategory(qry, CategoryType.FINANCIAL_CATEGORY);
    }

    public Category findAndCreateCategoryByName(String qry) {
        Category c;
        String jpql;
        jpql = "select c from "
                + " Category c "
                + " where c.retired=:ret "
                + " and c.name=:name "
                + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        c = getFacade().findFirstByJpql(jpql, m);
        if (c == null) {
            c = new Category();
            c.setName(qry);
            c.setCode("category_" + CommonFunctions.nameToCode(qry));
            getFacade().create(c);
        }
        return c;
    }

    public Category findAndCreateCategoryByName(String qry, CategoryType type) {
        if (type != CategoryType.DOSAGE_FORM) {
            return findAndCreateCategoryByName(qry);
        }
        String jpql = "select c from "
                + " Category c "
                + " where c.retired=:ret "
                + " and c.name=:name "
                + " and (c.categoryType=:type or c.categoryType is null) "
                + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        m.put("type", type);
        Category c = getFacade().findFirstByJpql(jpql, m);
        if (c == null) {
            c = new DosageForm();
            c.setName(qry);
            c.setCode("category_" + CommonFunctions.nameToCode(qry));
            getFacade().create(c);
        }
        return c;
    }

    public Category findCategoryByName(String qry) {
        Category c;
        String jpql;
        jpql = ((("select c from " + " Category c ") + " where c.retired=:ret ") + " and c.name=:name ") + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        c = getFacade().findFirstByJpql(jpql, m);
        return c;
    }

    public List<Category> getSubCategories(Category cat) {
        List<Category> suggestions;
        String sql;
        HashMap tmpMap = new HashMap();
        sql = "select c from Category c where c.retired=false and c.parentCategory=:cat order by c.name";
        tmpMap.put("cat", cat);
        suggestions = getFacade().findByJpql(sql, tmpMap);
        return suggestions;
    }

    public List<Category> completeServiceCategory(String query) {
        List<Category> suggestions;
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String jpql = "SELECT c FROM Category c "
                + "WHERE c.retired = FALSE "
                + "AND (TYPE(c) = :sup OR TYPE(c) = :sub) "
                + "AND LOWER(c.name) LIKE :q "
                + "ORDER BY c.name";

        Map<String, Object> params = new HashMap<>();
        params.put("sup", ServiceCategory.class);
        params.put("sub", ServiceSubCategory.class);
        params.put("q", "%" + query.toLowerCase() + "%");

        suggestions = getFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
        return suggestions;
    }

    public List<Category> findServiceCategories() {
        List<Category> suggestions;
        String sql;
        HashMap tmpMap = new HashMap();
        sql = "select c "
                + " from Category c "
                + " where c.retired=false "
                + " and (type(c)= :sup or type(c)= :sub) "
                + " order by c.name";
        tmpMap.put("sup", ServiceCategory.class);
        tmpMap.put("sub", ServiceSubCategory.class);
        suggestions = getFacade().findByJpql(sql, tmpMap, TemporalType.TIMESTAMP);
        return suggestions;
    }

    public List<Category> completeInvestigationCategory(String query) {
        List<Category> suggestions;
        String sql;
        HashMap tmpMap = new HashMap();
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {

            sql = "select c from Category c where c.retired=false and type(c)= :cat and (c.name) like '%" + query.toUpperCase() + "%' order by c.name";
            //////// // System.out.println(sql);
            tmpMap.put("cat", InvestigationCategory.class);
            suggestions = getFacade().findByJpql(sql, tmpMap, TemporalType.TIMESTAMP);
        }
        return suggestions;
    }

    public List<Category> completeServiceInvestigationCategory(String query) {
        List<Category> suggestions;
        String sql;
        HashMap tmpMap = new HashMap();
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {

            sql = "select c from Category c where c.retired=false and (type(c)= :sup or type(c)= :sub or type(c)= :inv) and (c.name) like '%" + query.toUpperCase() + "%' order by c.name";
            //////// // System.out.println(sql);
            tmpMap.put("sup", ServiceCategory.class);
            tmpMap.put("sub", ServiceSubCategory.class);
            tmpMap.put("inv", InvestigationCategory.class);
            suggestions = getFacade().findByJpql(sql, tmpMap, TemporalType.TIMESTAMP);
        }
        return suggestions;
    }

    public List<Category> completeCategoryMatrix(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :service or type(c)= :sub or type(c)= :invest or "
                + "type(c)= :time or type(c)= :parm or type(c)= :con  ) and (c.name)"
                + " like :q order by c.name";

        temMap.put("service", ServiceCategory.class);
        temMap.put("sub", ServiceSubCategory.class);
        temMap.put("invest", InvestigationCategory.class);
        temMap.put("time", TimedItemCategory.class);
        temMap.put("parm", PharmaceuticalItemCategory.class);
        temMap.put("con", ConsumableCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> fetchCategoryList() {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :service or type(c)= :sub or type(c)= :invest or "
                + " like :q order by c.name";

        temMap.put("service", ServiceCategory.class);
        temMap.put("sub", ServiceSubCategory.class);
        temMap.put("invest", InvestigationCategory.class);

        c = getFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> completeCategoryService(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :service or type(c)= :sub  )"
                + " and (c.name)"
                + " like :q order by c.name";

        temMap.put("service", ServiceCategory.class);
        temMap.put("sub", ServiceSubCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> completeCategoryForInwardServiceMatrix(String qry) {
        Map temMap = new HashMap();
        String sql = "select distinct c from Item i join i.category c"
                + " where c.retired=false and i.retired=false"
                + " and (type(i)= :svc or type(i)= :inw or type(i)= :inv)"
                + " and upper(c.name) like :q order by c.name";
        temMap.put("svc", Service.class);
        temMap.put("inw", InwardService.class);
        temMap.put("inv", Investigation.class);
        temMap.put("q", "%" + (qry == null ? "" : qry.toUpperCase()) + "%");
        List<Category> c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);
        return c == null ? new ArrayList<>() : c;
    }

    public List<Category> completeCategoryServiceInvestigation(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c "
                + " where c.retired=false"
                + " and (type(c)= :service "
                + " or type(c)= :sub "
                + " or type(c)=:invest "
                + " or c.categoryType= :serviceType "
                + " or c.categoryType= :subType "
                + " or c.categoryType= :investType )"
                + " and (c.name)"
                + " like :q order by c.name";

        temMap.put("service", ServiceCategory.class);
        temMap.put("sub", ServiceSubCategory.class);
        temMap.put("invest", InvestigationCategory.class);
        temMap.put("serviceType", CategoryType.SERVICE_CATEGORY);
        temMap.put("subType", CategoryType.SERVICE_SUB_CATEGORY);
        temMap.put("investType", CategoryType.INVESTIGATION_CATEGORY);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> getServiceCategory() {
        return getServiceCategories();
    }

    public List<Category> completeCategoryServicePharmacy(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :service or type(c)= :sub or type(c)= :ph  )"
                + " and (c.name)"
                + " like :q order by c.name";

        temMap.put("service", ServiceCategory.class);
        temMap.put("sub", ServiceSubCategory.class);
        temMap.put("ph", PharmaceuticalItemCategory.class);

        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> completeCategoryInvestigation(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :invest ) and (c.name)"
                + " like :q order by c.name";

        temMap.put("invest", InvestigationCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> completeCategoryPharmacy(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c"
                + "  where c.retired=false"
                + " and (type(c)= :parm ) "
                + " and (c.name) like :q "
                + " order by c.name";

        temMap.put("parm", PharmaceuticalItemCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> fetchAllPharmaceuticalCategories() {
        List<Category> c;
        String jpql;
        Map params = new HashMap();
        jpql = "select c from Category c"
                + "  where c.retired=false"
                + " and (type(c)= :parm ) "
                + " order by c.name";
        params.put("parm", PharmaceuticalItemCategory.class);
        c = getFacade().findByJpql(jpql, params, TemporalType.DATE);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> completeCategoryStore(String qry) {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false"
                + " and (type(c)= :parm ) and (c.name)"
                + " like :q order by c.name";

        temMap.put("parm", ConsumableCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<Category> getItemsForPharmacy() {
        List<Category> c;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c where c.retired=false and (type(c)= :con)  order by c.name";

        temMap.put("con", PharmaceuticalCategory.class);

        c = getFacade().findByJpql(sql, temMap, TemporalType.DATE);

        if (c == null) {
            c = new ArrayList<Category>();
        }
        return c;
    }

    public List<Category> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from Category c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Category();
    }

    public void setSelectedItems(List<Category> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void save(Category categoryToSave) {
        if (categoryToSave == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (categoryToSave.getId() != null && categoryToSave.getId() > 0) {
            getFacade().edit(categoryToSave);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            categoryToSave.setCreatedAt(new Date());
            categoryToSave.setCreater(getSessionController().getLoggedUser());
            getFacade().create(categoryToSave);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public void saveSelected() {
        save(current);
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public CategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(CategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Category getCurrent() {
        return current;
    }

    public void setCurrent(Category current) {
        this.current = current;
    }

    public List<Category> completeConsumableAndAssetCategory(String qry) {
        List<Category> cc;
        String sql;
        Map temMap = new HashMap();

        sql = "select c from Category c"
                + "  where c.retired=false"
                + " and (type(c)= :parm or type(c)=:assetcat)"
                + " and (c.name) like :q "
                + " order by c.name";

        temMap.put("parm", ConsumableCategory.class);
        temMap.put("assetcat", AssetCategory.class);
        temMap.put("q", "%" + qry.toUpperCase() + "%");

        cc = getFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        if (cc == null) {
            cc = new ArrayList<>();
        }
        return cc;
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

    private CategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<Category> getItems() {
        if (items == null) {
            String j;
            j = (("select c " + " from Category c ") + " where c.retired=false ") + " order by c.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public List<Category> getPharmaceuticalAndConsumableItemCategories() {
        List<Category> combinedItems = new ArrayList<>();
        combinedItems.addAll(pharmaceuticalItemCategoryController.getItems());
        combinedItems.addAll(consumableCategoryController.getItemsAvailableSelectOne());
        return combinedItems;
    }

    public List<Category> getNationalities() {
        if (nationalities == null) {
            String jpql;
            jpql = "Select n from Nationality n where n.retired=false order by n.name";
            nationalities = getFacade().findByJpql(jpql);
        }
        return nationalities;
    }

    public List<Category> getReligions() {
        if (religions == null) {
            String jpql;
            jpql = "Select n from Religion n where n.retired=false order by n.name";
            religions = getFacade().findByJpql(jpql);
        }
        return religions;
    }

    public void addReligion() {
        if (selectText == null || selectText.trim().equals("")) {
            JsfUtil.addErrorMessage("Enter a name");
            return;
        }
        Religion r = new Religion();
        r.setName(selectText);
        r.setCreatedAt(new Date());
        r.setCreater(getSessionController().getLoggedUser());
        getFacade().create(r);
        religions = null;
        selectText = "";
        getReligions();
    }

    public void addNationality() {
        if (selectText == null || selectText.trim().equals("")) {
            JsfUtil.addErrorMessage("Enter a name");
            return;
        }
        Nationality r = new Nationality();
        r.setName(selectText);
        r.setCreatedAt(new Date());
        r.setCreater(getSessionController().getLoggedUser());
        getFacade().create(r);
        nationalities = null;
        selectText = "";
        getNationalities();
    }

    public void updateCategory(Category cat) {
        if (cat == null) {
            ////// // System.out.println("cat = " + cat);
            return;
        }
        getFacade().edit(cat);
        if (cat instanceof Religion) {
            religions = null;
            getReligions();
        } else if (cat instanceof Nationality) {
            nationalities = null;
            getNationalities();
        } else {
            items = null;
            getItems();
        }
    }

    public List<Category> getFeeListTypes() {
        if (feeListTypes == null) {
            fillFeeItemListTypes();
        }
        return feeListTypes;
    }

    public void setFeeListTypes(List<Category> feeListTypes) {
        this.feeListTypes = feeListTypes;
    }

    public List<Category> getServiceCategories() {
        if (serviceCategories == null) {
            serviceCategories = findServiceCategories();
        }
        return serviceCategories;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class CategoryControllerConverter {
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
