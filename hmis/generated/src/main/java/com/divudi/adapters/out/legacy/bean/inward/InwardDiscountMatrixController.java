package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.ServiceCategory;
import com.divudi.core.entity.ServiceSubCategory;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.InwardDiscountMatrix;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.lab.InvestigationCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.inward.DiscountSetupService;
import com.divudi.adapters.out.legacy.service.inward.DiscountSetupService.ItemScope;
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

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class InwardDiscountMatrixController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PriceMatrixFacade ejbFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private DiscountSetupService discountSetupService;

    private PriceMatrix current;

    private List<PriceMatrix> items;

    private List<PriceMatrix> filterItems;

    private Department department;

    private Category category;

    private List<Category> categories;

    private List<Category> serviceInvestigationCategories;

    private List<String> roomChargeTypeNames;

    private List<Category> roomCategories;

    private List<Category> allRoomCategories;

    private List<String> setupScopeNames;

    private Long legacyCategoryCount;

    private Map<String, Long> discountNotAllowedCounts;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private PaymentScheme paymentScheme;

    private double discountPercent;

    private InwardChargeType inwardChargeType;

    private Institution creditCompany;
    // TODO(methods_dropped_legacy_signature: getPharmaceuticalCategoryConverter, getCategoryConverter)

    public String navigateToDiscountMatrixServiceInvestigation() {
        prepareAdd();
        return "/inward/inward_discount_matrix_service_investigation?faces-redirect=true";
    }

    public String navigateToDiscountMatrixPharmacy() {
        prepareAdd();
        return "/inward/inward_discount_matrix_pharmacy?faces-redirect=true";
    }

    public String navigateToDiscountMatrixRoomCharges() {
        prepareAdd();
        return "/inward/inward_discount_matrix_room_charges?faces-redirect=true";
    }

    public void prepareAdd() {
        department = null;
        category = null;
        categories = null;
        serviceInvestigationCategories = null;
        roomChargeTypeNames = null;
        roomCategories = null;
        allRoomCategories = null;
        legacyCategoryCount = null;
        discountNotAllowedCounts = null;
        admissionType = null;
        paymentMethod = null;
        paymentScheme = null;
        discountPercent = 0.0;
        inwardChargeType = null;
        creditCompany = null;
        items = null;
        filterItems = null;
    }

    public void saveForServiceInvestigation() {
        saveCategoryRows(this::loadServiceInvestigation);
    }

    public void saveForPharmacy() {
        saveCategoryRows(this::loadPharmacy);
    }

    private void saveCategoryRows(Runnable reload) {
        if (paymentScheme == null) {
            JsfUtil.addErrorMessage("Please select a Discount Scheme");
            return;
        }

        if (categories == null || categories.isEmpty()) {
            JsfUtil.addErrorMessage("Please select at least one category");
            return;
        }

        if (discountPercent < 0.0 || discountPercent > 100.0) {
            JsfUtil.addErrorMessage("Discount % must be between 0 and 100");
            return;
        }

        int added = 0;
        int skipped = 0;
        for (Category c : categories) {
            if (c == null) {
                continue;
            }
            if (findActiveDuplicate(department, c, admissionType, paymentMethod, paymentScheme, creditCompany) != null) {
                skipped++;
                continue;
            }
            InwardDiscountMatrix entry = buildEntry();
            entry.setCategory(c);
            ejbFacade.create(entry);
            added++;
        }

        if (added > 0) {
            JsfUtil.addSuccessMessage(added + " added" + (skipped > 0 ? ", " + skipped + " skipped (already exist)" : ""));
        } else {
            JsfUtil.addErrorMessage("Nothing added - all " + skipped + " selected categories already have this discount");
        }

        categories = null;
        reload.run();
    }

    private InwardDiscountMatrix findActiveDuplicate(Department dep, Category cat, AdmissionType at, PaymentMethod pm, PaymentScheme ps, Institution cc) {
        StringBuilder jpql = new StringBuilder("select a from InwardDiscountMatrix a"
                + " where a.retired = false and a.inwardChargeType is null");
        Map<String, Object> params = new HashMap<>();
        appendNullSafe(jpql, params, "a.department", "dep", dep);
        appendNullSafe(jpql, params, "a.category", "cat", cat);
        appendNullSafe(jpql, params, "a.admissionType", "at", at);
        appendNullSafe(jpql, params, "a.paymentMethod", "pm", pm);
        appendNullSafe(jpql, params, "a.paymentScheme", "ps", ps);
        appendNullSafe(jpql, params, "a.creditCompany", "cc", cc);
        appendNullSafe(jpql, params, "a.roomCategory", "rc", null);
        return (InwardDiscountMatrix) ejbFacade.findFirstByJpql(jpql.toString(), params);
    }

    private void appendNullSafe(StringBuilder jpql, Map<String, Object> params, String path, String name, Object value) {
        if (value == null) {
            jpql.append(" and ").append(path).append(" is null");
        } else {
            jpql.append(" and ").append(path).append(" = :").append(name);
            params.put(name, value);
        }
    }

    public void saveForRoomCharges() {
        if (paymentScheme == null) {
            JsfUtil.addErrorMessage("Please select a Discount Scheme");
            return;
        }
        List<InwardChargeType> types = getSelectedRoomChargeTypes();
        if (types.isEmpty()) {
            JsfUtil.addErrorMessage("Please select at least one Room Charge Type");
            return;
        }
        if (discountPercent < 0.0 || discountPercent > 100.0) {
            JsfUtil.addErrorMessage("Discount % must be between 0 and 100");
            return;
        }
        List<Category> rcs = new ArrayList<>();
        if (roomCategories == null || roomCategories.isEmpty()) {
            rcs.add(null);
        } else {
            rcs.addAll(roomCategories);
        }

        int added = 0;
        int skipped = 0;
        for (InwardChargeType t : types) {
            for (Category rc : rcs) {
                if (findActiveRoomDuplicate(t, rc) != null) {
                    skipped++;
                    continue;
                }
                InwardDiscountMatrix entry = buildEntry();
                entry.setInwardChargeType(t);
                entry.setRoomCategory(rc);
                ejbFacade.create(entry);
                added++;
            }
        }

        if (added > 0) {
            JsfUtil.addSuccessMessage(added + " added" + (skipped > 0 ? ", " + skipped + " skipped (already exist)" : ""));
        } else {
            JsfUtil.addErrorMessage("Nothing added - all " + skipped + " selected combinations already have this discount");
        }
        roomChargeTypeNames = null;
        roomCategories = null;
        loadRoomCharges();
    }

    private InwardDiscountMatrix findActiveRoomDuplicate(InwardChargeType chargeType, Category roomCategory) {
        StringBuilder jpql = new StringBuilder("select a from InwardDiscountMatrix a"
                + " where a.retired = false and a.inwardChargeType = :ict");
        Map<String, Object> params = new HashMap<>();
        params.put("ict", chargeType);
        appendNullSafe(jpql, params, "a.roomCategory", "rc", roomCategory);
        appendNullSafe(jpql, params, "a.department", "dep", department);
        appendNullSafe(jpql, params, "a.category", "cat", null);
        appendNullSafe(jpql, params, "a.admissionType", "at", admissionType);
        appendNullSafe(jpql, params, "a.paymentMethod", "pm", paymentMethod);
        appendNullSafe(jpql, params, "a.paymentScheme", "ps", paymentScheme);
        appendNullSafe(jpql, params, "a.creditCompany", "cc", creditCompany);
        return (InwardDiscountMatrix) ejbFacade.findFirstByJpql(jpql.toString(), params);
    }

    private InwardDiscountMatrix buildEntry() {
        InwardDiscountMatrix entry = new InwardDiscountMatrix();
        entry.setDepartment(department);
        entry.setCategory(category);
        entry.setAdmissionType(admissionType);
        entry.setPaymentMethod(paymentMethod);
        entry.setPaymentScheme(paymentScheme);
        entry.setDiscountPercent(discountPercent);
        entry.setCreditCompany(creditCompany);
        if (department != null) {
            entry.setInstitution(department.getInstitution());
        }
        entry.setCreatedAt(new Date());
        entry.setCreater(sessionController.getLoggedUser());
        return entry;
    }

    private void clearInputFields() {
        department = null;
        category = null;
        admissionType = null;
        paymentMethod = null;
        paymentScheme = null;
        discountPercent = 0.0;
        inwardChargeType = null;
        creditCompany = null;
    }

    public void loadServiceInvestigation() {
        filterItems = null;
        Map<String, Object> hm = new HashMap<>();
        StringBuilder sql = new StringBuilder("select a from InwardDiscountMatrix a"
                + " left join a.paymentScheme ps"
                + " left join a.department dept"
                + " left join a.category cat"
                + " where a.retired = false"
                + " and a.inwardChargeType is null"
                + " and (type(a.category) = :svc"
                + "   or type(a.category) = :sub"
                + "   or type(a.category) = :inv"
                + "   or a.category is null)");
        hm.put("svc", ServiceCategory.class);
        hm.put("sub", ServiceSubCategory.class);
        hm.put("inv", InvestigationCategory.class);
        appendSelectionFilters(sql, hm);
        sql.append(" order by ps.name, dept.name, cat.name");
        items = ejbFacade.findByJpql(sql.toString(), hm);
    }

    public void loadPharmacy() {
        filterItems = null;
        Map<String, Object> hm = new HashMap<>();
        StringBuilder sql = new StringBuilder("select a from InwardDiscountMatrix a"
                + " left join a.paymentScheme ps"
                + " left join a.department dept"
                + " left join a.category cat"
                + " where a.retired = false"
                + " and a.inwardChargeType is null"
                + " and (type(a.category) = :pharm"
                + "   or a.category is null)");
        hm.put("pharm", PharmaceuticalItemCategory.class);
        appendSelectionFilters(sql, hm);
        sql.append(" order by ps.name, dept.name, cat.name");
        items = ejbFacade.findByJpql(sql.toString(), hm);
    }

    private void appendSelectionFilters(StringBuilder sql, Map<String, Object> hm) {
        if (paymentScheme != null) {
            sql.append(" and a.paymentScheme = :ps");
            hm.put("ps", paymentScheme);
        }
        if (department != null) {
            sql.append(" and (a.department = :dep or a.department is null)");
            hm.put("dep", department);
        }
        if (categories != null && !categories.isEmpty()) {
            sql.append(" and (a.category in :cats or a.category is null)");
            hm.put("cats", new ArrayList<>(categories));
        }
        if (admissionType != null) {
            sql.append(" and (a.admissionType = :at or a.admissionType is null)");
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql.append(" and (a.paymentMethod = :pm or a.paymentMethod is null)");
            hm.put("pm", paymentMethod);
        }
        if (creditCompany != null) {
            sql.append(" and a.creditCompany = :cc");
            hm.put("cc", creditCompany);
        }
    }

    public void loadRoomCharges() {
        filterItems = null;
        Map<String, Object> hm = new HashMap<>();
        StringBuilder sql = new StringBuilder("select a from InwardDiscountMatrix a"
                + " left join a.paymentScheme ps"
                + " left join a.roomCategory rcat"
                + " where a.retired = false"
                + " and a.inwardChargeType is not null");
        List<InwardChargeType> types = getSelectedRoomChargeTypes();
        if (!types.isEmpty()) {
            sql.append(" and a.inwardChargeType in :icts");
            hm.put("icts", types);
        }
        if (roomCategories != null && !roomCategories.isEmpty()) {
            sql.append(" and (a.roomCategory in :rcs or a.roomCategory is null)");
            hm.put("rcs", new ArrayList<>(roomCategories));
        }
        // The shared filters add the category condition only when categories
        // are selected, which this page never does.
        appendSelectionFilters(sql, hm);
        sql.append(" order by ps.name, a.inwardChargeType, rcat.name");
        items = ejbFacade.findByJpql(sql.toString(), hm);
    }

    public void checkDiscountSetup() {
        legacyCategoryCount = discountSetupService.countInvestigationsUsingLegacyCategory();
        discountNotAllowedCounts = getSetupScopes().isEmpty() ? null
                : discountSetupService.countDiscountNotAllowed(getSetupScopes());
    }

    public void copyLegacyInvestigationCategories() {
        int n = discountSetupService.copyLegacyInvestigationCategories(sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage(n + " investigation(s) now have their legacy category stored as Category");
        checkDiscountSetup();
        serviceInvestigationCategories = null;
    }

    // TODO(body: retention_calls_stubbed_member:allowDiscounts)
    public void allowDiscountsForSetupScopes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for allowDiscountsForSetupScopes — see lower::lir's module docs");
    }

    public ItemScope[] getAllSetupScopes() {
        return ItemScope.values();
    }

    public List<ItemScope> getSetupScopes() {
        List<ItemScope> r = new ArrayList<>();
        for (String n : getSetupScopeNames()) {
            r.add(ItemScope.valueOf(n));
        }
        return r;
    }

    public List<String> getSetupScopeNames() {
        if (setupScopeNames == null) {
            setupScopeNames = new ArrayList<>();
            setupScopeNames.add(ItemScope.INVESTIGATION.name());
            setupScopeNames.add(ItemScope.SERVICE.name());
            setupScopeNames.add(ItemScope.INWARD_SERVICE.name());
        }
        return setupScopeNames;
    }

    public void setSetupScopeNames(List<String> setupScopeNames) {
        this.setupScopeNames = setupScopeNames;
    }

    public Long getLegacyCategoryCount() {
        return legacyCategoryCount;
    }

    public Map<String, Long> getDiscountNotAllowedCounts() {
        return discountNotAllowedCounts;
    }

    public void onEdit(PriceMatrix entry) {
        if (entry == null) {
            return;
        }
        double pct = entry.getDiscountPercent();
        if (Double.isNaN(pct) || Double.isInfinite(pct) || pct < 0.0 || pct > 100.0) {
            PriceMatrix stored = entry.getId() == null ? null : ejbFacade.find(entry.getId());
            if (stored != null) {
                entry.setDiscountPercent(stored.getDiscountPercent());
            }
            JsfUtil.addErrorMessage("Discount % must be between 0 and 100");
            return;
        }
        ejbFacade.edit(entry);
        JsfUtil.addSuccessMessage("Updated Successfully");
    }

    public void delete() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }
        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetirer(sessionController.getLoggedUser());
        ejbFacade.edit(current);
        JsfUtil.addSuccessMessage("Deleted Successfully");
        if (items != null) {
            items = new ArrayList<>(items);
            items.remove(current);
        }
        if (filterItems != null) {
            filterItems = new ArrayList<>(filterItems);
            filterItems.remove(current);
        }
        current = null;
    }

    public PriceMatrix getCurrent() {
        return current;
    }

    public void setCurrent(PriceMatrix current) {
        this.current = current;
    }

    public List<PriceMatrix> getItems() {
        return items;
    }

    public void setItems(List<PriceMatrix> items) {
        this.items = items;
    }

    public List<PriceMatrix> getFilterItems() {
        return filterItems;
    }

    public void setFilterItems(List<PriceMatrix> filterItems) {
        this.filterItems = filterItems;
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

    // getPharmaceuticalCategoryConverter() not reproduced: its real signature needs javax.faces.convert.Converter — no equivalent in the target stack.

    // getCategoryConverter() not reproduced: its real signature needs javax.faces.convert.Converter — no equivalent in the target stack.

    public List<Category> getServiceInvestigationCategories() {
        if (serviceInvestigationCategories == null) {
            serviceInvestigationCategories = new ArrayList<>();
            serviceInvestigationCategories.addAll(activeCategoriesOfType(ServiceCategory.class));
            serviceInvestigationCategories.addAll(activeCategoriesOfType(ServiceSubCategory.class));
            serviceInvestigationCategories.addAll(activeCategoriesOfType(InvestigationCategory.class));
        }
        return serviceInvestigationCategories;
    }

    private List<Category> activeCategoriesOfType(Class<? extends Category> type) {
        Map<String, Object> m = new HashMap<>();
        m.put("t", type);
        return categoryFacade.findByJpql("select c from Category c where c.retired = false and type(c) = :t order by c.name", m);
    }

    public String categoryTypeLabel(Category c) {
        if (c instanceof InvestigationCategory) {
            return "Investigation";
        }
        if (c instanceof ServiceSubCategory) {
            return "Service Sub-category";
        }
        if (c instanceof ServiceCategory) {
            return "Service";
        }
        if (c instanceof PharmaceuticalItemCategory) {
            return "Pharmaceutical";
        }
        return "";
    }

    public List<InwardChargeType> getSelectedRoomChargeTypes() {
        List<InwardChargeType> r = new ArrayList<>();
        if (roomChargeTypeNames != null) {
            for (String n : roomChargeTypeNames) {
                r.add(InwardChargeType.valueOf(n));
            }
        }
        return r;
    }

    public List<String> getRoomChargeTypeNames() {
        return roomChargeTypeNames;
    }

    public void setRoomChargeTypeNames(List<String> roomChargeTypeNames) {
        this.roomChargeTypeNames = roomChargeTypeNames;
    }

    public List<Category> getRoomCategories() {
        return roomCategories;
    }

    public void setRoomCategories(List<Category> roomCategories) {
        this.roomCategories = roomCategories;
    }

    public List<Category> getAllRoomCategories() {
        if (allRoomCategories == null) {
            allRoomCategories = activeCategoriesOfType(RoomCategory.class);
        }
        return allRoomCategories;
    }

    public List<Category> getCategories() {
        return categories;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public double getDiscountPercent() {
        return discountPercent;
    }

    public void setDiscountPercent(double discountPercent) {
        this.discountPercent = discountPercent;
    }

    public InwardChargeType getInwardChargeType() {
        return inwardChargeType;
    }

    public void setInwardChargeType(InwardChargeType inwardChargeType) {
        this.inwardChargeType = inwardChargeType;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }
}
