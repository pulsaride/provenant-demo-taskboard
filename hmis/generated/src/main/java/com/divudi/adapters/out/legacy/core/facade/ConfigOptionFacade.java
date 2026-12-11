package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.ConfigOption;
import jakarta.annotation.security.PermitAll;
import jakarta.persistence.EntityManager;
import java.util.List;
import java.util.Map;

@PermitAll
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ConfigOptionFacade extends AbstractFacade<ConfigOption> {

    public ConfigOptionFacade() {
        super(ConfigOption.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    // TODO(body: retention_namespace_token)
    // TODO(annotation: PermitAll)
    public ConfigOption findFirstByJpqlWithLock(String jpql, Map<String, Object> params) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findFirstByJpqlWithLock — see lower::lir's module docs");
    }

    // TODO(annotation: PermitAll)
    public synchronized ConfigOption createOptionIfNotExists(String key, com.divudi.domain.core.data.OptionScope scope, com.divudi.core.entity.Institution institution, com.divudi.core.entity.Department department, com.divudi.core.entity.WebUser webUser, com.divudi.domain.core.data.OptionValueType valueType, String value) {
        StringBuilder jpql = new StringBuilder("SELECT o FROM ConfigOption o WHERE o.retired=false AND o.optionKey=:key AND o.scope=:scope");
        Map<String, Object> params = new java.util.HashMap<>();
        params.put("key", key);
        params.put("scope", scope);
        
        if (institution != null) {
            jpql.append(" AND o.institution = :institution");
            params.put("institution", institution);
        } else {
            jpql.append(" AND o.institution IS NULL");
        }
        if (department != null) {
            jpql.append(" AND o.department = :department");
            params.put("department", department);
        } else {
            jpql.append(" AND o.department IS NULL");
        }
        if (webUser != null) {
            jpql.append(" AND o.webUser = :webUser");
            params.put("webUser", webUser);
        } else {
            jpql.append(" AND o.webUser IS NULL");
        }
        
        ConfigOption existing = findFirstByJpql(jpql.toString(), params);
        if (existing != null) {
            return existing;
        }
        
        ConfigOption newOption = new ConfigOption();
        newOption.setCreatedAt(new java.util.Date());
        newOption.setOptionKey(key);
        newOption.setScope(scope);
        newOption.setInstitution(institution);
        newOption.setDepartment(department);
        newOption.setWebUser(webUser);
        newOption.setValueType(valueType);
        newOption.setOptionValue(value);
        
        try {
            create(newOption);
            return newOption;
        } catch (Exception e) {
            existing = findFirstByJpql(jpql.toString(), params);
            if (existing != null) {
                return existing;
            }
            throw e;
        }
    }
}
