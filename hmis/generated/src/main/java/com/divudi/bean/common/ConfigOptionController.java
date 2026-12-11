package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.Serializable;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ConfigOptionController implements Serializable {

    public ConfigOptionController() {
    }

    private static final String INWARD_CHARGE_TYPE_LABEL_KEY_PREFIX = "Inward Charge Type Label - ";

    private static final String INWARD_CHARGE_TYPE_REPORT_ORDER_KEY_PREFIX = "Inward Charge Type Report Order - ";

    private static final String INWARD_CHARGE_TYPE_FINAL_BILL_ORDER_KEY_PREFIX = "Inward Charge Type Final Bill Order - ";

    private static final String INWARD_CHARGE_TYPE_FINAL_BILL_GROUP_KEY_PREFIX = "Inward Charge Type Final Bill Group - ";

    @Autowired
    @Lazy
    private ConfigOptionFacade optionFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    TwoFactorAuthController twoFactorAuthController;

    @Inject
    EnumController enumController;

    @Autowired
    @Lazy
    AuditService auditService;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    private ConfigOption option;

    private Institution institution;

    private Department department;

    private WebUser webUser;

    private List<ConfigOption> options;

    private List<ConfigOption> filteredOptions;

    private List<ConfigOption> selectedOptions = new ArrayList<>();

    private List<ConfigOptionDuplicateGroup> duplicateGroups;

    private boolean importReplaceMode = true;

    private String key;

    private String value;

    private String enumType;

    private String enumValue;

    private OptionValueType optionValueType;

    private String globalFilter;

    private String newOptionKeySuffix;
    // TODO(methods_dropped_legacy_signature: exportSelectedOptions, handleFileUpload, getUploadedFile, setUploadedFile)

    // TODO(body: retention_calls_stubbed_member:getPaymentMethodsForOpdBilling)
    public List<PaymentMethod> getPaymentMethodsForOpdBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForOpdBilling — see lower::lir's module docs");
    }

    public List<PaymentMethod> getPaymentMethodsUnderMultipleForOpdBilling() {
        // Build from the same configuration as OPD Billing but exclude Multiple/Credit/Staff
        boolean allDepartmentsUseSame = configOptionApplicationController.getBooleanValueByKey(
                "All Departments Use Same Payment Methods for OPD Billing", true);
        List<PaymentMethod> pms = new ArrayList<>();

        if (allDepartmentsUseSame || sessionController == null || sessionController.getDepartment() == null) {
            for (PaymentMethod pm : PaymentMethod.values()) {
                boolean include = configOptionApplicationController.getBooleanValueByKey(pm.getLabel() + " is available for OPD Billing", true);
                if (include) {
                    pms.add(pm);
                }
            }
        } else {
            for (PaymentMethod pm : PaymentMethod.values()) {
                boolean include = getBooleanValueByKey(pm.getLabel() + " is available for OPD Billing", true);
                if (include) {
                    pms.add(pm);
                }
            }
        }

        // Remove methods not valid inside Multiple Payments
        pms.remove(PaymentMethod.MultiplePaymentMethods);
        pms.remove(PaymentMethod.Credit);
        pms.remove(PaymentMethod.Staff);
        return pms;
    }

    public boolean getBooleanValueByKey(String key) {
        return getBooleanValueByKey(key, true);
    }

    public boolean getBooleanValueByKey(String key, boolean defaultValue) {
        String departmentName;
        if (sessionController.getDepartment() != null) {
            departmentName = sessionController.getDepartment().getName();
        } else {
            return configOptionApplicationController.getBooleanValueByKey(key, defaultValue);
        }
        String deptKey = (departmentName + " - ") + key;
        ConfigOption appOption = configOptionApplicationController.getApplicationOption(deptKey);
        if ((appOption == null) || (appOption.getValueType() != OptionValueType.BOOLEAN)) {
            defaultValue = configOptionApplicationController.getBooleanValueByKey(key, defaultValue);
        }
        return configOptionApplicationController.getBooleanValueByKey(deptKey, defaultValue);
    }

    public void setBooleanValueByKey(String key, boolean value) {
        String departmentName;
        if (sessionController.getDepartment() != null) {
            departmentName = sessionController.getDepartment().getName();
            configOptionApplicationController.setBooleanValueByKey((departmentName + " - ") + key, value);
        } else {
            configOptionApplicationController.setBooleanValueByKey(key, value);
        }
    }

    public boolean getBooleanValueByKeyReadOnly(String key, boolean defaultValue) {
        String departmentName;
        if (sessionController.getDepartment() != null) {
            departmentName = sessionController.getDepartment().getName();
        } else {
            return configOptionApplicationController.getBooleanValueByKeyReadOnly(key, defaultValue);
        }
        String deptKey = (departmentName + " - ") + key;
        ConfigOption appOption = configOptionApplicationController.getApplicationOption(deptKey);
        if ((appOption == null) || (appOption.getValueType() != OptionValueType.BOOLEAN)) {
            defaultValue = configOptionApplicationController.getBooleanValueByKeyReadOnly(key, defaultValue);
        }
        return configOptionApplicationController.getBooleanValueByKeyReadOnly(deptKey, defaultValue);
    }

    public String getShortTextValueByKeyReadOnly(String key, String defaultValue) {
        return getShortTextValueByKeyReadOnly(key, defaultValue, sessionController.getDepartment());
    }

    public String getShortTextValueByKeyReadOnly(String key, String defaultValue, Department department) {
        if (department == null) {
            return configOptionApplicationController.getShortTextValueByKeyReadOnly(key, defaultValue);
        }
        String deptKey = (department.getName() + " - ") + key;
        ConfigOption appOption = configOptionApplicationController.getApplicationOption(deptKey);
        if ((appOption == null) || (appOption.getValueType() != OptionValueType.SHORT_TEXT)) {
            defaultValue = configOptionApplicationController.getShortTextValueByKeyReadOnly(key, defaultValue);
        }
        return configOptionApplicationController.getShortTextValueByKeyReadOnly(deptKey, defaultValue);
    }

    // TODO(body: retention_calls_stubbed_member:getLongValueByKey)
    public Long getLongValueByKey(String key) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLongValueByKey — see lower::lir's module docs");
    }

    public Long getLongValueByKey(String key, Long defaultValue) {
        String departmentName;
        if (sessionController.getDepartment() != null) {
            departmentName = sessionController.getDepartment().getName();
        } else {
            return configOptionApplicationController.getLongValueByKey(key, defaultValue);
        }
        String deptKey = (departmentName + " - ") + key;
        ConfigOption deptOption = configOptionApplicationController.getApplicationOption(deptKey);
        if ((deptOption == null) || (deptOption.getValueType() != OptionValueType.LONG)) {
            return configOptionApplicationController.getLongValueByKey(key, defaultValue);
        }
        return configOptionApplicationController.getLongValueByKey(deptKey, defaultValue);
    }

    public String navigateToDepartmentOptions() {
        institution = null;
        department = sessionController.getDepartment();
        webUser = null;
        return "/admin/institutions/admin_mange_department_options?faces-redirect=true";
    }

    public String navigateToApplicationOptions() {
        institution = null;
        department = null;
        webUser = null;
        options = getApplicationOptions();
        return "/admin/institutions/admin_mange_application_options?faces-redirect=true";
    }

    public String navigateToApplicationOptionsWithFilter(String filterKeyword) {
        institution = null;
        department = null;
        webUser = null;
        if (filterKeyword != null && !filterKeyword.trim().isEmpty()) {
            options = searchApplicationOptions(filterKeyword);
        } else {
            options = getApplicationOptions();
        }
        return "/admin/institutions/admin_mange_application_options?faces-redirect=true";
    }

    private List<ConfigOption> searchApplicationOptions(String filterKeyword) {
        List<ConfigOption> results = searchOptions(filterKeyword);
        results.removeIf(o -> o.getDepartment() != null || o.getInstitution() != null || o.getWebUser() != null);
        return results;
    }

    public String navigateToInstitutionOptions() {
        institution = sessionController.getInstitution();
        department = sessionController.getDepartment();
        webUser = null;
        return "/admin/institutions/admin_mange_institution_options?faces-redirect=true";
    }

    public String navigateToUserOptions() {
        institution = sessionController.getInstitution();
        department = sessionController.getDepartment();
        webUser = null;
        return "/admin/institutions/admin_mange_user_options?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void deleteOption(ConfigOption delo) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteOption — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void bulkDeleteSelectedOptions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkDeleteSelectedOptions — see lower::lir's module docs");
    }

    // exportSelectedOptions() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String escapeQuotes(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\"", "\"\"");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importOptionsFromCsv() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importOptionsFromCsv — see lower::lir's module docs");
    }

    // handleFileUpload() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:getOptionValueByKey)
    public void importOptionsFromFile(InputStream inputStream) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importOptionsFromFile — see lower::lir's module docs");
    }

    public String importAndReplaceOptionsFromCsv() {
        importReplaceMode = true;
        return importOptionsFromCsv();
    }

    public String importMissingOnlyOptionsFromCsv() {
        importReplaceMode = false;
        return importOptionsFromCsv();
    }

    private String[] parseCsvLine(String line) {
        List<String> result = new ArrayList<>();
        boolean inQuotes = false;
        StringBuilder field = new StringBuilder();

        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (c == '"') {
                if (inQuotes && i + 1 < line.length() && line.charAt(i + 1) == '"') {
                    field.append('"');
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (c == ',' && !inQuotes) {
                result.add(field.toString());
                field = new StringBuilder();
            } else {
                field.append(c);
            }
        }
        result.add(field.toString());

        return result.toArray(new String[0]);
    }

    // TODO(body: retention_calls_stubbed_member:saveOption)
    public void saveDepartmentOption() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveDepartmentOption — see lower::lir's module docs");
    }

    public boolean isInwardChargeTypeLabelKey(String optionKey) {
        return (optionKey != null) && (((optionKey.startsWith(INWARD_CHARGE_TYPE_LABEL_KEY_PREFIX) || optionKey.startsWith(INWARD_CHARGE_TYPE_REPORT_ORDER_KEY_PREFIX)) || optionKey.startsWith(INWARD_CHARGE_TYPE_FINAL_BILL_ORDER_KEY_PREFIX)) || optionKey.startsWith(INWARD_CHARGE_TYPE_FINAL_BILL_GROUP_KEY_PREFIX));
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveOption(ConfigOption option) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveOption — see lower::lir's module docs");
    }

    public void prepareNewOption() {
        newOptionKeySuffix = null;
        value = null;
        optionValueType = null;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void saveNewOption(Object scopePrefixSource) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveNewOption — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    private void rejectNewOption() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rejectNewOption — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ConfigOption getOptionValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOptionValueByKey — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public <E extends Enum<E>> E getEnumValue(ConfigOption option, Class<E> enumClass) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEnumValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getEnumValue)
    public <E extends Enum<E>> E getEnumValueByKey(String key, Class<E> enumClass, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEnumValueByKey — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getOptionValueByKey)
    public Double getDoubleValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDoubleValueByKey — see lower::lir's module docs");
    }

    public String getLongTextValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        ConfigOption option = getOptionValueByKey(key, scope, institution, department, webUser);
        if ((option == null) || (option.getValueType() != OptionValueType.LONG_TEXT)) {
            option = optionFacade.createOptionIfNotExists(key, scope, institution, department, webUser, OptionValueType.LONG_TEXT, "");
            option.setCreater(sessionController.getLoggedUser());
            optionFacade.edit(option);
        }
        return option.getOptionValue();
    }

    public String getShortTextValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        ConfigOption option = getOptionValueByKey(key, scope, institution, department, webUser);
        if ((option == null) || (option.getValueType() != OptionValueType.SHORT_TEXT)) {
            option = optionFacade.createOptionIfNotExists(key, scope, institution, department, webUser, OptionValueType.SHORT_TEXT, "");
            option.setCreater(sessionController.getLoggedUser());
            optionFacade.edit(option);
        }
        return option.getOptionValue();
    }

    // TODO(body: retention_calls_stubbed_member:getOptionValueByKey)
    public Long getLongValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLongValueByKey — see lower::lir's module docs");
    }

    public Boolean getBooleanValueByKey(String key, OptionScope scope, Institution institution, Department department, WebUser webUser) {
        ConfigOption option = getOptionValueByKey(key, scope, institution, department, webUser);
        if ((option == null) || (option.getValueType() != OptionValueType.BOOLEAN)) {
            option = optionFacade.createOptionIfNotExists(key, scope, institution, department, webUser, OptionValueType.BOOLEAN, "false");
            option.setCreater(sessionController.getLoggedUser());
            optionFacade.edit(option);
        }
        return Boolean.parseBoolean(option.getOptionValue());
    }

    public ConfigOption getOptionValueByKeyForInstitution(String key, Institution institution) {
        return getOptionValueByKey(key, OptionScope.INSTITUTION, institution, null, null);
    }

    public ConfigOption getOptionValueByKeyForDepartment(String key, Department department) {
        return getOptionValueByKey(key, OptionScope.DEPARTMENT, null, department, null);
    }

    public ConfigOption getOptionValueByKeyForWebUser(String key, WebUser webUser) {
        return getOptionValueByKey(key, OptionScope.USER, null, null, webUser);
    }

    public void prepareOptionForDepartmentEdit(String key, Department department) {
        if ((key == null) || (department == null)) {
            option = null;
            return;
        }
        option = getOptionValueByKey(key, OptionScope.DEPARTMENT, null, department, null);
        if (option == null) {
            option = new ConfigOption();
            option.setOptionKey(key);
            option.setScope(OptionScope.DEPARTMENT);
            option.setDepartment(department);
            option.setValueType(OptionValueType.BOOLEAN);
            option.setOptionValue("false");
            option.setCreatedAt(new Date());
            option.setCreater(sessionController.getLoggedUser());
        }
    }

    public void prepareOptionForApplicationEdit(String key) {
        if (key == null) {
            option = null;
            return;
        }
        option = configOptionApplicationController.getApplicationOption(key);
        if (option == null) {
            option = new ConfigOption();
            option.setOptionKey(key);
            option.setScope(OptionScope.APPLICATION);
            option.setValueType(OptionValueType.BOOLEAN);
            option.setOptionValue("false");
            option.setCreatedAt(new Date());
            option.setCreater(sessionController.getLoggedUser());
        }
    }

    public List<ConfigOption> searchOptions(String searchText) {
        if (searchText == null || searchText.trim().isEmpty()) {
            return new ArrayList<>();
        }

        // Splitting the searchText into keywords
        String[] keywords = searchText.split("\\s+");

        // Starting the JPQL query construction
        StringBuilder jpql = new StringBuilder("SELECT o FROM ConfigOption o WHERE o.retired = false"); // Assuming there's a 'retired' field.

        // Parameters map for dynamic values
        Map<String, Object> params = new HashMap<>();

        // Constructing the dynamic part of the JPQL based on keywords
        for (int i = 0; i < keywords.length; i++) {
            String param = "keyword" + i;
            jpql.append(i == 0 ? " AND (" : " OR ");
            jpql.append("LOWER(o.optionKey) LIKE LOWER(:").append(param).append(")");
            params.put(param, "%" + keywords[i] + "%");
        }
        jpql.append(") ORDER BY o.optionKey"); // Closing the OR conditions and adding an ORDER BY clause

        // Utilizing the existing findByJpql method from AbstractFacade
        return getFacade().findByJpql(jpql.toString(), params);
    }

    public List<ConfigOption> getAllOptions(Object entity) {
        String jpql = "SELECT o FROM ConfigOption o WHERE COALESCE(o.retired, false) = false";
        Map<String, Object> params = new HashMap<>();

        if (entity == null) {
            jpql += " AND o.department IS NULL AND o.institution IS NULL AND o.webUser IS NULL";
        } else if (entity instanceof Department) {
            // Department-scoped options are never actually stored with the
            // `department` FK set (see ConfigOptionController.saveNewOption()
            // and every existing getXxxValueByKey department-scoped-key-first
            // lookup) - the scope lives entirely in a
            // "<Department name> - <key>" key prefix, with department left
            // NULL. Filtering on the FK here always returned an empty list
            // for the rows this page actually needs to manage (issue #23678).
            jpql += " AND o.department IS NULL AND o.institution IS NULL AND o.webUser IS NULL"
                    + " AND o.optionKey LIKE :keyPrefix";
            params.put("keyPrefix", ((Department) entity).getName() + " - %");
        } else if (entity instanceof Institution) {
            // Same key-prefix convention as the Department branch above -
            // see that comment.
            jpql += " AND o.department IS NULL AND o.institution IS NULL AND o.webUser IS NULL"
                    + " AND o.optionKey LIKE :keyPrefix";
            params.put("keyPrefix", ((Institution) entity).getName() + " - %");
        } else if (entity instanceof WebUser) {
            jpql += " AND o.webUser = :usr AND o.department IS NULL AND o.institution IS NULL";
            params.put("usr", (WebUser) entity);
        } else {
            throw new IllegalArgumentException("Unsupported entity type provided.");
        }

        jpql += " ORDER BY o.optionKey";

        List<ConfigOption> results = getFacade().findByJpql(jpql, params);

        // A plain "LIKE '<name> - %'" prefix match is ambiguous when one
        // department/institution's name is itself a prefix of another's
        // (e.g. "OPD" vs "OPD - Diagnostic Centre") - a key belonging to the
        // longer, more specific one (e.g. "OPD - Diagnostic Centre - Enable
        // token system...") also matches the shorter name's "LIKE" filter,
        // since the LOCATE-first-dash trick can't tell which department's
        // name the match is really rooted at. Resolve it by checking, for
        // every real department/institution name, whether it is a *longer*
        // match for this key than the one we searched for - if so, the key
        // actually belongs to that longer name and is excluded here
        // (issue #23678). Deliberately checked against *every* active
        // department/institution name (not just the current user's
        // sessionController.getLoggableDepartments()/getLoggableInstitutions()
        // — those are scoped to what this user can log into, and a
        // department/institution this user has no access to could still
        // exist with a name that collides, which the loggable-only lists
        // would silently miss, leaking that other entity's rows into this
        // one's list).
        if (entity instanceof Department) {
            results = filterOutLongerNameCollisions(results, ((Department) entity).getName(), getAllDepartmentNames());
            // Newer department-scoped options (getXxxValueByKeyForDepartment,
            // e.g. "Inward Raw Text Receipt Line Width") are stored with the
            // `department` FK set and no key prefix - list them too, or they
            // can never be edited from the UI (issue #24454).
            results = new ArrayList<>(results);
            results.addAll(getDepartmentLinkedOptions((Department) entity));
            results.sort(Comparator.comparing(ConfigOption::getOptionKey,
                    Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER)));
        } else if (entity instanceof Institution) {
            results = filterOutLongerNameCollisions(results, ((Institution) entity).getName(), getAllInstitutionNames());
        }

        return results;
    }

    private List<ConfigOption> getDepartmentLinkedOptions(Department department) {
        String jpql = "SELECT o FROM ConfigOption o WHERE COALESCE(o.retired, false) = false" + " AND o.department = :dept AND o.institution IS NULL AND o.webUser IS NULL";
        Map<String, Object> params = new HashMap<>();
        params.put("dept", department);
        return getFacade().findByJpql(jpql, params);
    }

    private List<String> getAllDepartmentNames() {
        List<Department> departments = departmentFacade.findByJpql("SELECT d FROM Department d WHERE COALESCE(d.retired, false) = false");
        List<String> names = new ArrayList<>();
        for (Department d : departments) {
            names.add(d.getName());
        }
        return names;
    }

    private List<String> getAllInstitutionNames() {
        List<Institution> institutions = institutionFacade.findByJpql("SELECT i FROM Institution i WHERE COALESCE(i.retired, false) = false");
        List<String> names = new ArrayList<>();
        for (Institution i : institutions) {
            names.add(i.getName());
        }
        return names;
    }

    private List<ConfigOption> filterOutLongerNameCollisions(List<ConfigOption> candidates, String targetName, List<String> allNames) {
        if (candidates.isEmpty() || allNames == null) {
            return candidates;
        }
        List<String> longerNames = new ArrayList<>();
        for (String name : allNames) {
            if (name != null && name.length() > targetName.length() && name.startsWith(targetName)) {
                longerNames.add(name);
            }
        }
        if (longerNames.isEmpty()) {
            return candidates;
        }
        List<ConfigOption> filtered = new ArrayList<>();
        for (ConfigOption option : candidates) {
            String key = option.getOptionKey();
            boolean belongsToLongerName = false;
            for (String longerName : longerNames) {
                if (key != null && key.startsWith(longerName + " - ")) {
                    belongsToLongerName = true;
                    break;
                }
            }
            if (!belongsToLongerName) {
                filtered.add(option);
            }
        }
        return filtered;
    }

    public List<ConfigOption> getDepartmentOptions(Department department) {
        return getAllOptions(department);
    }

    public List<ConfigOption> getInstitutionOptions(Institution institution) {
        return getAllOptions(institution);
    }

    public List<ConfigOption> getApplicationOptions() {
        return getAllOptions(null);
    }

    public List<ConfigOption> getWebUserOptions(WebUser webUser) {
        return getAllOptions(webUser);
    }

    public boolean filterByCustom(Object value, Object filter, Locale locale) {
        if (filter == null || filter.toString().isEmpty()) {
            return true;
        }
        String[] keywords = filter.toString().toLowerCase().split(" ");
        String optionKey = value.toString().toLowerCase();

        for (String keyword : keywords) {
            if (!optionKey.contains(keyword)) {
                return false;
            }
        }
        return true;
    }

    private <T> T convertOptionValue(ConfigOption option, Class<T> type) {
        String value = option.getOptionValue();
        OptionValueType valueType = option.getValueType();

        try {
            switch (valueType) {
                case LONG_TEXT:
                case SHORT_TEXT:
                    if (String.class.equals(type)) {
                        return type.cast(value);
                    }
                    break; // Could add more specific handling for text types if needed
                case BOOLEAN:
                    if (Boolean.class.equals(type) || boolean.class.equals(type)) {
                        return type.cast(Boolean.valueOf(value));
                    }
                    break;
                case LONG:
                    if (Long.class.equals(type) || long.class.equals(type)) {
                        return type.cast(Long.valueOf(value));
                    }
                    break;
                case DOUBLE:
                    if (Double.class.equals(type) || double.class.equals(type)) {
                        return type.cast(Double.valueOf(value));
                    }
                    break;
            }
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Failed to convert value to the requested type.", e);
        }

        throw new IllegalArgumentException("Unsupported type conversion requested: " + type.getSimpleName() + " for value type " + valueType);
    }

    public ConfigOptionFacade getOptionFacade() {
        return optionFacade;
    }

    public void setOptionFacade(ConfigOptionFacade optionFacade) {
        this.optionFacade = optionFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ConfigOption getOption() {
        return option;
    }

    public void setOption(ConfigOption option) {
        this.option = option;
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

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public List<ConfigOption> getOptions() {
        return options;
    }

    public void setOptions(List<ConfigOption> options) {
        this.options = options;
    }

    public void listDepartmentOptions() {
        options = getDepartmentOptions(department);
    }

    public void listInstitutionOptions() {
        options = getInstitutionOptions(institution);
    }

    public void listApplicationOptions() {
        options = getApplicationOptions();
    }

    public void listWebUserOptions() {
        options = getWebUserOptions(webUser);
    }

    public String getGlobalFilter() {
        return globalFilter;
    }

    public void setGlobalFilter(String globalFilter) {
        this.globalFilter = globalFilter;
    }

    public boolean isPreventPasswordReuse() {
        return configOptionApplicationController.isPreventPasswordReuse();
    }

    public void setPreventPasswordReuse(boolean value) {
        configOptionApplicationController.setPreventPasswordReuse(value);
    }

    private ConfigOptionFacade getFacade() {
        return optionFacade;
    }

    public List<OptionValueType> getNewOptionValueTypes() {
        return java.util.Arrays.asList(
                OptionValueType.BOOLEAN,
                OptionValueType.SHORT_TEXT,
                OptionValueType.LONG_TEXT,
                OptionValueType.LONG,
                OptionValueType.DOUBLE);
    }

    public String getKey() {
        return key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public String getNewOptionKeySuffix() {
        return newOptionKeySuffix;
    }

    public void setNewOptionKeySuffix(String newOptionKeySuffix) {
        this.newOptionKeySuffix = newOptionKeySuffix;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getEnumType() {
        return enumType;
    }

    public void setEnumType(String enumType) {
        this.enumType = enumType;
    }

    public String getEnumValue() {
        return enumValue;
    }

    public void setEnumValue(String enumValue) {
        this.enumValue = enumValue;
    }

    public OptionValueType getOptionValueType() {
        return optionValueType;
    }

    public void setOptionValueType(OptionValueType optionValueType) {
        this.optionValueType = optionValueType;
    }

    public List<ConfigOption> getFilteredOptions() {
        return filteredOptions;
    }

    public void setFilteredOptions(List<ConfigOption> filteredOptions) {
        this.filteredOptions = filteredOptions;
    }

    public List<ConfigOption> getSelectedOptions() {
        return selectedOptions;
    }

    public void setSelectedOptions(List<ConfigOption> selectedOptions) {
        this.selectedOptions = selectedOptions;
    }

    // getUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public List<ConfigOptionDuplicateGroup> getDuplicateGroups() {
        return duplicateGroups;
    }

    public String navigateToDuplicateOptions() {
        detectDuplicateOptions();
        return "/admin/institutions/config_option_duplicates?faces-redirect=true";
    }

    public void detectDuplicateOptions() {
        String jpql = "SELECT o FROM ConfigOption o WHERE o.retired=false ORDER BY o.optionKey, o.scope, o.id";
        List<ConfigOption> all = optionFacade.findByJpql(jpql);
        Map<String, List<ConfigOption>> grouped = all.stream().collect(Collectors.groupingBy(o -> o.getOptionKey() + "|" + o.getScope() + "|"
                + (o.getInstitution() == null ? "null" : o.getInstitution().getId()) + "|"
                + (o.getDepartment() == null ? "null" : o.getDepartment().getId()) + "|"
                + (o.getWebUser() == null ? "null" : o.getWebUser().getId())));
        duplicateGroups = grouped.values().stream()
                .filter(l -> l.size() > 1)
                .map(l -> new ConfigOptionDuplicateGroup(l))
                .collect(Collectors.toList());
    }

    // TODO(body: retention_calls_stubbed_member:saveOption)
    public void retireDuplicateGroup(ConfigOptionDuplicateGroup g) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireDuplicateGroup — see lower::lir's module docs");
    }

    public boolean isImportReplaceMode() {
        return importReplaceMode;
    }

    public void setImportReplaceMode(boolean importReplaceMode) {
        this.importReplaceMode = importReplaceMode;
    }

    public static class ConfigOptionDuplicateGroup {

        public ConfigOptionDuplicateGroup(List<ConfigOption> options) {
            this.options = options;
        }
        private List<ConfigOption> options;

        public List<ConfigOption> getOptions() {
            return options;
        }

        public String getOptionKey() {
            return options.get(0).getOptionKey();
        }

        public OptionScope getScope() {
            return options.get(0).getScope();
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class OptionConverter {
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
