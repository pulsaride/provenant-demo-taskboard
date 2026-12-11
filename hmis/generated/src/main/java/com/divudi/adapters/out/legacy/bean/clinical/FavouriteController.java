package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.MeasurementUnitController;
import com.divudi.adapters.out.legacy.bean.pharmacy.VmpController;
import com.divudi.domain.core.data.clinical.PrescriptionTemplateType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.clinical.PrescriptionTemplate;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.adapters.out.legacy.core.facade.PrescriptionTemplateFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class FavouriteController implements Serializable {

    public FavouriteController() {
    }

    @Autowired
    @Lazy
    PrescriptionTemplateFacade favouriteItemFacade;

    @Inject
    SessionController sessionController;

    @Inject
    MeasurementUnitController measurementUnitController;

    @Inject
    VmpController vmpController;

    @Inject
    ItemController itemController;

    Item item;

    PrescriptionTemplate current;

    List<PrescriptionTemplate> items;

    private List<MeasurementUnit> availableDoseUnits;

    private List<Item> availableItems;

    private boolean itemadd = false;

    private boolean includeVtm = true;

    private boolean includeAtm = true;

    private boolean includeVmp = true;

    private boolean includeAmp = true;

    private Integer fromYears = 0;

    private Integer fromMonths = 0;

    private Integer fromDaysComponent = 0;

    private Integer toYears = 0;

    private Integer toMonths = 0;

    private Integer toDaysComponent = 0;

    public void fillFavouriteMedicines() {
        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteMedicine);
    }

    public String navigateToFavoriteMedicineByAge() {
        return "/clinical/clinical_favourite_item_by_age?faces-redirect=true";
    }

    public String navigateToFavoriteMedicineByWeight() {
        return "/clinical/clinical_favourite_item_by_weight?faces-redirect=true";
    }

    public String navigateToEmrIndex() {
        return "/emr/admin/index?faces-redirect=true";
    }

    public void fillFavouriteDisgnosis() {
        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteDiagnosis);
    }

    public String toAddFavDig() {
        item = null;
        items = null;
        current = null;
        return "/clinical/clinical_favourite_diagnosis?faces-redirect=true";
    }

    public String toAddFavItem() {
        item = null;
        items = null;
        current = null;
        return "/clinical/clinical_favourite_item";
    }

    public void fillFavouriteItems(Item forItem, PrescriptionTemplateType type) {
        items = listFavouriteItems(forItem, type);
    }

    public List<PrescriptionTemplate> listFavouriteItems(Item forItem, PrescriptionTemplateType type) {
        return listFavouriteItems(forItem, type, null);
    }

    public List<PrescriptionTemplate> listFavouriteItems(Item forItem, PrescriptionTemplateType type, Double weight) {
        return listFavouriteItems(forItem, type, weight, null);
    }

    public List<PrescriptionTemplate> listFavouriteItems(PrescriptionTemplateType type, Double weight, Long ageInDays) {
        return listFavouriteItems(null, type, weight, ageInDays);
    }

    public List<PrescriptionTemplate> listFavouriteItems(Item forItem, PrescriptionTemplateType type, Double weight, Long ageInDays) {
        String j;
        Map m = new HashMap();
        j = (("select i " + " from PrescriptionTemplate i ") + " where i.retired=false ") + " and i.forWebUser=:wu ";
        if (type != null) {
            m.put("t", type);
            j += " and i.type=:t ";
        }
        if (forItem != null) {
            m.put("fi", forItem);
            j += " and i.forItem=:fi ";
        }
        if (weight != null) {
            j += " and ( i.fromKg < :wt and i.toKg > :wt ) ";
            m.put("wt", weight);
        }
        if (ageInDays != null) {
            j += " and ( i.fromDays < :ad and i.toDays > :ad ) ";
            m.put("ad", (double) (ageInDays));
        }
        j += " order by i.orderNo";
        m.put("wu", sessionController.getLoggedUser());
        List<PrescriptionTemplate> its = favouriteItemFacade.findByJpql(j, m);
        if (its == null) {
            its = new ArrayList<>();
        }
        return its;
    }

    public void prepareAddingFavouriteItem() {
        if (item == null) {
            JsfUtil.addErrorMessage("No Item Selected");
            return;
        }
        itemadd = true;
        current = new PrescriptionTemplate();
        current.setForItem(item);
        current.setItem(item);
        current.setType(PrescriptionTemplateType.FavouriteMedicine);

        availableDoseUnits = new ArrayList<>();
        availableItems = new ArrayList<>();
        switch (item.getMedicineType()) {
            case Vmp:
                availableDoseUnits.add(item.getMeasurementUnit());
                availableDoseUnits.add(item.getIssueUnit());
                availableDoseUnits.add(item.getPackUnit());
                availableItems.add(item);
                availableItems.addAll(vmpController.ampsOfVmp(item));
                break;
            case Amp:
                availableDoseUnits.add(item.getVmp().getBaseUnit());
                availableDoseUnits.add(item.getVmp().getIssueUnit());
                availableItems.add(item);
                break;
            case Vtm:
                availableDoseUnits = measurementUnitController.getDoseUnits();
                availableItems.addAll(vmpController.ampsAndVmpsContainingVtm(item));
                availableItems.add(item);
                break;
            case Atm:
                availableDoseUnits = measurementUnitController.getDoseUnits();
                availableItems.addAll(vmpController.ampsAndVmpsContainingVtm(item));
                availableItems.add(item);
                break;
            case Ampp:
                break;
            case Vmpp:
                break;
            case Medicine:
                JsfUtil.addErrorMessage("Selected needs a subtype");
                break;
            case AnalyzerTest:
            case Appointment:
            case Investigation:
            case Other:
            case SampleComponent:
            case Service:
                JsfUtil.addErrorMessage("Selected is NOT a medicine");
                break;
            default:
        }

        // Initialize age components
        fromYears = 0;
        fromMonths = 0;
        fromDaysComponent = 0;
        toYears = 0;
        toMonths = 0;
        toDaysComponent = 0;

        // Pre-populate fields from AMP/VMP properties
        onItemSelected();
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:ajax.addCallbackParam)
    public void prepareAddingFavouriteDiagnosis() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareAddingFavouriteDiagnosis — see lower::lir's module docs");
    }

    public String toViewFavouriteMedicines() {
        listMyFavouriteMedicines();
        return "/clinical/clinical_favourite_item";
    }

    public void listMyFavouriteMedicines() {
    }

    public void saveFavMedicine() {
        System.out.println("API DEBUG SAVE: Starting saveFavMedicine()");
        System.out.println("API DEBUG SAVE: item = " + (item != null ? item.getName() + " (ID: " + item.getId() + ")" : "NULL"));
        System.out.println("API DEBUG SAVE: current = " + (current != null ? "exists" : "NULL"));
        System.out.println("API DEBUG SAVE: user = " + (sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getWebUserPerson().getNameWithTitle() : "NULL"));

        current.setType(PrescriptionTemplateType.FavouriteMedicine);
        current.setForItem(item);
        current.setForWebUser(sessionController.getLoggedUser());
        current.setOrderNo(getItems().size() + 1.0);

        System.out.println("API DEBUG SAVE: About to save - forItem=" + current.getForItem().getName() + " (ID: " + current.getForItem().getId() + ")");
        System.out.println("API DEBUG SAVE: fromDays=" + current.getFromDays() + ", toDays=" + current.getToDays());
        System.out.println("API DEBUG SAVE: dose=" + current.getDose());

        favouriteItemFacade.create(current);

        System.out.println("API DEBUG SAVE: Save completed, ID=" + current.getId());

        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteMedicine);

        System.out.println("API DEBUG SAVE: After fillFavouriteItems, items.size()=" + (items != null ? items.size() : "null"));

        current = null;
        JsfUtil.addSuccessMessage("Saved");
    }

    public void prepareEditFavouriteMedicine(PrescriptionTemplate editingTemplate) {
        if (editingTemplate == null) {
            JsfUtil.addErrorMessage("No favourite medicine selected for editing");
            return;
        }
        current = editingTemplate;
        item = editingTemplate.getForItem();

        // Populate available units based on medicine type
        prepareAvailableUnitsForEdit();

        // Populate age components from existing data
        populateAgeComponents();
    }

    public void updateFavMedicine() {
        if (current == null) {
            JsfUtil.addErrorMessage("No favourite medicine to update");
            return;
        }
        current.setType(PrescriptionTemplateType.FavouriteMedicine);
        favouriteItemFacade.edit(current);
        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteMedicine);
        current = null;
        JsfUtil.addSuccessMessage("Updated successfully");
    }

    public void removeFavouriteMedicine(PrescriptionTemplate removingTemplate) {
        if (removingTemplate == null) {
            JsfUtil.addErrorMessage("No favourite medicine selected for removal");
            return;
        }
        removingTemplate.setRetired(true);
        favouriteItemFacade.edit(removingTemplate);
        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteMedicine);
        JsfUtil.addSuccessMessage("Favourite medicine removed successfully");
    }

    private void prepareAvailableUnitsForEdit() {
        if (item == null) {
            return;
        }

        availableDoseUnits = new ArrayList<>();
        availableItems = new ArrayList<>();

        switch (item.getMedicineType()) {
            case Vmp:
                availableDoseUnits.add(item.getMeasurementUnit());
                availableDoseUnits.add(item.getIssueUnit());
                availableDoseUnits.add(item.getPackUnit());
                availableItems.add(item);
                availableItems.addAll(vmpController.ampsOfVmp(item));
                break;
            case Amp:
                availableDoseUnits.add(item.getVmp().getBaseUnit());
                availableDoseUnits.add(item.getVmp().getIssueUnit());
                availableItems.add(item);
                break;
            case Vtm:
            case Atm:
                availableDoseUnits = measurementUnitController.getDoseUnits();
                availableItems.addAll(vmpController.ampsAndVmpsContainingVtm(item));
                availableItems.add(item);
                break;
            default:
                availableDoseUnits = measurementUnitController.getDoseUnits();
                break;
        }
    }

    public void updateSelected() {
        updateSelected(current);
    }

    public void updateSelected(PrescriptionTemplate updatingItem) {
        if (updatingItem != null) {
            favouriteItemFacade.edit(updatingItem);
            JsfUtil.addSuccessMessage("Updated");
        }
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public List<PrescriptionTemplate> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public void setItems(List<PrescriptionTemplate> items) {
        this.items = items;
    }

    public PrescriptionTemplate getCurrent() {
        if (current == null) {
            current = new PrescriptionTemplate();
            current.setItem(item);
        }
        return current;
    }

    public void setCurrent(PrescriptionTemplate current) {
        this.current = current;
    }

    public List<MeasurementUnit> getAvailableDoseUnits() {
        return availableDoseUnits;
    }

    public void setAvailableDoseUnits(List<MeasurementUnit> availableDoseUnits) {
        this.availableDoseUnits = availableDoseUnits;
    }

    public List<Item> getAvailableItems() {
        return availableItems;
    }

    public void setAvailableItems(List<Item> availableItems) {
        this.availableItems = availableItems;
    }

    public boolean isItemadd() {
        return itemadd;
    }

    public void setItemadd(boolean itemadd) {
        this.itemadd = itemadd;
    }

    public boolean isSelectedItemAmpOrVmp() {
        if (item == null) {
            return false;
        }
        return isAmp(item) || isVmp(item);
    }

    public boolean isAmp(Item checkItem) {
        if (checkItem == null) {
            return false;
        }
        return (checkItem.getMedicineType() != null) && checkItem.getMedicineType().toString().equals("Amp");
    }

    public boolean isVmp(Item checkItem) {
        if (checkItem == null) {
            return false;
        }
        return (checkItem.getMedicineType() != null) && checkItem.getMedicineType().toString().equals("Vmp");
    }

    public Category getItemMedicineCategory() {
        if (item == null) {
            return null;
        }
        if (isVmp(item)) {
            return item.getCategory();
        } else {
            if (isAmp(item)) {
                if (item.getVmp() != null) {
                    return item.getVmp().getCategory();
                }
            }
        }
        return null;
    }

    public MeasurementUnit getItemDoseUnit() {
        if (item == null) {
            return null;
        }
        if (isVmp(item)) {
            return item.getStrengthUnit();
        } else {
            if (isAmp(item)) {
                if (item.getVmp() != null) {
                    return item.getVmp().getStrengthUnit();
                }
            }
        }
        return null;
    }

    public MeasurementUnit getItemIssueUnit() {
        if (item == null) {
            return null;
        }
        if (isVmp(item)) {
            return item.getIssueUnit();
        } else {
            if (isAmp(item)) {
                if (item.getVmp() != null) {
                    return item.getVmp().getIssueUnit();
                }
            }
        }
        return null;
    }

    public void onItemSelected() {
        if ((current != null) && isSelectedItemAmpOrVmp()) {
            Category medicineCategory = getItemMedicineCategory();
            if (medicineCategory != null) {
                current.setCategory(medicineCategory);
            }
            MeasurementUnit doseUnit = getItemDoseUnit();
            if (doseUnit != null) {
                current.setDoseUnit(doseUnit);
            }
            MeasurementUnit issueUnit = getItemIssueUnit();
            if (issueUnit != null) {
                current.setIssueUnit(issueUnit);
            }
        }
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:ajax.addCallbackParam)
    public void saveFavDiagnosis() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveFavDiagnosis — see lower::lir's module docs");
    }

    public void prepareEditFavouriteDiagnosis(PrescriptionTemplate editingTemplate) {
        if (editingTemplate == null) {
            JsfUtil.addErrorMessage("No favourite diagnosis selected for editing");
            return;
        }
        current = editingTemplate;
        item = editingTemplate.getForItem();
    }

    public void updateFavDiagnosis() {
        if (current == null) {
            JsfUtil.addErrorMessage("No diagnosis template prepared for update");
            return;
        }
        if (current.getItem() == null) {
            JsfUtil.addErrorMessage("No Medicine Selected");
            return;
        }
        current.setType(PrescriptionTemplateType.FavouriteDiagnosis);
        current.setForWebUser(sessionController.getLoggedUser());

        // Check if ID is null to determine create vs update
        if (current.getId() == null) {
            current.setOrderNo(getItems().size() + 1.0);
            favouriteItemFacade.create(current);
            JsfUtil.addSuccessMessage("Favourite diagnosis created successfully");
        } else {
            favouriteItemFacade.edit(current);
            JsfUtil.addSuccessMessage("Favourite diagnosis updated successfully");
        }

        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteDiagnosis);
        current = null;
    }

    public void removeFavouriteDiagnosis(PrescriptionTemplate removingTemplate) {
        if (removingTemplate == null) {
            JsfUtil.addErrorMessage("No favourite diagnosis selected for removal");
            return;
        }
        removingTemplate.setRetired(true);
        favouriteItemFacade.edit(removingTemplate);
        fillFavouriteItems(item, PrescriptionTemplateType.FavouriteDiagnosis);
        JsfUtil.addSuccessMessage("Favourite diagnosis removed successfully");
    }

    public boolean isIncludeVtm() {
        return includeVtm;
    }

    public void setIncludeVtm(boolean includeVtm) {
        this.includeVtm = includeVtm;
    }

    public boolean isIncludeAtm() {
        return includeAtm;
    }

    public void setIncludeAtm(boolean includeAtm) {
        this.includeAtm = includeAtm;
    }

    public boolean isIncludeVmp() {
        return includeVmp;
    }

    public void setIncludeVmp(boolean includeVmp) {
        this.includeVmp = includeVmp;
    }

    public boolean isIncludeAmp() {
        return includeAmp;
    }

    public void setIncludeAmp(boolean includeAmp) {
        this.includeAmp = includeAmp;
    }

    public List<Item> completeMedicineWithTypeFilter(String query) {
        // Check if at least one type is selected
        if (!includeVtm && !includeAtm && !includeVmp && !includeAmp) {
            // If no types are selected, show a message and return empty list
            JsfUtil.addErrorMessage("Please select at least one medicine type to search");
            return new ArrayList<>();
        }
        return itemController.completeMedicineByTypeWithFilter(query, includeVtm, includeAtm, includeVmp, includeAmp);
    }

    public void selectAllMedicineTypes() {
        includeVtm = true;
        includeAtm = true;
        includeVmp = true;
        includeAmp = true;
    }

    public void deselectAllMedicineTypes() {
        includeVtm = false;
        includeAtm = false;
        includeVmp = false;
        includeAmp = false;
    }

    public int getSelectedMedicineTypesCount() {
        int count = 0;
        if (includeVtm) count++;
        if (includeAtm) count++;
        if (includeVmp) count++;
        if (includeAmp) count++;
        return count;
    }

    public String getSelectedMedicineTypesText() {
        List<String> selected = new ArrayList<>();
        if (includeVtm) {
            selected.add("VTM");
        }
        if (includeAtm) {
            selected.add("ATM");
        }
        if (includeVmp) {
            selected.add("VMP");
        }
        if (includeAmp) {
            selected.add("AMP");
        }
        if (selected.isEmpty()) {
            return "No types selected";
        } else {
            if (selected.size() == 4) {
                return "All types selected";
            } else {
                return String.join(", ", selected) + " selected";
            }
        }
    }

    public Integer getFromYears() {
        return fromYears;
    }

    public void setFromYears(Integer fromYears) {
        this.fromYears = fromYears;
    }

    public Integer getFromMonths() {
        return fromMonths;
    }

    public void setFromMonths(Integer fromMonths) {
        this.fromMonths = fromMonths;
    }

    public Integer getFromDaysComponent() {
        return fromDaysComponent;
    }

    public void setFromDaysComponent(Integer fromDaysComponent) {
        this.fromDaysComponent = fromDaysComponent;
    }

    public Integer getToYears() {
        return toYears;
    }

    public void setToYears(Integer toYears) {
        this.toYears = toYears;
    }

    public Integer getToMonths() {
        return toMonths;
    }

    public void setToMonths(Integer toMonths) {
        this.toMonths = toMonths;
    }

    public Integer getToDaysComponent() {
        return toDaysComponent;
    }

    public void setToDaysComponent(Integer toDaysComponent) {
        this.toDaysComponent = toDaysComponent;
    }

    public void calculateFromDays() {
        if (current == null) {
            return;
        }
        int totalDays = 0;
        if (fromYears != null) {
            totalDays += fromYears * 365;
        }
        if (fromMonths != null) {
            totalDays += fromMonths * 30;
        }
        if (fromDaysComponent != null) {
            totalDays += fromDaysComponent;
        }
        current.setFromDays((double) (totalDays));
    }

    public void calculateToDays() {
        if (current == null) {
            return;
        }
        int totalDays = 0;
        if (toYears != null) {
            totalDays += toYears * 365;
        }
        if (toMonths != null) {
            totalDays += toMonths * 30;
        }
        if (toDaysComponent != null) {
            totalDays += toDaysComponent;
        }
        current.setToDays((double) (totalDays));
    }

    public void populateAgeComponents() {
        if (current == null) {
            return;
        }

        // Populate from age components
        if (current.getFromDays() != null) {
            int totalFromDays = current.getFromDays().intValue();
            fromYears = totalFromDays / 365;
            int remainingDays = totalFromDays % 365;
            fromMonths = remainingDays / 30;
            fromDaysComponent = remainingDays % 30;
        } else {
            fromYears = 0;
            fromMonths = 0;
            fromDaysComponent = 0;
        }

        // Populate to age components
        if (current.getToDays() != null) {
            int totalToDays = current.getToDays().intValue();
            toYears = totalToDays / 365;
            int remainingDays = totalToDays % 365;
            toMonths = remainingDays / 30;
            toDaysComponent = remainingDays % 30;
        } else {
            toYears = 0;
            toMonths = 0;
            toDaysComponent = 0;
        }
    }
}
