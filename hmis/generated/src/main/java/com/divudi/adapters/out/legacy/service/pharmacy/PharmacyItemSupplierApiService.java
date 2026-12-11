package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.InstitutionType;
import com.divudi.adapters.out.legacy.core.data.dto.pharmacy.BulkItemSupplierResultDto;
import com.divudi.adapters.out.legacy.core.data.dto.pharmacy.ItemSupplierDto;
import com.divudi.domain.core.data.dto.pharmacy.ItemSupplierRequestDto;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.service.AuditService;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PharmacyItemSupplierApiService implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ItemsDistributorsFacade itemsDistributorsFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    public List<ItemSupplierDto> searchLinks(Long supplierId, Long itemId, Integer limit, Integer offset) {
        StringBuilder jpql = new StringBuilder("SELECT id FROM ItemsDistributors id WHERE id.retired = false AND id.item.retired = false");
        Map<String, Object> params = new HashMap<>();

        if (supplierId != null) {
            jpql.append(" AND id.institution.id = :supplierId");
            params.put("supplierId", supplierId);
        }
        if (itemId != null) {
            jpql.append(" AND id.item.id = :itemId");
            params.put("itemId", itemId);
        }
        jpql.append(" ORDER BY id.id DESC");

        int safeLimit = (limit != null && limit > 0) ? Math.min(limit, 500) : 50;
        int safeOffset = (offset != null && offset > 0) ? offset : 0;

        List<ItemsDistributors> list = itemsDistributorsFacade.findByJpqlWithRange(jpql.toString(), params, safeOffset, safeLimit);
        List<ItemSupplierDto> dtos = new ArrayList<>();
        if (list != null) {
            for (ItemsDistributors entity : list) {
                dtos.add(ItemSupplierDto.fromEntity(entity));
            }
        }
        return dtos;
    }

    public ItemSupplierDto getLinkById(Long id) {
        if (id == null) {
            return null;
        }
        ItemsDistributors link = itemsDistributorsFacade.find(id);
        if (link == null) {
            return null;
        }
        return ItemSupplierDto.fromEntity(link);
    }

    public ItemsDistributors findActiveLink(Institution supplier, Item item) {
        if ((supplier == null) || (item == null)) {
            return null;
        }
        String jpql = "SELECT id FROM ItemsDistributors id WHERE id.retired = false AND id.institution = :ins AND id.item = :item";
        Map<String, Object> params = new HashMap<>();
        params.put("ins", supplier);
        params.put("item", item);
        return itemsDistributorsFacade.findFirstByJpql(jpql, params);
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public CreateItemSupplierResult createLink(ItemSupplierRequestDto request, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createLink — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createLink)
    public List<BulkItemSupplierResultDto> createBulk(List<ItemSupplierRequestDto> requests, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBulk — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public RetireItemSupplierResult retireLink(Long id, String retireComments, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireLink — see lower::lir's module docs");
    }

    public static class CreateItemSupplierResult {

        public CreateItemSupplierResult(int status, String message, ItemSupplierDto data, ItemsDistributors entity) {
            this.status = status;
            this.message = message;
            this.data = data;
            this.entity = entity;
        }
        private int status;
        private String message;
        private ItemSupplierDto data;
        private ItemsDistributors entity;

        public int getStatus() {
            return status;
        }

        public String getMessage() {
            return message;
        }

        public ItemSupplierDto getData() {
            return data;
        }

        public ItemsDistributors getEntity() {
            return entity;
        }
    }

    public static class RetireItemSupplierResult {

        public RetireItemSupplierResult(int status, String message, ItemSupplierDto data) {
            this.status = status;
            this.message = message;
            this.data = data;
        }
        private int status;
        private String message;
        private ItemSupplierDto data;

        public int getStatus() {
            return status;
        }

        public String getMessage() {
            return message;
        }

        public ItemSupplierDto getData() {
            return data;
        }
    }
}
