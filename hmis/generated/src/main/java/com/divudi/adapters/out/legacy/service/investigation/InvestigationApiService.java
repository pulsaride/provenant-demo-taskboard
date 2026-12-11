package com.divudi.adapters.out.legacy.service.investigation;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import com.divudi.domain.core.data.dto.investigation.InvestigationCreateRequestDTO; import com.divudi.domain.core.data.dto.investigation.InvestigationResponseDTO; import com.divudi.domain.core.data.dto.investigation.InvestigationSearchResultDTO; import com.divudi.domain.core.data.dto.investigation.InvestigationUpdateRequestDTO;
import java.util.*;

import com.divudi.domain.core.data.InvestigationReportType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationCategory;
import com.divudi.core.entity.lab.InvestigationTube;
import com.divudi.core.entity.lab.Machine;
import com.divudi.core.entity.lab.Sample;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationTubeFacade;
import com.divudi.adapters.out.legacy.core.facade.MachineFacade;
import com.divudi.adapters.out.legacy.core.facade.SampleFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InvestigationApiService implements Serializable {

    @Autowired
    @Lazy
    private InvestigationFacade investigationFacade;

    @Autowired
    @Lazy
    private InvestigationCategoryFacade investigationCategoryFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private SampleFacade sampleFacade;

    @Autowired
    @Lazy
    private InvestigationTubeFacade investigationTubeFacade;

    @Autowired
    @Lazy
    private MachineFacade machineFacade;

    public List<InvestigationSearchResultDTO> search(String query, Boolean inactive, int limit) {
        return search(query, inactive, limit, 0);
    }

    // TODO(body: retention_unresolved_type_name)
    public List<InvestigationSearchResultDTO> search(String query, Boolean inactive, int limit, int offset) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for search — see lower::lir's module docs");
    }

    public long count(String query, Boolean inactive) {
        Map<String, Object> m = new HashMap<>();
        String where = buildSearchWhere(m, query, inactive);
        return investigationFacade.findLongByJpql("select count(i) from Investigation i " + where, m);
    }

    private String buildSearchWhere(Map<String, Object> m, String query, Boolean inactive) {
        StringBuilder j = new StringBuilder("where i.retired=false ");
        if (query != null && !query.trim().isEmpty()) {
            j.append("and (lower(i.name) like :q or lower(i.code) like :q or lower(i.printName) like :q) ");
            m.put("q", "%" + query.trim().toLowerCase() + "%");
        }
        if (inactive != null) { j.append("and i.inactive=:inactive "); m.put("inactive", inactive); }
        return j.toString();
    }

    public InvestigationResponseDTO findById(Long id) throws Exception {
        return toResponse(load(id), "Investigation found successfully");
    }

    // TODO(body: retention_unresolved_type_name)
    public InvestigationResponseDTO create(InvestigationCreateRequestDTO req, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public InvestigationResponseDTO update(Long id, InvestigationUpdateRequestDTO req, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public InvestigationResponseDTO setActive(Long id, boolean inactive, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setActive — see lower::lir's module docs");
    }

    private Investigation load(Long id) throws Exception {
        Investigation i = investigationFacade.find(id); if (i == null || i.isRetired()) throw new Exception("Investigation not found with ID: " + id); return i;
    }

    // TODO(body: retention_unresolved_type_name)
    private Category resolveCategory(Long id, String name, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Sample resolveSample(Long id, String name, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveSample — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private InvestigationTube resolveContainer(Long id, String name, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveContainer — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Machine resolveAnalyzer(Long id, String name, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveAnalyzer — see lower::lir's module docs");
    }

    private void validateVatPercentage(Double vatPercentage) throws Exception {
        if (vatPercentage != null && (vatPercentage < 0 || vatPercentage > 100)) {
            throw new Exception("vatPercentage must be between 0 and 100");
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private InvestigationSearchResultDTO toSearch(Investigation i) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private InvestigationResponseDTO toResponse(Investigation i, String m) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toResponse — see lower::lir's module docs");
    }

    private void populateLinks(InvestigationSearchResultDTO dto, Investigation i) {
        if (i.getCategory() != null) {
            dto.setCategoryId(i.getCategory().getId());
            dto.setCategoryName(i.getCategory().getName());
        }
        if (i.getSample() != null) {
            dto.setSampleId(i.getSample().getId());
            dto.setSampleName(i.getSample().getName());
        }
        if (i.getInvestigationTube() != null) {
            dto.setContainerId(i.getInvestigationTube().getId());
            dto.setContainerName(i.getInvestigationTube().getName());
        }
        if (i.getMachine() != null) {
            dto.setAnalyzerId(i.getMachine().getId());
            dto.setAnalyzerName(i.getMachine().getName());
        }
    }
}
