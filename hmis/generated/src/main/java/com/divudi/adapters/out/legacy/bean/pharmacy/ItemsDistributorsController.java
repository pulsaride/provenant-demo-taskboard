package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PackageFee;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.PackageFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PackegeFacade;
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
public class ItemsDistributorsController implements Serializable {

    public ItemsDistributorsController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ItemsDistributorsFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private PackegeFacade packegeFacade;

    @Autowired
    @Lazy
    private PackageFeeFacade packageFeeFacade;

    @Inject
    SessionController sessionController;

    @Inject
    private DealerController dealerController;

    private ItemsDistributors current;

    private List<ItemsDistributors> items = null;

    private List<ItemsDistributors> searchItems = null;

    private SearchKeyword searchKeyword;

    Institution currentInstitution;

    private Item currentItem;

    private PackageFee currentFee;

    private Double total = 0.0;

    public Institution getCurrentInstitution() {
        return currentInstitution;
    }

    public void setCurrentInstitution(Institution currentInstitution) {
        this.currentInstitution = currentInstitution;
    }

    private boolean checkItem() {
        if (getCurrentInstitution() == null) {
            return false;
        }
        if (getCurrentItem() == null) {
            return false;
        }
        String sql = (((("Select i from ItemsDistributors i where i.retired=false" + " and i.institution.id= ") + getCurrentInstitution().getId()) + " and ") + " i.item.id=") + getCurrentItem().getId();
        ItemsDistributors tmp = getFacade().findFirstByJpql(sql);
        if (tmp != null) {
            return true;
        } else {
            return false;
        }
    }

    public Institution getDistributor(Item i) {
        String sql = ("Select i from ItemsDistributors i where i.retired=false" + " and i.item=:item") + " order by i.id desc";
        Map m = new HashMap();
        m.put("item", i);
        ItemsDistributors tmp = getFacade().findFirstByJpql(sql, m);
        if (tmp != null) {
            return tmp.getInstitution();
        } else {
            return null;
        }
    }

    public void addItemToDistributor() {
        if (getCurrentInstitution() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrentItem() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        if (checkItem()) {
            JsfUtil.addErrorMessage("Item already added for this dealor");
            return;
        }

        ItemsDistributors pi = new ItemsDistributors();

        pi.setInstitution(getCurrentInstitution());
        pi.setItem(getCurrentItem());
        pi.setCreatedAt(new Date());
        pi.setCreater(getSessionController().getLoggedUser());
        if (pi.getId() == null) {
            getFacade().create(pi);
        }
        JsfUtil.addSuccessMessage("Added");
        recreateModel();
        listItemForDistributer();
    }

    public void removeFromPackage() {
        if (getCurrentInstitution() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        getCurrent().setRetired(true);
        getCurrent().setRetirer(getSessionController().getLoggedUser());
        getCurrent().setRetiredAt(new Date());
        getFacade().edit(getCurrent());
        JsfUtil.addSuccessMessage("Item Removed");
        recreateModel();
        listItemForDistributer();
    }

    public void prepareAdd() {
        current = new ItemsDistributors();
    }

    public ItemsDistributorsFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ItemsDistributorsFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ItemsDistributors getCurrent() {
        if (current == null) {
            current = new ItemsDistributors();
            total = 0.0;
            currentFee = null;
        }
        return current;
    }

    public void setCurrent(ItemsDistributors current) {
        this.current = current;
    }

    private ItemsDistributorsFacade getFacade() {
        return ejbFacade;
    }

    public List<ItemsDistributors> getItems() {
        return items;
    }

    public void listItemForDistributer() {
        if (getCurrentInstitution() == null) {
            items = new ArrayList<>();
            return;
        }
        String temSql;
        HashMap hm = new HashMap();
        temSql = ((("SELECT i FROM ItemsDistributors i" + " where i.retired=false ") + " and i.item.retired=false") + " and i.institution=:ins ") + " order by i.item.name";
        hm.put("ins", getCurrentInstitution());
        items = getFacade().findByJpql(temSql, hm);
        if (items == null) {
            items = new ArrayList<>();
        }
    }

    public void createItemDistributorTable() {
        searchItems = null;
        String sql;
        HashMap tmp = new HashMap();

        sql = " SELECT b FROM ItemsDistributors b where b.item.retired=false "
                + " and b.institution.retired=false and b.retired=false";

        if (getSearchKeyword().getInstitution() != null && !getSearchKeyword().getInstitution().trim().isEmpty()) {
            sql += " and  ((b.institution.name) like :ins )";
            tmp.put("ins", "%" + getSearchKeyword().getInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().isEmpty()) {
            sql += " and  ((b.item.name) like :itm )";
            tmp.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().isEmpty()) {
            sql += " and  ((b.item.code) like :cde )";
            tmp.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCategory() != null && !getSearchKeyword().getCategory().trim().isEmpty()) {
            sql += " and  ((b.item.category.name) like :cat )";
            tmp.put("cat", "%" + getSearchKeyword().getCategory().trim().toUpperCase() + "%");
        }

        sql += " order by b.institution.name,b.item.name ";

        searchItems = getFacade().findByJpql(sql, tmp);
    }

    private void recreateModel() {
        total = 0.0;
        items = null;
        currentItem = null;
        currentFee = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {

            getFacade().edit(current);

            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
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

    public void setItems(List<ItemsDistributors> items) {
        this.items = items;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public Item getCurrentItem() {
        return currentItem;
    }

    public void setCurrentItem(Item currentItem) {
        this.currentItem = currentItem;
    }

    public PackegeFacade getPackegeFacade() {
        return packegeFacade;
    }

    public void setPackegeFacade(PackegeFacade packegeFacade) {
        this.packegeFacade = packegeFacade;
    }

    public PackageFee getCurrentFee() {
        if (currentFee == null) {
            currentFee = new PackageFee();
        }
        return currentFee;
    }

    public void setCurrentFee(PackageFee currentFee) {
        this.currentFee = currentFee;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public PackageFeeFacade getPackageFeeFacade() {
        return packageFeeFacade;
    }

    public void setPackageFeeFacade(PackageFeeFacade packageFeeFacade) {
        this.packageFeeFacade = packageFeeFacade;
    }

    public DealerController getDealerController() {
        return dealerController;
    }

    public void setDealerController(DealerController dealerController) {
        this.dealerController = dealerController;
    }

    public SearchKeyword getSearchKeyword() {
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public List<ItemsDistributors> getSearchItems() {
        if (searchKeyword == null) {
            searchKeyword = new SearchKeyword();
        }
        return searchItems;
    }

    public void setSearchItems(List<ItemsDistributors> searchItems) {
        this.searchItems = searchItems;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ItemsDistributorsControllerConverter {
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
