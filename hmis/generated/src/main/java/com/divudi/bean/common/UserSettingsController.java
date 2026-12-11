package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.domain.core.data.dto.ColumnVisibilitySettings;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserSettingsController implements Serializable {

    public UserSettingsController() {
        this.settingsCache = new HashMap<>();
    }

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(UserSettingsController.class.getName());

    @Autowired
    @Lazy
    private ConfigOptionFacade configOptionFacade;

    @Inject
    private SessionController sessionController;

    private Map<String, ConfigOption> settingsCache;

    private static final java.util.List<String> INWARD_INVOICE_JOURNAL_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "patientName", "admitted", "discharged", "finalBillNo", "admissionType",
            "totalFinalPayment", "totalDeposit", "creditSettlement", "creditCompanyDue", "creditCompanyName");

    private static final java.util.List<String> INWARD_BHT_PAYMENT_DETAIL_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "patientName", "admissionType", "admitted", "discharged",
            "depositCash", "depositCard", "depositOther", "totalDeposits",
            "paymentCash", "paymentCard", "paymentCredit", "paymentOther", "totalPayments",
            "postPaymentCash", "postPaymentCard", "postPaymentCredit", "postPaymentOther", "totalPostPayments",
            "grandTotal", "totalCreditBilled", "creditSettled", "creditBalance", "creditCompany",
            "finalBillNo", "totalBillValue", "totalBalance");

    private static final java.util.List<String> INWARD_BHT_DEPOSIT_DETAIL_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "patientName", "admissionType", "admitted", "discharged",
            "billNo", "billType", "dateTime", "paymentMethod", "amount", "referenceNo");

    private static final java.util.List<String> INWARD_BHT_DEPOSIT_DETAIL_WITH_CC_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "patientName", "admissionType", "admitted", "discharged",
            "billNo", "billType", "dateTime", "paymentMethod", "amount", "referenceNo", "creditCompanies");

    private static final java.util.List<String> INWARD_BHT_PAYMENT_SUMMARY_COLUMN_KEYS = java.util.Arrays.asList(
            "admissionType", "admitted", "discharged", "type", "billNo",
            "dateTime", "paymentMethod", "amount", "referenceNo", "creditCompany");

    private static final java.util.List<String> INWARD_PROFESSIONAL_PAYMENT_SUMMARY_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "admitted", "discharged", "finalBillNo",
            "consultant", "speciality", "sumAddedFee", "sumPaidFee", "balanceToPay");

    private static final java.util.List<String> INWARD_PROFESSIONAL_PAYMENT_DETAILED_COLUMN_KEYS = java.util.Arrays.asList(
            "bhtNo", "admitted", "discharged", "finalBillNo", "consultant",
            "speciality", "addedFeeDate", "addedFeeValue", "paidDate",
            "paidBillNumber", "comments", "paidFeeValue");

    public void loadUserSettings() {
        if (sessionController.getLoggedUser() == null) {
            return;
        }

        settingsCache.clear();

        // Load only current user's settings (not all users - performance critical!)
        String jpql = "SELECT c FROM ConfigOption c WHERE c.retired = false "
                + "AND c.scope = :scope "
                + "AND c.webUser = :user";

        Map<String, Object> params = new HashMap<>();
        params.put("scope", OptionScope.USER);
        params.put("user", sessionController.getLoggedUser());

        try {
            configOptionFacade.findByJpql(jpql, params).forEach(option -> {
                settingsCache.put(option.getOptionKey(), option);
            });
        } catch (Exception e) {
            // Graceful degradation - if settings can't be loaded, continue with defaults
            JsfUtil.addErrorMessage("Failed to load your settings. Using defaults.");
        }
    }

    public void clearCache() {
        settingsCache.clear();
    }

    public String getUserSetting(String key, String defaultValue) {
        if (settingsCache.containsKey(key)) {
            return settingsCache.get(key).getOptionValue();
        }
        ConfigOption option = getOptionWithHierarchicalFallback(key);
        if (option != null) {
            settingsCache.put(key, option);
            return option.getOptionValue();
        }
        return defaultValue;
    }

    public boolean getUserBooleanSetting(String key, boolean defaultValue) {
        String value = getUserSetting(key, String.valueOf(defaultValue));
        return Boolean.parseBoolean(value);
    }

    public Integer getUserIntegerSetting(String key, Integer defaultValue) {
        String value = getUserSetting(key, String.valueOf(defaultValue));
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    public <T> T getUserJsonSetting(String key, Class<T> clazz, T defaultValue) {
        String jsonString = getUserSetting(key, null);
        if (jsonString == null || jsonString.trim().isEmpty()) {
            return defaultValue;
        }

        try {
            return deserializeFromJson(jsonString, clazz);
        } catch (Exception e) {
            return defaultValue;
        }
    }

    public void saveUserSetting(String key, String value) {
        saveUserSetting(key, value, OptionValueType.SHORT_TEXT);
    }

    public void saveUserSetting(String key, String value, OptionValueType valueType) {
        if (sessionController.getLoggedUser() == null) {
            return;
        }

        try {
            ConfigOption option = configOptionFacade.createOptionIfNotExists(
                    key,
                    OptionScope.USER,
                    null, // institution
                    null, // department
                    sessionController.getLoggedUser(),
                    valueType,
                    value
            );

            // Update value if it already exists
            if (!value.equals(option.getOptionValue())) {
                option.setOptionValue(value);
                configOptionFacade.edit(option);
            }

            // Update cache
            settingsCache.put(key, option);

        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Failed to save user setting: " + key, e);
        }
    }

    public void saveUserBooleanSetting(String key, boolean value) {
        saveUserSetting(key, String.valueOf(value), OptionValueType.BOOLEAN);
    }

    public void saveUserIntegerSetting(String key, Integer value) {
        saveUserSetting(key, String.valueOf(value), OptionValueType.INTEGER);
    }

    public void saveUserJsonSetting(String key, Object value) {
        try {
            String jsonString = serializeToJson(value);
            saveUserSetting(key, jsonString, OptionValueType.LONG_TEXT);
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Failed to save user JSON setting: " + key, e);
        }
    }

    public ColumnVisibilitySettings getColumnVisibility(String pageId) {
        String key = "ui." + pageId + ".columns.visibility";
        return getUserJsonSetting(key, ColumnVisibilitySettings.class, new ColumnVisibilitySettings());
    }

    public void saveColumnVisibility(String pageId, ColumnVisibilitySettings settings) {
        String key = "ui." + pageId + ".columns.visibility";
        saveUserJsonSetting(key, settings);
    }

    public Integer getPageSize(String pageId, Integer defaultSize) {
        ColumnVisibilitySettings settings = getColumnVisibility(pageId);
        return settings.getPageSize() != null ? settings.getPageSize() : defaultSize;
    }

    public void savePageSize(String pageId, Integer pageSize) {
        ColumnVisibilitySettings settings = getColumnVisibility(pageId);
        settings.setPageSize(pageSize);
        saveColumnVisibility(pageId, settings);
    }

    public void toggleColumnVisibility(String pageId, String columnId) {
        ColumnVisibilitySettings settings = getColumnVisibility(pageId);
        boolean currentState = settings.isColumnVisible(columnId);
        settings.setColumnVisible(columnId, !currentState);
        saveColumnVisibility(pageId, settings);
    }

    public boolean isColumnVisible(String pageId, String columnId) {
        ColumnVisibilitySettings settings = getColumnVisibility(pageId);
        return settings.isColumnVisible(columnId);
    }

    public void resetPageSettings(String pageId) {
        String key = "ui." + pageId + ".columns.visibility";
        if (sessionController.getLoggedUser() == null) {
            return;
        }

        try {
            String jpql = "SELECT c FROM ConfigOption c WHERE c.retired = false "
                    + "AND c.optionKey = :key "
                    + "AND c.scope = :scope "
                    + "AND c.webUser = :user";

            Map<String, Object> params = new HashMap<>();
            params.put("key", key);
            params.put("scope", OptionScope.USER);
            params.put("user", sessionController.getLoggedUser());

            ConfigOption option = configOptionFacade.findFirstByJpql(jpql, params);
            if (option != null) {
                option.setRetired(true);
                option.setRetiredAt(new Date());
                option.setRetirer(sessionController.getLoggedUser());
                configOptionFacade.edit(option);

                // Remove from cache
                settingsCache.remove(key);

                JsfUtil.addSuccessMessage("Settings reset to defaults");
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error resetting settings");
        }
    }

    private ConfigOption getOptionWithHierarchicalFallback(String key) {
        WebUser user = sessionController.getLoggedUser();
        Department department = sessionController.getDepartment();
        if (user != null) {
            ConfigOption userOption = getOption(key, OptionScope.USER, null, null, user);
            if (userOption != null) {
                return userOption;
            }
        }
        if (department != null) {
            ConfigOption deptOption = getOption(key, OptionScope.DEPARTMENT, null, department, null);
            if (deptOption != null) {
                return deptOption;
            }
        }
        ConfigOption appOption = getOption(key, OptionScope.APPLICATION, null, null, null);
        if (appOption != null) {
            return appOption;
        }
        return null;
    }

    private ConfigOption getOption(String key, OptionScope scope, com.divudi.core.entity.Institution institution, Department department, WebUser webUser) {
        StringBuilder jpql = new StringBuilder("SELECT c FROM ConfigOption c WHERE c.retired = false "
                + "AND c.optionKey = :key AND c.scope = :scope");

        Map<String, Object> params = new HashMap<>();
        params.put("key", key);
        params.put("scope", scope);

        switch (scope) {
            case USER:
                if (webUser != null) {
                    jpql.append(" AND c.webUser = :user");
                    params.put("user", webUser);
                } else {
                    return null;
                }
                break;
            case DEPARTMENT:
                if (department != null) {
                    jpql.append(" AND c.department = :dept");
                    params.put("dept", department);
                } else {
                    return null;
                }
                break;
            case INSTITUTION:
                if (institution != null) {
                    jpql.append(" AND c.institution = :inst");
                    params.put("inst", institution);
                } else {
                    return null;
                }
                break;
            case APPLICATION:
                jpql.append(" AND c.institution IS NULL AND c.department IS NULL AND c.webUser IS NULL");
                break;
        }

        return configOptionFacade.findFirstByJpql(jpql.toString(), params);
    }

    private String serializeToJson(Object obj) {
        if (obj == null) {
            return "{}";
        }

        if (obj instanceof ColumnVisibilitySettings) {
            ColumnVisibilitySettings settings = (ColumnVisibilitySettings) obj;
            JSONObject json = new JSONObject();

            // Serialize column visibility
            JSONObject columnVisible = new JSONObject();
            if (settings.getColumnVisible() != null) {
                settings.getColumnVisible().forEach(columnVisible::put);
            }
            json.put("columnVisible", columnVisible);

            // Serialize column order
            JSONObject columnOrder = new JSONObject();
            if (settings.getColumnOrder() != null) {
                settings.getColumnOrder().forEach(columnOrder::put);
            }
            json.put("columnOrder", columnOrder);

            // Serialize other properties
            if (settings.getPageSize() != null) {
                json.put("pageSize", settings.getPageSize());
            }
            if (settings.getSortField() != null) {
                json.put("sortField", settings.getSortField());
            }
            if (settings.getSortOrder() != null) {
                json.put("sortOrder", settings.getSortOrder());
            }

            return json.toString();
        }

        // For other objects, use toString or implement custom serialization
        return obj.toString();
    }

    private <T> T deserializeFromJson(String jsonString, Class<T> clazz) {
        if (jsonString == null || jsonString.trim().isEmpty()) {
            return null;
        }

        if (clazz == ColumnVisibilitySettings.class) {
            JSONObject json = new JSONObject(jsonString);
            ColumnVisibilitySettings settings = new ColumnVisibilitySettings();

            // Deserialize column visibility
            if (json.has("columnVisible")) {
                JSONObject columnVisible = json.getJSONObject("columnVisible");
                Map<String, Boolean> visibilityMap = new HashMap<>();
                columnVisible.keySet().forEach(key -> {
                    visibilityMap.put(key, columnVisible.getBoolean(key));
                });
                settings.setColumnVisible(visibilityMap);
            }

            // Deserialize column order
            if (json.has("columnOrder")) {
                JSONObject columnOrder = json.getJSONObject("columnOrder");
                Map<String, Integer> orderMap = new HashMap<>();
                columnOrder.keySet().forEach(key -> {
                    orderMap.put(key, columnOrder.getInt(key));
                });
                settings.setColumnOrder(orderMap);
            }

            // Deserialize other properties
            if (json.has("pageSize")) {
                settings.setPageSize(json.getInt("pageSize"));
            }
            if (json.has("sortField")) {
                settings.setSortField(json.getString("sortField"));
            }
            if (json.has("sortOrder")) {
                settings.setSortOrder(json.getString("sortOrder"));
            }

            return clazz.cast(settings);
        }

        return null;
    }

    public boolean isPharmacyGrnReturnRequestSupplierVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "supplier");
    }

    public void setPharmacyGrnReturnRequestSupplierVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestSupplierVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestPoNoVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "poNo");
    }

    public void setPharmacyGrnReturnRequestPoNoVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestPoNoVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("poNo", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestGrnNoVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "grnNo");
    }

    public void setPharmacyGrnReturnRequestGrnNoVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestGrnNoVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("grnNo", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestInvoiceNoVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "invoiceNo");
    }

    public void setPharmacyGrnReturnRequestInvoiceNoVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestInvoiceNoVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("invoiceNo", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestPoDetailsVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "poDetails");
    }

    public void setPharmacyGrnReturnRequestPoDetailsVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestPoDetailsVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("poDetails", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestGrnDetailsVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "grnDetails");
    }

    public void setPharmacyGrnReturnRequestGrnDetailsVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestGrnDetailsVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("grnDetails", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestPoValueVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "poValue");
    }

    public void setPharmacyGrnReturnRequestPoValueVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestPoValueVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("poValue", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public boolean isPharmacyGrnReturnRequestGrnValueVisible() {
        return isColumnVisible("pharmacy_grn_return_request", "grnValue");
    }

    public void setPharmacyGrnReturnRequestGrnValueVisible(boolean visible) {
        if (visible == isPharmacyGrnReturnRequestGrnValueVisible()) return;
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_request");
        settings.setColumnVisible("grnValue", visible);
        saveColumnVisibility("pharmacy_grn_return_request", settings);
    }

    public int getPharmacyGrnReturnRequestPageSize() {
        return getPageSize("pharmacy_grn_return_request", 10);
    }

    public void setPharmacyGrnReturnRequestPageSize(int pagesize) {
        savePageSize("pharmacy_grn_return_request", pagesize);
    }

    public boolean isPharmacyGrnListForReturnDistributorVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "distributor");
    }

    public void setPharmacyGrnListForReturnDistributorVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("distributor", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnPoNoVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "poNo");
    }

    public void setPharmacyGrnListForReturnPoNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("poNo", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnGrnNoVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "grnNo");
    }

    public void setPharmacyGrnListForReturnGrnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("grnNo", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnGrnAtVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "grnAt");
    }

    public void setPharmacyGrnListForReturnGrnAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("grnAt", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnGrnByVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "grnBy");
    }

    public void setPharmacyGrnListForReturnGrnByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("grnBy", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnPoValueVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "poValue");
    }

    public void setPharmacyGrnListForReturnPoValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("poValue", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public boolean isPharmacyGrnListForReturnGrnValueVisible() {
        return isColumnVisible("pharmacy_grn_list_for_return", "grnValue");
    }

    public void setPharmacyGrnListForReturnGrnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_list_for_return");
        settings.setColumnVisible("grnValue", visible);
        saveColumnVisibility("pharmacy_grn_list_for_return", settings);
    }

    public int getPharmacyGrnListForReturnPageSize() {
        return getPageSize("pharmacy_grn_list_for_return", 10);
    }

    public void setPharmacyGrnListForReturnPageSize(int pagesize) {
        savePageSize("pharmacy_grn_list_for_return", pagesize);
    }

    public boolean isPharmacyReturnWithouttressingItemVisible() {
        return isColumnVisible("pharmacy_return_withouttressing", "item");
    }

    public void setPharmacyReturnWithouttressingItemVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttressing");
        settings.setColumnVisible("item", visible);
        saveColumnVisibility("pharmacy_return_withouttressing", settings);
    }

    public boolean isPharmacyReturnWithouttressingQtyVisible() {
        return isColumnVisible("pharmacy_return_withouttressing", "qty");
    }

    public void setPharmacyReturnWithouttressingQtyVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttressing");
        settings.setColumnVisible("qty", visible);
        saveColumnVisibility("pharmacy_return_withouttressing", settings);
    }

    public boolean isPharmacyReturnWithouttressingReturnRateVisible() {
        return isColumnVisible("pharmacy_return_withouttressing", "returnRate");
    }

    public void setPharmacyReturnWithouttressingReturnRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttressing");
        settings.setColumnVisible("returnRate", visible);
        saveColumnVisibility("pharmacy_return_withouttressing", settings);
    }

    public boolean isPharmacyReturnWithouttressingReturnValueVisible() {
        return isColumnVisible("pharmacy_return_withouttressing", "returnValue");
    }

    public void setPharmacyReturnWithouttressingReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttressing");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_return_withouttressing", settings);
    }

    public boolean isPharmacyReturnWithouttressingRetailRateVisible() {
        return isColumnVisible("pharmacy_return_withouttressing", "retailRate");
    }

    public void setPharmacyReturnWithouttressingRetailRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttresing");
        settings.setColumnVisible("retailRate", visible);
        saveColumnVisibility("pharmacy_return_withouttresing", settings);
    }

    public boolean isPharmacyReturnWithouttressingRetailValueVisible() {
        return isColumnVisible("pharmacy_return_withouttresing", "retailValue");
    }

    public void setPharmacyReturnWithouttressingRetailValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttresing");
        settings.setColumnVisible("retailValue", visible);
        saveColumnVisibility("pharmacy_return_withouttresing", settings);
    }

    public boolean isPharmacyReturnWithouttressingExpiryVisible() {
        return isColumnVisible("pharmacy_return_withouttresing", "expiry");
    }

    public void setPharmacyReturnWithouttressingExpiryVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_return_withouttresing");
        settings.setColumnVisible("expiry", visible);
        saveColumnVisibility("pharmacy_return_withouttresing", settings);
    }

    public boolean isStockLedgerCategoryVisible() {
        return isColumnVisible("stock_ledger", "category");
    }

    public void setStockLedgerCategoryVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("category", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerDosageFormVisible() {
        return isColumnVisible("stock_ledger", "dosageForm");
    }

    public void setStockLedgerDosageFormVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("dosageForm", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerItemCodeVisible() {
        return isColumnVisible("stock_ledger", "itemCode");
    }

    public void setStockLedgerItemCodeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("itemCode", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerUomVisible() {
        return isColumnVisible("stock_ledger", "uom");
    }

    public void setStockLedgerUomVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("uom", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerReferenceBillVisible() {
        return isColumnVisible("stock_ledger", "referenceBill");
    }

    public void setStockLedgerReferenceBillVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("referenceBill", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerRefTransactionAtVisible() {
        return isColumnVisible("stock_ledger", "refTransactionAt");
    }

    public void setStockLedgerRefTransactionAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("refTransactionAt", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerFromStoreVisible() {
        return isColumnVisible("stock_ledger", "fromStore");
    }

    public void setStockLedgerFromStoreVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("fromStore", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerToStoreVisible() {
        return isColumnVisible("stock_ledger", "toStore");
    }

    public void setStockLedgerToStoreVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("toStore", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerConsumptionDeptVisible() {
        return isColumnVisible("stock_ledger", "consumptionDept");
    }

    public void setStockLedgerConsumptionDeptVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("consumptionDept", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerDocumentTypeVisible() {
        return isColumnVisible("stock_ledger", "documentType");
    }

    public void setStockLedgerDocumentTypeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("documentType", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerRateVisible() {
        return isColumnVisible("stock_ledger", "rate");
    }

    public void setStockLedgerRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("rate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerCostRateVisible() {
        return isColumnVisible("stock_ledger", "costRate");
    }

    public void setStockLedgerCostRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("costRate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerValueAtPurchaseRateVisible() {
        return isColumnVisible("stock_ledger", "valueAtPurchaseRate");
    }

    public void setStockLedgerValueAtPurchaseRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("valueAtPurchaseRate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerValueAtCostRateVisible() {
        return isColumnVisible("stock_ledger", "valueAtCostRate");
    }

    public void setStockLedgerValueAtCostRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("valueAtCostRate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerValueAtRetailRateVisible() {
        return isColumnVisible("stock_ledger", "valueAtRetailRate");
    }

    public void setStockLedgerValueAtRetailRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("valueAtRetailRate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerBatchCodeVisible() {
        return isColumnVisible("stock_ledger", "batchCode");
    }

    public void setStockLedgerBatchCodeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("batchCode", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerMrpVisible() {
        return isColumnVisible("stock_ledger", "mrp");
    }

    public void setStockLedgerMrpVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("mrp", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerExpiryDateVisible() {
        return isColumnVisible("stock_ledger", "expiryDate");
    }

    public void setStockLedgerExpiryDateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("expiryDate", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerUserVisible() {
        return isColumnVisible("stock_ledger", "user");
    }

    public void setStockLedgerUserVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("user", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerDepartmentVisible() {
        return isColumnVisible("stock_ledger", "department");
    }

    public void setStockLedgerDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerNameVisible() {
        return isColumnVisible("stock_ledger", "name");
    }

    public void setStockLedgerNameVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("name", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerTransactionTypeVisible() {
        return isColumnVisible("stock_ledger", "transactionType");
    }

    public void setStockLedgerTransactionTypeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("transactionType", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerBillNumberVisible() {
        return isColumnVisible("stock_ledger", "billNumber");
    }

    public void setStockLedgerBillNumberVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("billNumber", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerTransactionAtVisible() {
        return isColumnVisible("stock_ledger", "transactionAt");
    }

    public void setStockLedgerTransactionAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("transactionAt", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerStockInQtyVisible() {
        return isColumnVisible("stock_ledger", "stockInQty");
    }

    public void setStockLedgerStockInQtyVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("stockInQty", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isStockLedgerStockOutQtyVisible() {
        return isColumnVisible("stock_ledger", "stockOutQty");
    }

    public void setStockLedgerStockOutQtyVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("stock_ledger");
        settings.setColumnVisible("stockOutQty", visible);
        saveColumnVisibility("stock_ledger", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchCategoryVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "category");
    }

    public void setPharmacyDepartmentStockByBatchCategoryVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("category", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchTypeVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "type");
    }

    public void setPharmacyDepartmentStockByBatchTypeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("type", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchCodeVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "code");
    }

    public void setPharmacyDepartmentStockByBatchCodeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("code", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchGenericNameVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "genericName");
    }

    public void setPharmacyDepartmentStockByBatchGenericNameVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("genericName", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchExpiryVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "expiry");
    }

    public void setPharmacyDepartmentStockByBatchExpiryVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("expiry", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchBatchNoVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "batchNo");
    }

    public void setPharmacyDepartmentStockByBatchBatchNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("batchNo", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchPurchaseRateVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "purchaseRate");
    }

    public void setPharmacyDepartmentStockByBatchPurchaseRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("purchaseRate", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchPurchaseValueVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "purchaseValue");
    }

    public void setPharmacyDepartmentStockByBatchPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchCostRateVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "costRate");
    }

    public void setPharmacyDepartmentStockByBatchCostRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("costRate", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchCostValueVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "costValue");
    }

    public void setPharmacyDepartmentStockByBatchCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchRetailRateVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "retailRate");
    }

    public void setPharmacyDepartmentStockByBatchRetailRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("retailRate", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isPharmacyDepartmentStockByBatchRetailValueVisible() {
        return isColumnVisible("pharmacy_department_stock_by_batch", "retailValue");
    }

    public void setPharmacyDepartmentStockByBatchRetailValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_department_stock_by_batch");
        settings.setColumnVisible("retailValue", visible);
        saveColumnVisibility("pharmacy_department_stock_by_batch", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsBillNoVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "billNo");
    }

    public void setCreditCompanyOpdCreditSettleBillsBillNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("billNo", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsBillTypeVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "billType");
    }

    public void setCreditCompanyOpdCreditSettleBillsBillTypeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("billType", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsPaymentMethodVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "paymentMethod");
    }

    public void setCreditCompanyOpdCreditSettleBillsPaymentMethodVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("paymentMethod", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsDateTimeVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "dateTime");
    }

    public void setCreditCompanyOpdCreditSettleBillsDateTimeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("dateTime", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsUserVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "user");
    }

    public void setCreditCompanyOpdCreditSettleBillsUserVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("user", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsStatusVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "status");
    }

    public void setCreditCompanyOpdCreditSettleBillsStatusVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("status", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsNetValueVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "netValue");
    }

    public void setCreditCompanyOpdCreditSettleBillsNetValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("netValue", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public boolean isCreditCompanyOpdCreditSettleBillsActionVisible() {
        return isColumnVisible("creditCompanyOpdCreditSettleBills", "action");
    }

    public void setCreditCompanyOpdCreditSettleBillsActionVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("creditCompanyOpdCreditSettleBills");
        settings.setColumnVisible("action", visible);
        saveColumnVisibility("creditCompanyOpdCreditSettleBills", settings);
    }

    public ConfigOptionFacade getConfigOptionFacade() {
        return configOptionFacade;
    }

    public void setConfigOptionFacade(ConfigOptionFacade configOptionFacade) {
        this.configOptionFacade = configOptionFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public boolean isPharmacyPurchaseOrderListToCancelRequestedAtVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "requestedAt");
    }

    public void setPharmacyPurchaseOrderListToCancelRequestedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("requestedAt", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public boolean isPharmacyPurchaseOrderListToCancelPoNumberVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "poNumber");
    }

    public void setPharmacyPurchaseOrderListToCancelPoNumberVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("poNumber", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public boolean isPharmacyPurchaseOrderListToCancelRequestedByVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "requestedBy");
    }

    public void setPharmacyPurchaseOrderListToCancelRequestedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("requestedBy", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public boolean isPharmacyPurchaseOrderListToCancelSupplierVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "supplier");
    }

    public void setPharmacyPurchaseOrderListToCancelSupplierVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public boolean isPharmacyPurchaseOrderListToCancelRequestedDepartmentVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "requestedDepartment");
    }

    public void setPharmacyPurchaseOrderListToCancelRequestedDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("requestedDepartment", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public boolean isPharmacyPurchaseOrderListToCancelRequestedValueVisible() {
        return isColumnVisible("pharmacy_purchase_order_list_to_cancel", "requestedValue");
    }

    public void setPharmacyPurchaseOrderListToCancelRequestedValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_purchase_order_list_to_cancel");
        settings.setColumnVisible("requestedValue", visible);
        saveColumnVisibility("pharmacy_purchase_order_list_to_cancel", settings);
    }

    public int getPharmacyPurchaseOrderListToCancelPageSize() {
        return getPageSize("pharmacy_purchase_order_list_to_cancel", 10);
    }

    public void setPharmacyPurchaseOrderListToCancelPageSize(int pagesize) {
        savePageSize("pharmacy_purchase_order_list_to_cancel", pagesize);
    }

    public boolean isPharmacyGrnReturnListToFinalizeRequestedAtVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "requestedAt");
    }

    public void setPharmacyGrnReturnListToFinalizeRequestedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("requestedAt", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeRequestedByVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "requestedBy");
    }

    public void setPharmacyGrnReturnListToFinalizeRequestedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("requestedBy", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeSupplierVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "supplier");
    }

    public void setPharmacyGrnReturnListToFinalizeSupplierVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeReturnNoVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "returnNo");
    }

    public void setPharmacyGrnReturnListToFinalizeReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeOriginalGrnVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "originalGrn");
    }

    public void setPharmacyGrnReturnListToFinalizeOriginalGrnVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("originalGrn", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeDepartmentVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "department");
    }

    public void setPharmacyGrnReturnListToFinalizeDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public boolean isPharmacyGrnReturnListToFinalizeReturnValueVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_finalize", "returnValue");
    }

    public void setPharmacyGrnReturnListToFinalizeReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_finalize");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_finalize", settings);
    }

    public int getPharmacyGrnReturnListToFinalizePageSize() {
        return getPageSize("pharmacy_grn_return_list_to_finalize", 10);
    }

    public void setPharmacyGrnReturnListToFinalizePageSize(int pagesize) {
        savePageSize("pharmacy_grn_return_list_to_finalize", pagesize);
    }

    public boolean isPharmacyGrnReturnListToApproveRequestedAtVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "requestedAt");
    }

    public void setPharmacyGrnReturnListToApproveRequestedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("requestedAt", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveRequestedByVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "requestedBy");
    }

    public void setPharmacyGrnReturnListToApproveRequestedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("requestedBy", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveSupplierVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "supplier");
    }

    public void setPharmacyGrnReturnListToApproveSupplierVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveReturnNoVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "returnNo");
    }

    public void setPharmacyGrnReturnListToApproveReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveOriginalGrnVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "originalGrn");
    }

    public void setPharmacyGrnReturnListToApproveOriginalGrnVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("originalGrn", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveRequestedDepartmentVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "requestedDepartment");
    }

    public void setPharmacyGrnReturnListToApproveRequestedDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("requestedDepartment", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveRequestedValueVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "requestedValue");
    }

    public void setPharmacyGrnReturnListToApproveRequestedValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("requestedValue", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveApprovedPersonVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "approvedPerson");
    }

    public void setPharmacyGrnReturnListToApproveApprovedPersonVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("approvedPerson", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public boolean isPharmacyGrnReturnListToApproveApprovedValueVisible() {
        return isColumnVisible("pharmacy_grn_return_list_to_approve", "approvedValue");
    }

    public void setPharmacyGrnReturnListToApproveApprovedValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_grn_return_list_to_approve");
        settings.setColumnVisible("approvedValue", visible);
        saveColumnVisibility("pharmacy_grn_return_list_to_approve", settings);
    }

    public int getPharmacyGrnReturnListToApprovePageSize() {
        return getPageSize("pharmacy_grn_return_list_to_approve", 10);
    }

    public void setPharmacyGrnReturnListToApprovePageSize(int pagesize) {
        savePageSize("pharmacy_grn_return_list_to_approve", pagesize);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestDistributorVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "distributor");
    }

    public void setPharmacyDirectPurchaseReturnRequestDistributorVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("distributor", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestPurchaseNoVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "purchaseNo");
    }

    public void setPharmacyDirectPurchaseReturnRequestPurchaseNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("purchaseNo", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestInvoiceNoVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "invoiceNo");
    }

    public void setPharmacyDirectPurchaseReturnRequestInvoiceNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("invoiceNo", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "purchaseDetails");
    }

    public void setPharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("purchaseDetails", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestPurchaseValueVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "purchaseValue");
    }

    public void setPharmacyDirectPurchaseReturnRequestPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnRequestPreviousReturnsVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_request", "previousReturns");
    }

    public void setPharmacyDirectPurchaseReturnRequestPreviousReturnsVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_request");
        settings.setColumnVisible("previousReturns", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_request", settings);
    }

    public int getPharmacyDirectPurchaseReturnRequestPageSize() {
        return getPageSize("pharmacy_direct_purchase_return_request", 10);
    }

    public void setPharmacyDirectPurchaseReturnRequestPageSize(int pagesize) {
        savePageSize("pharmacy_direct_purchase_return_request", pagesize);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "requestedAt");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("requestedAt", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "requestedBy");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("requestedBy", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeSupplierVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "supplier");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeSupplierVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "returnNo");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "originalPurchase");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("originalPurchase", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "department");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_finalize", "returnValue");
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_finalize", settings);
    }

    public int getPharmacyDirectPurchaseReturnListToFinalizePageSize() {
        return getPageSize("pharmacy_direct_purchase_return_list_to_finalize", 10);
    }

    public void setPharmacyDirectPurchaseReturnListToFinalizePageSize(int pagesize) {
        savePageSize("pharmacy_direct_purchase_return_list_to_finalize", pagesize);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveRequestedAtVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "requestedAt");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveRequestedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("requestedAt", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveRequestedByVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "requestedBy");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveRequestedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("requestedBy", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveSupplierVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "supplier");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveSupplierVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("supplier", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveReturnNoVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "returnNo");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "originalPurchase");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("originalPurchase", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "requestedDepartment");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("requestedDepartment", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveRequestedValueVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "requestedValue");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveRequestedValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("requestedValue", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "approvedPerson");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("approvedPerson", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveApprovedValueVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "approvedValue");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveApprovedValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("approvedValue", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public boolean isPharmacyDirectPurchaseReturnListToApproveStatusVisible() {
        return isColumnVisible("pharmacy_direct_purchase_return_list_to_approve", "status");
    }

    public void setPharmacyDirectPurchaseReturnListToApproveStatusVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_direct_purchase_return_list_to_approve");
        settings.setColumnVisible("status", visible);
        saveColumnVisibility("pharmacy_direct_purchase_return_list_to_approve", settings);
    }

    public int getPharmacyDirectPurchaseReturnListToApprovePageSize() {
        return getPageSize("pharmacy_direct_purchase_return_list_to_approve", 10);
    }

    public void setPharmacyDirectPurchaseReturnListToApprovePageSize(int pagesize) {
        savePageSize("pharmacy_direct_purchase_return_list_to_approve", pagesize);
    }

    public boolean isPharmacyIncomeReportPatientVisible() {
        return isColumnVisible("pharmacy_income_report", "patient");
    }

    public void setPharmacyIncomeReportPatientVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("patient", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportDateVisible() {
        return isColumnVisible("pharmacy_income_report", "date");
    }

    public void setPharmacyIncomeReportDateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("date", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportNetTotalVisible() {
        return isColumnVisible("pharmacy_income_report", "netTotal");
    }

    public void setPharmacyIncomeReportNetTotalVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("netTotal", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportCashVisible() {
        return isColumnVisible("pharmacy_income_report", "cash");
    }

    public void setPharmacyIncomeReportCashVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("cash", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportCardVisible() {
        return isColumnVisible("pharmacy_income_report", "card");
    }

    public void setPharmacyIncomeReportCardVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("card", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportChequeVisible() {
        return isColumnVisible("pharmacy_income_report", "cheque");
    }

    public void setPharmacyIncomeReportChequeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("cheque", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportSlipVisible() {
        return isColumnVisible("pharmacy_income_report", "slip");
    }

    public void setPharmacyIncomeReportSlipVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("slip", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportStaffWelfareVisible() {
        return isColumnVisible("pharmacy_income_report", "staffWelfare");
    }

    public void setPharmacyIncomeReportStaffWelfareVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("staffWelfare", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportEWalletVisible() {
        return isColumnVisible("pharmacy_income_report", "eWallet");
    }

    public void setPharmacyIncomeReportEWalletVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("eWallet", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportVoucherVisible() {
        return isColumnVisible("pharmacy_income_report", "voucher");
    }

    public void setPharmacyIncomeReportVoucherVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("voucher", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportIouVisible() {
        return isColumnVisible("pharmacy_income_report", "iou");
    }

    public void setPharmacyIncomeReportIouVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("iou", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportPatientDepositVisible() {
        return isColumnVisible("pharmacy_income_report", "patientDeposit");
    }

    public void setPharmacyIncomeReportPatientDepositVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("patientDeposit", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportInpatientCreditVisible() {
        return isColumnVisible("pharmacy_income_report", "inpatientCredit");
    }

    public void setPharmacyIncomeReportInpatientCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("inpatientCredit", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportOutpatientCreditVisible() {
        return isColumnVisible("pharmacy_income_report", "outpatientCredit");
    }

    public void setPharmacyIncomeReportOutpatientCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("outpatientCredit", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportStaffCreditVisible() {
        return isColumnVisible("pharmacy_income_report", "staffCredit");
    }

    public void setPharmacyIncomeReportStaffCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("staffCredit", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportAgentCreditVisible() {
        return isColumnVisible("pharmacy_income_report", "agentCredit");
    }

    public void setPharmacyIncomeReportAgentCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("agentCredit", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportTotalVisible() {
        return isColumnVisible("pharmacy_income_report", "total");
    }

    public void setPharmacyIncomeReportTotalVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("total", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportDiscountVisible() {
        return isColumnVisible("pharmacy_income_report", "discount");
    }

    public void setPharmacyIncomeReportDiscountVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("discount", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportServiceChargeVisible() {
        return isColumnVisible("pharmacy_income_report", "serviceCharge");
    }

    public void setPharmacyIncomeReportServiceChargeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("serviceCharge", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacyIncomeReportActualTotalVisible() {
        return isColumnVisible("pharmacy_income_report", "actualTotal");
    }

    public void setPharmacyIncomeReportActualTotalVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_income_report");
        settings.setColumnVisible("actualTotal", visible);
        saveColumnVisibility("pharmacy_income_report", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnIssueDateVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "issueDate");
    }

    public void setPharmacySearchIssueBillForReturnIssueDateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("issueDate", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnBillNoVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "billNo");
    }

    public void setPharmacySearchIssueBillForReturnBillNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("billNo", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnPatientVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "patient");
    }

    public void setPharmacySearchIssueBillForReturnPatientVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("patient", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnFromDepartmentVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "fromDepartment");
    }

    public void setPharmacySearchIssueBillForReturnFromDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("fromDepartment", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnToDepartmentVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "toDepartment");
    }

    public void setPharmacySearchIssueBillForReturnToDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("toDepartment", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnIssueValueVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "issueValue");
    }

    public void setPharmacySearchIssueBillForReturnIssueValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("issueValue", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public boolean isPharmacySearchIssueBillForReturnStatusVisible() {
        return isColumnVisible("pharmacy_search_issue_bill_for_return", "status");
    }

    public void setPharmacySearchIssueBillForReturnStatusVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_search_issue_bill_for_return");
        settings.setColumnVisible("status", visible);
        saveColumnVisibility("pharmacy_search_issue_bill_for_return", settings);
    }

    public int getPharmacySearchIssueBillForReturnPageSize() {
        return getPageSize("pharmacy_search_issue_bill_for_return", 10);
    }

    public void setPharmacySearchIssueBillForReturnPageSize(int pagesize) {
        savePageSize("pharmacy_search_issue_bill_for_return", pagesize);
    }

    public boolean isPharmacyDisposalReturnFinalizeCreatedAtVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "createdAt");
    }

    public void setPharmacyDisposalReturnFinalizeCreatedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("createdAt", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizeCreatedByVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "createdBy");
    }

    public void setPharmacyDisposalReturnFinalizeCreatedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("createdBy", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizePatientVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "patient");
    }

    public void setPharmacyDisposalReturnFinalizePatientVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("patient", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizeReturnNoVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "returnNo");
    }

    public void setPharmacyDisposalReturnFinalizeReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizeOriginalIssueBillVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "originalIssueBill");
    }

    public void setPharmacyDisposalReturnFinalizeOriginalIssueBillVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("originalIssueBill", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizeDepartmentVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "department");
    }

    public void setPharmacyDisposalReturnFinalizeDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public boolean isPharmacyDisposalReturnFinalizeReturnValueVisible() {
        return isColumnVisible("pharmacy_disposal_return_finalize", "returnValue");
    }

    public void setPharmacyDisposalReturnFinalizeReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_finalize");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_disposal_return_finalize", settings);
    }

    public int getPharmacyDisposalReturnFinalizePageSize() {
        return getPageSize("pharmacy_disposal_return_finalize", 10);
    }

    public void setPharmacyDisposalReturnFinalizePageSize(int pagesize) {
        savePageSize("pharmacy_disposal_return_finalize", pagesize);
    }

    public boolean isPharmacyDisposalReturnApproveFinalizedAtVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "finalizedAt");
    }

    public void setPharmacyDisposalReturnApproveFinalizedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("finalizedAt", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApproveFinalizedByVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "finalizedBy");
    }

    public void setPharmacyDisposalReturnApproveFinalizedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("finalizedBy", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApprovePatientVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "patient");
    }

    public void setPharmacyDisposalReturnApprovePatientVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("patient", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApproveReturnNoVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "returnNo");
    }

    public void setPharmacyDisposalReturnApproveReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApproveOriginalIssueBillVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "originalIssueBill");
    }

    public void setPharmacyDisposalReturnApproveOriginalIssueBillVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("originalIssueBill", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApproveDepartmentVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "department");
    }

    public void setPharmacyDisposalReturnApproveDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public boolean isPharmacyDisposalReturnApproveReturnValueVisible() {
        return isColumnVisible("pharmacy_disposal_return_approve", "returnValue");
    }

    public void setPharmacyDisposalReturnApproveReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_approve");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_disposal_return_approve", settings);
    }

    public int getPharmacyDisposalReturnApprovePageSize() {
        return getPageSize("pharmacy_disposal_return_approve", 10);
    }

    public void setPharmacyDisposalReturnApprovePageSize(int pagesize) {
        savePageSize("pharmacy_disposal_return_approve", pagesize);
    }

    public boolean isPharmacyDisposalReturnCompletedCompletedAtVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "completedAt");
    }

    public void setPharmacyDisposalReturnCompletedCompletedAtVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("completedAt", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedCompletedByVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "completedBy");
    }

    public void setPharmacyDisposalReturnCompletedCompletedByVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("completedBy", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedPatientVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "patient");
    }

    public void setPharmacyDisposalReturnCompletedPatientVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("patient", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedReturnNoVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "returnNo");
    }

    public void setPharmacyDisposalReturnCompletedReturnNoVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("returnNo", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedOriginalIssueBillVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "originalIssueBill");
    }

    public void setPharmacyDisposalReturnCompletedOriginalIssueBillVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("originalIssueBill", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedDepartmentVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "department");
    }

    public void setPharmacyDisposalReturnCompletedDepartmentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("department", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public boolean isPharmacyDisposalReturnCompletedReturnValueVisible() {
        return isColumnVisible("pharmacy_disposal_return_completed", "returnValue");
    }

    public void setPharmacyDisposalReturnCompletedReturnValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_disposal_return_completed");
        settings.setColumnVisible("returnValue", visible);
        saveColumnVisibility("pharmacy_disposal_return_completed", settings);
    }

    public int getPharmacyDisposalReturnCompletedPageSize() {
        return getPageSize("pharmacy_disposal_return_completed", 10);
    }

    public void setPharmacyDisposalReturnCompletedPageSize(int pagesize) {
        savePageSize("pharmacy_disposal_return_completed", pagesize);
    }

    public boolean isPharmacyReportTransferIssueBillItemCostRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "costRate");
    }

    public void setPharmacyReportTransferIssueBillItemCostRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("costRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "costValue");
    }

    public void setPharmacyReportTransferIssueBillItemCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemRetailRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "retailRate");
    }

    public void setPharmacyReportTransferIssueBillItemRetailRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("retailRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemRetailValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "retailValue");
    }

    public void setPharmacyReportTransferIssueBillItemRetailValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("retailValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemPurchaseRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "purchaseRate");
    }

    public void setPharmacyReportTransferIssueBillItemPurchaseRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("purchaseRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "purchaseValue");
    }

    public void setPharmacyReportTransferIssueBillItemPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemTransferRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "transferRate");
    }

    public void setPharmacyReportTransferIssueBillItemTransferRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("transferRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillItemTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_item", "transferValue");
    }

    public void setPharmacyReportTransferIssueBillItemTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_item");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_item", settings);
    }

    public boolean isPharmacyReportTransferIssueBillDtoPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_dto", "purchaseValue");
    }

    public void setPharmacyReportTransferIssueBillDtoPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_dto");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_dto", settings);
    }

    public boolean isPharmacyReportTransferIssueBillDtoSaleValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_dto", "saleValue");
    }

    public void setPharmacyReportTransferIssueBillDtoSaleValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_dto");
        settings.setColumnVisible("saleValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_dto", settings);
    }

    public boolean isPharmacyReportTransferIssueBillDtoCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_dto", "costValue");
    }

    public void setPharmacyReportTransferIssueBillDtoCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_dto");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_dto", settings);
    }

    public boolean isPharmacyReportTransferIssueBillDtoTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_dto", "transferValue");
    }

    public void setPharmacyReportTransferIssueBillDtoTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_dto");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_dto", settings);
    }

    public boolean isPharmacyReportTransferIssueBillSummeryPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_summery", "purchaseValue");
    }

    public void setPharmacyReportTransferIssueBillSummeryPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_summery");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferIssueBillSummeryCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_summery", "costValue");
    }

    public void setPharmacyReportTransferIssueBillSummeryCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_summery");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferIssueBillSummeryRetailValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_summery", "retailValue");
    }

    public void setPharmacyReportTransferIssueBillSummeryRetailValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_summery");
        settings.setColumnVisible("retailValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferIssueBillSummeryTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_issue_bill_summery", "transferValue");
    }

    public void setPharmacyReportTransferIssueBillSummeryTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_issue_bill_summery");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_issue_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemCostRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "costRate");
    }

    public void setPharmacyReportTransferReceiveBillItemCostRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("costRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "costValue");
    }

    public void setPharmacyReportTransferReceiveBillItemCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemRetailRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "retailRate");
    }

    public void setPharmacyReportTransferReceiveBillItemRetailRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("retailRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemRetailValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "retailValue");
    }

    public void setPharmacyReportTransferReceiveBillItemRetailValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("retailValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemPurchaseRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "purchaseRate");
    }

    public void setPharmacyReportTransferReceiveBillItemPurchaseRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("purchaseRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "purchaseValue");
    }

    public void setPharmacyReportTransferReceiveBillItemPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemTransferRateVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "transferRate");
    }

    public void setPharmacyReportTransferReceiveBillItemTransferRateVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("transferRate", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillItemTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_item", "transferValue");
    }

    public void setPharmacyReportTransferReceiveBillItemTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_item");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_item", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill", "purchaseValue");
    }

    public void setPharmacyReportTransferReceiveBillPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillSaleValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill", "saleValue");
    }

    public void setPharmacyReportTransferReceiveBillSaleValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill");
        settings.setColumnVisible("saleValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill", "costValue");
    }

    public void setPharmacyReportTransferReceiveBillCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill", "transferValue");
    }

    public void setPharmacyReportTransferReceiveBillTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillSummeryPurchaseValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_summery", "purchaseValue");
    }

    public void setPharmacyReportTransferReceiveBillSummeryPurchaseValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_summery");
        settings.setColumnVisible("purchaseValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillSummeryCostValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_summery", "costValue");
    }

    public void setPharmacyReportTransferReceiveBillSummeryCostValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_summery");
        settings.setColumnVisible("costValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillSummerySaleValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_summery", "saleValue");
    }

    public void setPharmacyReportTransferReceiveBillSummerySaleValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_summery");
        settings.setColumnVisible("saleValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_summery", settings);
    }

    public boolean isPharmacyReportTransferReceiveBillSummeryTransferValueVisible() {
        return isColumnVisible("pharmacy_report_transfer_receive_bill_summery", "transferValue");
    }

    public void setPharmacyReportTransferReceiveBillSummeryTransferValueVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("pharmacy_report_transfer_receive_bill_summery");
        settings.setColumnVisible("transferValue", visible);
        saveColumnVisibility("pharmacy_report_transfer_receive_bill_summery", settings);
    }

    public boolean isAllUsersDrawerHistoryCashVisible() {
        return isColumnVisible("all_users_drawer_history", "cash");
    }

    public void setAllUsersDrawerHistoryCashVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("cash", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryCardVisible() {
        return isColumnVisible("all_users_drawer_history", "card");
    }

    public void setAllUsersDrawerHistoryCardVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("card", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryChequeVisible() {
        return isColumnVisible("all_users_drawer_history", "cheque");
    }

    public void setAllUsersDrawerHistoryChequeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("cheque", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistorySlipVisible() {
        return isColumnVisible("all_users_drawer_history", "slip");
    }

    public void setAllUsersDrawerHistorySlipVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("slip", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryIouVisible() {
        return isColumnVisible("all_users_drawer_history", "iou");
    }

    public void setAllUsersDrawerHistoryIouVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("iou", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryCreditVisible() {
        return isColumnVisible("all_users_drawer_history", "credit");
    }

    public void setAllUsersDrawerHistoryCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("credit", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryEwalletVisible() {
        return isColumnVisible("all_users_drawer_history", "ewallet");
    }

    public void setAllUsersDrawerHistoryEwalletVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("ewallet", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryAgentVisible() {
        return isColumnVisible("all_users_drawer_history", "agent");
    }

    public void setAllUsersDrawerHistoryAgentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("agent", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryStaffWelfareVisible() {
        return isColumnVisible("all_users_drawer_history", "staffWelfare");
    }

    public void setAllUsersDrawerHistoryStaffWelfareVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("staffWelfare", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryVoucherVisible() {
        return isColumnVisible("all_users_drawer_history", "voucher");
    }

    public void setAllUsersDrawerHistoryVoucherVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("voucher", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryPatientDepositVisible() {
        return isColumnVisible("all_users_drawer_history", "patientDeposit");
    }

    public void setAllUsersDrawerHistoryPatientDepositVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("patientDeposit", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryPatientPointsVisible() {
        return isColumnVisible("all_users_drawer_history", "patientPoints");
    }

    public void setAllUsersDrawerHistoryPatientPointsVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("patientPoints", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllUsersDrawerHistoryOnlineSettlementVisible() {
        return isColumnVisible("all_users_drawer_history", "onlineSettlement");
    }

    public void setAllUsersDrawerHistoryOnlineSettlementVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_users_drawer_history");
        settings.setColumnVisible("onlineSettlement", visible);
        saveColumnVisibility("all_users_drawer_history", settings);
    }

    public boolean isAllDrawersCashVisible() {
        return isColumnVisible("all_drawers", "cash");
    }

    public void setAllDrawersCashVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("cash", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersCardVisible() {
        return isColumnVisible("all_drawers", "card");
    }

    public void setAllDrawersCardVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("card", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersChequeVisible() {
        return isColumnVisible("all_drawers", "cheque");
    }

    public void setAllDrawersChequeVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("cheque", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersSlipVisible() {
        return isColumnVisible("all_drawers", "slip");
    }

    public void setAllDrawersSlipVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("slip", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersIouVisible() {
        return isColumnVisible("all_drawers", "iou");
    }

    public void setAllDrawersIouVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("iou", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersCreditVisible() {
        return isColumnVisible("all_drawers", "credit");
    }

    public void setAllDrawersCreditVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("credit", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersEwalletVisible() {
        return isColumnVisible("all_drawers", "ewallet");
    }

    public void setAllDrawersEwalletVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("ewallet", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersAgentVisible() {
        return isColumnVisible("all_drawers", "agent");
    }

    public void setAllDrawersAgentVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("agent", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersStaffWelfareVisible() {
        return isColumnVisible("all_drawers", "staffWelfare");
    }

    public void setAllDrawersStaffWelfareVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("staffWelfare", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersVoucherVisible() {
        return isColumnVisible("all_drawers", "voucher");
    }

    public void setAllDrawersVoucherVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("voucher", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersPatientDepositVisible() {
        return isColumnVisible("all_drawers", "patientDeposit");
    }

    public void setAllDrawersPatientDepositVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("patientDeposit", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersPatientPointsVisible() {
        return isColumnVisible("all_drawers", "patientPoints");
    }

    public void setAllDrawersPatientPointsVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("patientPoints", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    public boolean isAllDrawersOnlineSettlementVisible() {
        return isColumnVisible("all_drawers", "onlineSettlement");
    }

    public void setAllDrawersOnlineSettlementVisible(boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("all_drawers");
        settings.setColumnVisible("onlineSettlement", visible);
        saveColumnVisibility("all_drawers", settings);
    }

    private void setInvoiceJournalColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_invoice_journal");
        if (!visible) {
            long stillVisible = INWARD_INVOICE_JOURNAL_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_invoice_journal", settings);
    }

    public boolean isInwardInvoiceJournalBhtNoVisible() {
        return isColumnVisible("inward_invoice_journal", "bhtNo");
    }

    public void setInwardInvoiceJournalBhtNoVisible(boolean visible) {
        setInvoiceJournalColumnVisible("bhtNo", visible);
    }

    public boolean isInwardInvoiceJournalPatientNameVisible() {
        return isColumnVisible("inward_invoice_journal", "patientName");
    }

    public void setInwardInvoiceJournalPatientNameVisible(boolean visible) {
        setInvoiceJournalColumnVisible("patientName", visible);
    }

    public boolean isInwardInvoiceJournalAdmittedVisible() {
        return isColumnVisible("inward_invoice_journal", "admitted");
    }

    public void setInwardInvoiceJournalAdmittedVisible(boolean visible) {
        setInvoiceJournalColumnVisible("admitted", visible);
    }

    public boolean isInwardInvoiceJournalDischargedVisible() {
        return isColumnVisible("inward_invoice_journal", "discharged");
    }

    public void setInwardInvoiceJournalDischargedVisible(boolean visible) {
        setInvoiceJournalColumnVisible("discharged", visible);
    }

    public boolean isInwardInvoiceJournalFinalBillNoVisible() {
        return isColumnVisible("inward_invoice_journal", "finalBillNo");
    }

    public void setInwardInvoiceJournalFinalBillNoVisible(boolean visible) {
        setInvoiceJournalColumnVisible("finalBillNo", visible);
    }

    public boolean isInwardInvoiceJournalAdmissionTypeVisible() {
        return isColumnVisible("inward_invoice_journal", "admissionType");
    }

    public void setInwardInvoiceJournalAdmissionTypeVisible(boolean visible) {
        setInvoiceJournalColumnVisible("admissionType", visible);
    }

    public boolean isInwardInvoiceJournalTotalFinalPaymentVisible() {
        return isColumnVisible("inward_invoice_journal", "totalFinalPayment");
    }

    public void setInwardInvoiceJournalTotalFinalPaymentVisible(boolean visible) {
        setInvoiceJournalColumnVisible("totalFinalPayment", visible);
    }

    public boolean isInwardInvoiceJournalTotalDepositVisible() {
        return isColumnVisible("inward_invoice_journal", "totalDeposit");
    }

    public void setInwardInvoiceJournalTotalDepositVisible(boolean visible) {
        setInvoiceJournalColumnVisible("totalDeposit", visible);
    }

    public boolean isInwardInvoiceJournalCreditSettlementVisible() {
        return isColumnVisible("inward_invoice_journal", "creditSettlement");
    }

    public void setInwardInvoiceJournalCreditSettlementVisible(boolean visible) {
        setInvoiceJournalColumnVisible("creditSettlement", visible);
    }

    public boolean isInwardInvoiceJournalCreditCompanyDueVisible() {
        return isColumnVisible("inward_invoice_journal", "creditCompanyDue");
    }

    public void setInwardInvoiceJournalCreditCompanyDueVisible(boolean visible) {
        setInvoiceJournalColumnVisible("creditCompanyDue", visible);
    }

    public boolean isInwardInvoiceJournalCreditCompanyNameVisible() {
        return isColumnVisible("inward_invoice_journal", "creditCompanyName");
    }

    public void setInwardInvoiceJournalCreditCompanyNameVisible(boolean visible) {
        setInvoiceJournalColumnVisible("creditCompanyName", visible);
    }

    private void setBhtPaymentDetailColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_bht_payment_detail");
        if (!visible) {
            long stillVisible = INWARD_BHT_PAYMENT_DETAIL_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_bht_payment_detail", settings);
    }

    public void resetInwardBhtPaymentDetailColumnsVisible() {
        ColumnVisibilitySettings settings = new ColumnVisibilitySettings();
        for (String key : INWARD_BHT_PAYMENT_DETAIL_COLUMN_KEYS) {
            settings.setColumnVisible(key, true);
        }
        saveColumnVisibility("inward_bht_payment_detail", settings);
    }

    public boolean isInwardBhtPaymentDetailBhtNoVisible() {
        return isColumnVisible("inward_bht_payment_detail", "bhtNo");
    }

    public void setInwardBhtPaymentDetailBhtNoVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("bhtNo", visible);
    }

    public boolean isInwardBhtPaymentDetailPatientNameVisible() {
        return isColumnVisible("inward_bht_payment_detail", "patientName");
    }

    public void setInwardBhtPaymentDetailPatientNameVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("patientName", visible);
    }

    public boolean isInwardBhtPaymentDetailAdmissionTypeVisible() {
        return isColumnVisible("inward_bht_payment_detail", "admissionType");
    }

    public void setInwardBhtPaymentDetailAdmissionTypeVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("admissionType", visible);
    }

    public boolean isInwardBhtPaymentDetailAdmittedVisible() {
        return isColumnVisible("inward_bht_payment_detail", "admitted");
    }

    public void setInwardBhtPaymentDetailAdmittedVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("admitted", visible);
    }

    public boolean isInwardBhtPaymentDetailDischargedVisible() {
        return isColumnVisible("inward_bht_payment_detail", "discharged");
    }

    public void setInwardBhtPaymentDetailDischargedVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("discharged", visible);
    }

    public boolean isInwardBhtPaymentDetailDepositCashVisible() {
        return isColumnVisible("inward_bht_payment_detail", "depositCash");
    }

    public void setInwardBhtPaymentDetailDepositCashVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("depositCash", visible);
    }

    public boolean isInwardBhtPaymentDetailDepositCardVisible() {
        return isColumnVisible("inward_bht_payment_detail", "depositCard");
    }

    public void setInwardBhtPaymentDetailDepositCardVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("depositCard", visible);
    }

    public boolean isInwardBhtPaymentDetailDepositOtherVisible() {
        return isColumnVisible("inward_bht_payment_detail", "depositOther");
    }

    public void setInwardBhtPaymentDetailDepositOtherVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("depositOther", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalDepositsVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalDeposits");
    }

    public void setInwardBhtPaymentDetailTotalDepositsVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalDeposits", visible);
    }

    public boolean isInwardBhtPaymentDetailPaymentCashVisible() {
        return isColumnVisible("inward_bht_payment_detail", "paymentCash");
    }

    public void setInwardBhtPaymentDetailPaymentCashVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("paymentCash", visible);
    }

    public boolean isInwardBhtPaymentDetailPaymentCardVisible() {
        return isColumnVisible("inward_bht_payment_detail", "paymentCard");
    }

    public void setInwardBhtPaymentDetailPaymentCardVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("paymentCard", visible);
    }

    public boolean isInwardBhtPaymentDetailPaymentCreditVisible() {
        return isColumnVisible("inward_bht_payment_detail", "paymentCredit");
    }

    public void setInwardBhtPaymentDetailPaymentCreditVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("paymentCredit", visible);
    }

    public boolean isInwardBhtPaymentDetailPaymentOtherVisible() {
        return isColumnVisible("inward_bht_payment_detail", "paymentOther");
    }

    public void setInwardBhtPaymentDetailPaymentOtherVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("paymentOther", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalPaymentsVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalPayments");
    }

    public void setInwardBhtPaymentDetailTotalPaymentsVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalPayments", visible);
    }

    public boolean isInwardBhtPaymentDetailPostPaymentCashVisible() {
        return isColumnVisible("inward_bht_payment_detail", "postPaymentCash");
    }

    public void setInwardBhtPaymentDetailPostPaymentCashVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("postPaymentCash", visible);
    }

    public boolean isInwardBhtPaymentDetailPostPaymentCardVisible() {
        return isColumnVisible("inward_bht_payment_detail", "postPaymentCard");
    }

    public void setInwardBhtPaymentDetailPostPaymentCardVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("postPaymentCard", visible);
    }

    public boolean isInwardBhtPaymentDetailPostPaymentCreditVisible() {
        return isColumnVisible("inward_bht_payment_detail", "postPaymentCredit");
    }

    public void setInwardBhtPaymentDetailPostPaymentCreditVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("postPaymentCredit", visible);
    }

    public boolean isInwardBhtPaymentDetailPostPaymentOtherVisible() {
        return isColumnVisible("inward_bht_payment_detail", "postPaymentOther");
    }

    public void setInwardBhtPaymentDetailPostPaymentOtherVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("postPaymentOther", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalPostPaymentsVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalPostPayments");
    }

    public void setInwardBhtPaymentDetailTotalPostPaymentsVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalPostPayments", visible);
    }

    public boolean isInwardBhtPaymentDetailGrandTotalVisible() {
        return isColumnVisible("inward_bht_payment_detail", "grandTotal");
    }

    public void setInwardBhtPaymentDetailGrandTotalVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("grandTotal", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalCreditBilledVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalCreditBilled");
    }

    public void setInwardBhtPaymentDetailTotalCreditBilledVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalCreditBilled", visible);
    }

    public boolean isInwardBhtPaymentDetailCreditSettledVisible() {
        return isColumnVisible("inward_bht_payment_detail", "creditSettled");
    }

    public void setInwardBhtPaymentDetailCreditSettledVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("creditSettled", visible);
    }

    public boolean isInwardBhtPaymentDetailCreditBalanceVisible() {
        return isColumnVisible("inward_bht_payment_detail", "creditBalance");
    }

    public void setInwardBhtPaymentDetailCreditBalanceVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("creditBalance", visible);
    }

    public boolean isInwardBhtPaymentDetailCreditCompanyVisible() {
        return isColumnVisible("inward_bht_payment_detail", "creditCompany");
    }

    public void setInwardBhtPaymentDetailCreditCompanyVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("creditCompany", visible);
    }

    public boolean isInwardBhtPaymentDetailFinalBillNoVisible() {
        return isColumnVisible("inward_bht_payment_detail", "finalBillNo");
    }

    public void setInwardBhtPaymentDetailFinalBillNoVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("finalBillNo", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalBillValueVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalBillValue");
    }

    public void setInwardBhtPaymentDetailTotalBillValueVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalBillValue", visible);
    }

    public boolean isInwardBhtPaymentDetailTotalBalanceVisible() {
        return isColumnVisible("inward_bht_payment_detail", "totalBalance");
    }

    public void setInwardBhtPaymentDetailTotalBalanceVisible(boolean visible) {
        setBhtPaymentDetailColumnVisible("totalBalance", visible);
    }

    private void setBhtDepositDetailColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_bht_deposit_detail");
        if (!visible) {
            long stillVisible = INWARD_BHT_DEPOSIT_DETAIL_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_bht_deposit_detail", settings);
    }

    public boolean isInwardBhtDepositDetailBhtNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "bhtNo");
    }

    public void setInwardBhtDepositDetailBhtNoVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("bhtNo", visible);
    }

    public boolean isInwardBhtDepositDetailPatientNameVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "patientName");
    }

    public void setInwardBhtDepositDetailPatientNameVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("patientName", visible);
    }

    public boolean isInwardBhtDepositDetailAdmissionTypeVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "admissionType");
    }

    public void setInwardBhtDepositDetailAdmissionTypeVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("admissionType", visible);
    }

    public boolean isInwardBhtDepositDetailAdmittedVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "admitted");
    }

    public void setInwardBhtDepositDetailAdmittedVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("admitted", visible);
    }

    public boolean isInwardBhtDepositDetailDischargedVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "discharged");
    }

    public void setInwardBhtDepositDetailDischargedVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("discharged", visible);
    }

    public boolean isInwardBhtDepositDetailBillNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "billNo");
    }

    public void setInwardBhtDepositDetailBillNoVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("billNo", visible);
    }

    public boolean isInwardBhtDepositDetailBillTypeVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "billType");
    }

    public void setInwardBhtDepositDetailBillTypeVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("billType", visible);
    }

    public boolean isInwardBhtDepositDetailDateTimeVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "dateTime");
    }

    public void setInwardBhtDepositDetailDateTimeVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("dateTime", visible);
    }

    public boolean isInwardBhtDepositDetailPaymentMethodVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "paymentMethod");
    }

    public void setInwardBhtDepositDetailPaymentMethodVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("paymentMethod", visible);
    }

    public boolean isInwardBhtDepositDetailAmountVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "amount");
    }

    public void setInwardBhtDepositDetailAmountVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("amount", visible);
    }

    public boolean isInwardBhtDepositDetailReferenceNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail", "referenceNo");
    }

    public void setInwardBhtDepositDetailReferenceNoVisible(boolean visible) {
        setBhtDepositDetailColumnVisible("referenceNo", visible);
    }

    private void setBhtDepositDetailWithCcColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_bht_deposit_detail_with_credit_companies");
        if (!visible) {
            long stillVisible = INWARD_BHT_DEPOSIT_DETAIL_WITH_CC_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_bht_deposit_detail_with_credit_companies", settings);
    }

    public boolean isInwardBhtDepositDetailWithCcBhtNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "bhtNo");
    }

    public void setInwardBhtDepositDetailWithCcBhtNoVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("bhtNo", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcPatientNameVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "patientName");
    }

    public void setInwardBhtDepositDetailWithCcPatientNameVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("patientName", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcAdmissionTypeVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "admissionType");
    }

    public void setInwardBhtDepositDetailWithCcAdmissionTypeVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("admissionType", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcAdmittedVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "admitted");
    }

    public void setInwardBhtDepositDetailWithCcAdmittedVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("admitted", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcDischargedVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "discharged");
    }

    public void setInwardBhtDepositDetailWithCcDischargedVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("discharged", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcBillNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "billNo");
    }

    public void setInwardBhtDepositDetailWithCcBillNoVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("billNo", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcBillTypeVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "billType");
    }

    public void setInwardBhtDepositDetailWithCcBillTypeVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("billType", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcDateTimeVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "dateTime");
    }

    public void setInwardBhtDepositDetailWithCcDateTimeVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("dateTime", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcPaymentMethodVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "paymentMethod");
    }

    public void setInwardBhtDepositDetailWithCcPaymentMethodVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("paymentMethod", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcAmountVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "amount");
    }

    public void setInwardBhtDepositDetailWithCcAmountVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("amount", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcReferenceNoVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "referenceNo");
    }

    public void setInwardBhtDepositDetailWithCcReferenceNoVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("referenceNo", visible);
    }

    public boolean isInwardBhtDepositDetailWithCcCreditCompaniesVisible() {
        return isColumnVisible("inward_bht_deposit_detail_with_credit_companies", "creditCompanies");
    }

    public void setInwardBhtDepositDetailWithCcCreditCompaniesVisible(boolean visible) {
        setBhtDepositDetailWithCcColumnVisible("creditCompanies", visible);
    }

    private void setBhtPaymentSummaryColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_bht_payment_summary");
        if (!visible) {
            long stillVisible = INWARD_BHT_PAYMENT_SUMMARY_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_bht_payment_summary", settings);
    }

    public void resetInwardBhtPaymentSummaryColumnsVisible() {
        ColumnVisibilitySettings settings = new ColumnVisibilitySettings();
        for (String key : INWARD_BHT_PAYMENT_SUMMARY_COLUMN_KEYS) {
            settings.setColumnVisible(key, true);
        }
        saveColumnVisibility("inward_bht_payment_summary", settings);
    }

    public boolean isInwardBhtPaymentSummaryAdmissionTypeVisible() {
        return isColumnVisible("inward_bht_payment_summary", "admissionType");
    }

    public void setInwardBhtPaymentSummaryAdmissionTypeVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("admissionType", visible);
    }

    public boolean isInwardBhtPaymentSummaryAdmittedVisible() {
        return isColumnVisible("inward_bht_payment_summary", "admitted");
    }

    public void setInwardBhtPaymentSummaryAdmittedVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("admitted", visible);
    }

    public boolean isInwardBhtPaymentSummaryDischargedVisible() {
        return isColumnVisible("inward_bht_payment_summary", "discharged");
    }

    public void setInwardBhtPaymentSummaryDischargedVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("discharged", visible);
    }

    public boolean isInwardBhtPaymentSummaryTypeVisible() {
        return isColumnVisible("inward_bht_payment_summary", "type");
    }

    public void setInwardBhtPaymentSummaryTypeVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("type", visible);
    }

    public boolean isInwardBhtPaymentSummaryBillNoVisible() {
        return isColumnVisible("inward_bht_payment_summary", "billNo");
    }

    public void setInwardBhtPaymentSummaryBillNoVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("billNo", visible);
    }

    public boolean isInwardBhtPaymentSummaryDateTimeVisible() {
        return isColumnVisible("inward_bht_payment_summary", "dateTime");
    }

    public void setInwardBhtPaymentSummaryDateTimeVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("dateTime", visible);
    }

    public boolean isInwardBhtPaymentSummaryPaymentMethodVisible() {
        return isColumnVisible("inward_bht_payment_summary", "paymentMethod");
    }

    public void setInwardBhtPaymentSummaryPaymentMethodVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("paymentMethod", visible);
    }

    public boolean isInwardBhtPaymentSummaryAmountVisible() {
        return isColumnVisible("inward_bht_payment_summary", "amount");
    }

    public void setInwardBhtPaymentSummaryAmountVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("amount", visible);
    }

    public boolean isInwardBhtPaymentSummaryReferenceNoVisible() {
        return isColumnVisible("inward_bht_payment_summary", "referenceNo");
    }

    public void setInwardBhtPaymentSummaryReferenceNoVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("referenceNo", visible);
    }

    public boolean isInwardBhtPaymentSummaryCreditCompanyVisible() {
        return isColumnVisible("inward_bht_payment_summary", "creditCompany");
    }

    public void setInwardBhtPaymentSummaryCreditCompanyVisible(boolean visible) {
        setBhtPaymentSummaryColumnVisible("creditCompany", visible);
    }

    private void setProfessionalPaymentSummaryColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_professional_payment_summary");
        if (!visible) {
            long stillVisible = INWARD_PROFESSIONAL_PAYMENT_SUMMARY_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_professional_payment_summary", settings);
    }

    public boolean isInwardProfessionalPaymentSummaryBhtNoVisible() {
        return isColumnVisible("inward_professional_payment_summary", "bhtNo");
    }

    public void setInwardProfessionalPaymentSummaryBhtNoVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("bhtNo", visible);
    }

    public boolean isInwardProfessionalPaymentSummaryAdmittedVisible() {
        return isColumnVisible("inward_professional_payment_summary", "admitted");
    }

    public void setInwardProfessionalPaymentSummaryAdmittedVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("admitted", visible);
    }

    public boolean isInwardProfessionalPaymentSummaryDischargedVisible() {
        return isColumnVisible("inward_professional_payment_summary", "discharged");
    }

    public void setInwardProfessionalPaymentSummaryDischargedVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("discharged", visible);
    }

    public boolean isInwardProfessionalPaymentSummaryFinalBillNoVisible() {
        return isColumnVisible("inward_professional_payment_summary", "finalBillNo");
    }

    public void setInwardProfessionalPaymentSummaryFinalBillNoVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("finalBillNo", visible);
    }

    public boolean isInwardProfessionalPaymentSummaryConsultantVisible() {
        return isColumnVisible("inward_professional_payment_summary", "consultant");
    }

    public void setInwardProfessionalPaymentSummaryConsultantVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("consultant", visible);
    }

    public boolean isInwardProfessionalPaymentSummarySpecialityVisible() {
        return isColumnVisible("inward_professional_payment_summary", "speciality");
    }

    public void setInwardProfessionalPaymentSummarySpecialityVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("speciality", visible);
    }

    public boolean isInwardProfessionalPaymentSummarySumAddedFeeVisible() {
        return isColumnVisible("inward_professional_payment_summary", "sumAddedFee");
    }

    public void setInwardProfessionalPaymentSummarySumAddedFeeVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("sumAddedFee", visible);
    }

    public boolean isInwardProfessionalPaymentSummarySumPaidFeeVisible() {
        return isColumnVisible("inward_professional_payment_summary", "sumPaidFee");
    }

    public void setInwardProfessionalPaymentSummarySumPaidFeeVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("sumPaidFee", visible);
    }

    public boolean isInwardProfessionalPaymentSummaryBalanceToPayVisible() {
        return isColumnVisible("inward_professional_payment_summary", "balanceToPay");
    }

    public void setInwardProfessionalPaymentSummaryBalanceToPayVisible(boolean visible) {
        setProfessionalPaymentSummaryColumnVisible("balanceToPay", visible);
    }

    private void setProfessionalPaymentDetailedColumnVisible(String columnId, boolean visible) {
        ColumnVisibilitySettings settings = getColumnVisibility("inward_professional_payment_detailed");
        if (!visible) {
            long stillVisible = INWARD_PROFESSIONAL_PAYMENT_DETAILED_COLUMN_KEYS.stream()
                    .filter(key -> !key.equals(columnId) && settings.isColumnVisible(key))
                    .count();
            if (stillVisible == 0) {
                JsfUtil.addErrorMessage("At least one column must stay visible.");
                return;
            }
        }
        settings.setColumnVisible(columnId, visible);
        saveColumnVisibility("inward_professional_payment_detailed", settings);
    }

    public boolean isInwardProfessionalPaymentDetailedBhtNoVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "bhtNo");
    }

    public void setInwardProfessionalPaymentDetailedBhtNoVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("bhtNo", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedAdmittedVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "admitted");
    }

    public void setInwardProfessionalPaymentDetailedAdmittedVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("admitted", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedDischargedVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "discharged");
    }

    public void setInwardProfessionalPaymentDetailedDischargedVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("discharged", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedFinalBillNoVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "finalBillNo");
    }

    public void setInwardProfessionalPaymentDetailedFinalBillNoVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("finalBillNo", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedConsultantVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "consultant");
    }

    public void setInwardProfessionalPaymentDetailedConsultantVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("consultant", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedSpecialityVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "speciality");
    }

    public void setInwardProfessionalPaymentDetailedSpecialityVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("speciality", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedAddedFeeDateVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "addedFeeDate");
    }

    public void setInwardProfessionalPaymentDetailedAddedFeeDateVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("addedFeeDate", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedAddedFeeValueVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "addedFeeValue");
    }

    public void setInwardProfessionalPaymentDetailedAddedFeeValueVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("addedFeeValue", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedPaidDateVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "paidDate");
    }

    public void setInwardProfessionalPaymentDetailedPaidDateVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("paidDate", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedPaidBillNumberVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "paidBillNumber");
    }

    public void setInwardProfessionalPaymentDetailedPaidBillNumberVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("paidBillNumber", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedCommentsVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "comments");
    }

    public void setInwardProfessionalPaymentDetailedCommentsVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("comments", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedPaidFeeValueVisible() {
        return isColumnVisible("inward_professional_payment_detailed", "paidFeeValue");
    }

    public void setInwardProfessionalPaymentDetailedPaidFeeValueVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("paidFeeValue", visible);
    }

    public boolean isInwardProfessionalPaymentDetailedBalanceToPayVisible() {
        return getColumnVisibility("inward_professional_payment_detailed").getColumnVisible().getOrDefault("balanceToPay", false);
    }

    public void setInwardProfessionalPaymentDetailedBalanceToPayVisible(boolean visible) {
        setProfessionalPaymentDetailedColumnVisible("balanceToPay", visible);
    }

    public java.util.List<String> getVisibleColumnKeysInOrder(String pageId, java.util.List<String> allKeysInOrder) {
        java.util.List<String> visible = new java.util.ArrayList<>();
        for (String key : allKeysInOrder) {
            if (isColumnVisible(pageId, key)) {
                visible.add(key);
            }
        }
        return visible;
    }
}
