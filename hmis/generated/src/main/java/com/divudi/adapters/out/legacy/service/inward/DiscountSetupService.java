package com.divudi.adapters.out.legacy.service.inward;

import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.InwardService;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.divudi.adapters.out.legacy.service.service.ServiceApiService;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@org.springframework.stereotype.Service
@Transactional(propagation = Propagation.REQUIRED)
public class DiscountSetupService {

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private FeeFacade feeFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private ServiceApiService serviceApiService;

    private static final String LEGACY_CATEGORY_WHERE = " where i.retired = false and i.category is null and i.investigationCategory is not null";

    public long countInvestigationsUsingLegacyCategory() {
        return itemFacade.findLongByJpql("select count(i) from Investigation i" + LEGACY_CATEGORY_WHERE, new HashMap<>());
    }

    public int copyLegacyInvestigationCategories(WebUser user) {
        long before = countInvestigationsUsingLegacyCategory();
        int updated = itemFacade.updateByJpql("update Investigation i set i.category = i.investigationCategory" + LEGACY_CATEGORY_WHERE, new HashMap<>());
        Map<String, Object> after = new LinkedHashMap<>();
        after.put("investigationsFound", before);
        after.put("investigationsUpdated", updated);
        auditService.logAudit(null, after, user, "Investigation", "Copy Legacy Investigation Category");
        return updated;
    }

    public Map<String, Long> countDiscountNotAllowed(List<ItemScope> scopes) {
        Map<String, Object> p = typeParams(scopes);
        long items = itemFacade.findLongByJpql("select count(i) from Item i where i.retired = false" + " and type(i) in :types and (i.discountAllowed is null or i.discountAllowed = false)", p);
        long fees = feeFacade.findLongByJpql("select count(f) from ItemFee f where f.retired = false" + " and f.discountAllowed = false and type(f.item) in :types", p);
        Map<String, Long> m = new LinkedHashMap<>();
        m.put("itemsNotAllowed", items);
        m.put("feesNotAllowed", fees);
        return m;
    }

    // TODO(body: retention_calls_stubbed_member:bulkUpdateItemDiscountAllowed)
    public Map<String, Integer> allowDiscounts(List<ItemScope> scopes, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for allowDiscounts — see lower::lir's module docs");
    }

    private int countOf(Map<String, Object> r) {
        Object o = r == null ? null : r.get("count");
        return o instanceof Number ? ((Number) o).intValue() : 0;
    }

    private Map<String, Object> typeParams(List<ItemScope> scopes) {
        if (scopes == null || scopes.isEmpty()) {
            throw new IllegalArgumentException("At least one scope is required");
        }
        List<Class<? extends Item>> types = new ArrayList<>();
        for (ItemScope s : scopes) {
            types.add(s.getType());
        }
        Map<String, Object> p = new HashMap<>();
        p.put("types", types);
        return p;
    }

    public enum ItemScope {
        INVESTIGATION(Investigation.class, "Investigation"),
        SERVICE(Service.class, "Service"),
        INWARD_SERVICE(InwardService.class, "InwardService"),
        ;

        private ItemScope(Class<? extends Item> type, String itemTypeName) {
            this.type = type;
            this.itemTypeName = itemTypeName;
        }
        private final Class<? extends Item> type;
        private final String itemTypeName;

        public Class<? extends Item> getType() {
            return type;
        }

        public String getItemTypeName() {
            return itemTypeName;
        }
    }
}
