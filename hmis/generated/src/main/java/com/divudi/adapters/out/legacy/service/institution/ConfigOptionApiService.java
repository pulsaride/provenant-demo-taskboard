package com.divudi.adapters.out.legacy.service.institution;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.core.data.dto.config.DepartmentConfigDTO;
import com.divudi.domain.core.data.dto.config.DepartmentConfigUpdateDTO;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ConfigOptionApiService implements Serializable {

    @Autowired
    @Lazy
    private ConfigOptionFacade configOptionFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    public List<DepartmentConfigDTO> getDepartmentConfigs(Long departmentId) throws Exception {
        if (departmentId == null) {
            throw new Exception("Department ID is required");
        }

        // Validate department exists
        Department department = loadAndValidateDepartment(departmentId);

        Map<String, Object> params = new HashMap<>();
        params.put("departmentId", departmentId);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT new com.divudi.core.data.dto.config.DepartmentConfigDTO(")
            .append("c.id, c.department.id, c.department.name, c.optionKey, c.optionValue) ")
            .append("FROM ConfigOption c ")
            .append("WHERE c.retired = false ")
            .append("AND c.department.id = :departmentId ")
            .append("ORDER BY c.optionKey");

        @SuppressWarnings("unchecked")
        List<DepartmentConfigDTO> results = (List<DepartmentConfigDTO>) configOptionFacade.findLightsByJpql(
            jpql.toString(), params, TemporalType.TIMESTAMP);

        return results;
    }

    public DepartmentConfigDTO updateDepartmentConfig(DepartmentConfigUpdateDTO request, WebUser user) throws Exception {
        validateUpdateRequest(request);

        if (user == null) {
            throw new Exception("User is required for updating department config");
        }

        // Validate department exists
        Department department = loadAndValidateDepartment(request.getDepartmentId());

        // Find existing config option for this department and key, creating it if absent
        ConfigOption configOption = findConfigOption(request.getDepartmentId(), request.getConfigKey());
        boolean created = configOption == null;
        if (created) {
            OptionValueType valueType = resolveValueType(request);
            String typeError = validateValueForType(valueType, request.getConfigValue());
            if (typeError != null) {
                throw new Exception(typeError);
            }
            configOption = configOptionFacade.createOptionIfNotExists(request.getConfigKey(), OptionScope.DEPARTMENT,
                    null, department, null, valueType, request.getConfigValue());
        }

        // Update config value
        String oldValue = configOption.getOptionValue();
        configOption.setOptionValue(request.getConfigValue());

        // Save updated config option
        configOptionFacade.edit(configOption);

        // Build and return response DTO
        DepartmentConfigDTO response = new DepartmentConfigDTO();
        response.setId(configOption.getId());
        response.setDepartmentId(department.getId());
        response.setDepartmentName(department.getName());
        response.setConfigKey(configOption.getOptionKey());
        response.setConfigValue(configOption.getOptionValue());
        response.setConfigDescription(created
                ? "Created with value '" + request.getConfigValue() + "'"
                : "Updated from '" + oldValue + "' to '" + request.getConfigValue() + "'");

        return response;
    }

    private OptionValueType resolveValueType(DepartmentConfigUpdateDTO request) throws Exception {
        String explicit = request.getConfigValueType();
        if (explicit != null && !explicit.trim().isEmpty()) {
            try {
                return OptionValueType.valueOf(explicit.trim().toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new Exception("Invalid configValueType '" + explicit
                        + "'. Valid values: " + java.util.Arrays.toString(OptionValueType.values()));
            }
        }
        String value = request.getConfigValue();
        if ("true".equalsIgnoreCase(value) || "false".equalsIgnoreCase(value)) {
            return OptionValueType.BOOLEAN;
        }
        return OptionValueType.SHORT_TEXT;
    }

    private String validateValueForType(OptionValueType valueType, String value) {
        if (valueType == null) {
            return null;
        }
        switch (valueType) {
            case BOOLEAN:
                if (!"true".equalsIgnoreCase(value.trim()) && !"false".equalsIgnoreCase(value.trim())) {
                    return "Invalid configValue '" + value + "' for configValueType BOOLEAN (must be true or false)";
                }
                break;
            case INTEGER:
                try {
                    Integer.parseInt(value.trim());
                } catch (NumberFormatException e) {
                    return "Invalid configValue '" + value + "' for configValueType INTEGER";
                }
                break;
            case LONG:
                try {
                    Long.parseLong(value.trim());
                } catch (NumberFormatException e) {
                    return "Invalid configValue '" + value + "' for configValueType LONG";
                }
                break;
            case DOUBLE:
                try {
                    Double.parseDouble(value.trim());
                } catch (NumberFormatException e) {
                    return "Invalid configValue '" + value + "' for configValueType DOUBLE";
                }
                break;
            default:
                break;
        }
        return null;
    }

    private void validateUpdateRequest(DepartmentConfigUpdateDTO request) throws Exception {
        if (request == null || !request.isValid()) {
            throw new Exception("Valid update request is required with departmentId, configKey, and configValue");
        }

        if (request.getConfigKey().trim().isEmpty()) {
            throw new Exception("Config key cannot be empty");
        }
    }

    private Department loadAndValidateDepartment(Long departmentId) throws Exception {
        Department department = departmentFacade.find(departmentId);
        if (department == null) {
            throw new Exception("Department not found with ID: " + departmentId);
        }
        if (department.isRetired()) {
            throw new Exception("Department is retired");
        }
        return department;
    }

    private ConfigOption findConfigOption(Long departmentId, String configKey) {
        Map<String, Object> params = new HashMap<>();
        params.put("departmentId", departmentId);
        params.put("configKey", configKey.trim());

        String jpql = "SELECT c FROM ConfigOption c " +
                     "WHERE c.retired = false " +
                     "AND c.department.id = :departmentId " +
                     "AND c.optionKey = :configKey";

        List<ConfigOption> results = configOptionFacade.findByJpql(jpql, params, 1);
        return results.isEmpty() ? null : results.get(0);
    }
}
