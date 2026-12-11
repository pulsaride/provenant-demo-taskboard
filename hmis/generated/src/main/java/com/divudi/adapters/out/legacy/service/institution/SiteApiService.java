package com.divudi.adapters.out.legacy.service.institution;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.InstitutionType;
import com.divudi.domain.core.data.dto.bedboard.BedBoardSvgDTO;
import com.divudi.core.data.dto.search.SiteDTO;
import com.divudi.domain.core.data.dto.site.SiteCreateRequestDTO;
import com.divudi.domain.core.data.dto.site.SiteResponseDTO;
import com.divudi.domain.core.data.dto.site.SiteUpdateRequestDTO;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class SiteApiService implements Serializable {

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    public List<SiteDTO> searchSites(String query, Integer limit) throws Exception {
        if (query == null || query.trim().isEmpty()) {
            throw new Exception("Site search query is required");
        }

        Map<String, Object> params = new HashMap<>();
        params.put("query", "%" + query.toUpperCase() + "%");
        params.put("type", InstitutionType.Site);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT new com.divudi.core.data.dto.search.SiteDTO(")
            .append("i.id, i.name, i.code, i.address) ")
            .append("FROM Institution i ")
            .append("WHERE i.retired = false ")
            .append("AND i.institutionType = :type ")
            .append("AND (upper(i.name) LIKE :query OR upper(i.code) LIKE :query) ")
            .append("ORDER BY i.name");

        int resultLimit = (limit != null && limit > 0 && limit <= 100) ? limit : 20;

        @SuppressWarnings("unchecked")
        List<SiteDTO> results = (List<SiteDTO>) institutionFacade.findLightsByJpql(
            jpql.toString(), params, TemporalType.TIMESTAMP, resultLimit);

        return results;
    }

    public SiteResponseDTO findSiteById(Long id) throws Exception {
        if (id == null) {
            throw new Exception("Site ID is required");
        }

        Institution site = institutionFacade.find(id);
        if (site == null) {
            throw new Exception("Site not found with ID: " + id);
        }

        if (site.getInstitutionType() != InstitutionType.Site) {
            throw new Exception("Institution is not a site");
        }

        return buildSiteResponseDTO(site, "Site found successfully");
    }

    public SiteResponseDTO createSite(SiteCreateRequestDTO request, WebUser user) throws Exception {
        validateCreateRequest(request);

        if (user == null) {
            throw new Exception("User is required for creating site");
        }

        // Create new institution entity with type Site
        Institution site = new Institution();
        site.setName(request.getName());

        // Generate code if not provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            site.setCode(request.getCode());
        } else {
            site.setCode(CommonFunctions.nameToCode(request.getName()));
        }

        // Set institution type to Site
        site.setInstitutionType(InstitutionType.Site);

        site.setAddress(request.getAddress());
        site.setPhone(request.getPhone());
        site.setMobile(request.getMobile());
        site.setEmail(request.getEmail());
        site.setFax(request.getFax());

        // Bed-board SVG fields (issue #21592) — stored verbatim; sanitised at
        // render time by BedBoardController.sanitizeSvg().
        if (request.getSvgParentView() != null) {
            site.setSvgParentView(request.getSvgParentView());
        }
        if (request.getSvgChildView() != null) {
            site.setSvgChildView(request.getSvgChildView());
        }

        // Set parent institution if provided
        if (request.getParentInstitutionId() != null) {
            Institution parentInstitution = loadAndValidateInstitution(request.getParentInstitutionId());
            site.setInstitution(parentInstitution);
        }

        // Set audit fields
        site.setCreater(user);
        site.setCreatedAt(Calendar.getInstance().getTime());
        site.setRetired(false);

        // Save site
        institutionFacade.create(site);

        return buildSiteResponseDTO(site, "Site created successfully");
    }

    // TODO(body: retention_calls_stubbed_member:edit)
    public SiteResponseDTO updateSite(Long id, SiteUpdateRequestDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSite — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:edit)
    public SiteResponseDTO retireSite(Long id, String retireComments, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireSite — see lower::lir's module docs");
    }

    private void validateCreateRequest(SiteCreateRequestDTO request) throws Exception {
        if (request == null || !request.isValid()) {
            throw new Exception("Valid create request is required");
        }

        // Check for duplicate name among sites
        if (isDuplicateName(request.getName(), null)) {
            throw new Exception("Site with name '" + request.getName() + "' already exists");
        }

        // Check for duplicate code if provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            if (isDuplicateCode(request.getCode(), null)) {
                throw new Exception("Site with code '" + request.getCode() + "' already exists");
            }
        }
    }

    private Institution loadAndValidateInstitution(Long institutionId) throws Exception {
        Institution institution = institutionFacade.find(institutionId);
        if (institution == null) {
            throw new Exception("Institution not found with ID: " + institutionId);
        }
        if (institution.isRetired()) {
            throw new Exception("Institution is retired");
        }
        return institution;
    }

    private Institution loadAndValidateSite(Long siteId) throws Exception {
        Institution site = institutionFacade.find(siteId);
        if (site == null) {
            throw new Exception("Site not found with ID: " + siteId);
        }
        if (site.getInstitutionType() != InstitutionType.Site) {
            throw new Exception("Institution is not a site");
        }
        if (site.isRetired()) {
            throw new Exception("Site is retired");
        }
        return site;
    }

    private boolean isDuplicateName(String name, Long excludeId) {
        Map<String, Object> params = new HashMap<>();
        params.put("name", name.trim());
        params.put("type", InstitutionType.Site);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(i) FROM Institution i ")
            .append("WHERE i.retired = false ")
            .append("AND i.institutionType = :type ")
            .append("AND i.name = :name ");

        if (excludeId != null) {
            jpql.append("AND i.id != :excludeId ");
            params.put("excludeId", excludeId);
        }

        Long count = institutionFacade.countByJpql(jpql.toString(), params);
        return count != null && count > 0;
    }

    private boolean isDuplicateCode(String code, Long excludeId) {
        Map<String, Object> params = new HashMap<>();
        params.put("code", code.trim());
        params.put("type", InstitutionType.Site);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(i) FROM Institution i ")
            .append("WHERE i.retired = false ")
            .append("AND i.institutionType = :type ")
            .append("AND i.code = :code ");

        if (excludeId != null) {
            jpql.append("AND i.id != :excludeId ");
            params.put("excludeId", excludeId);
        }

        Long count = institutionFacade.countByJpql(jpql.toString(), params);
        return count != null && count > 0;
    }

    private SiteResponseDTO buildSiteResponseDTO(Institution site, String message) {
        SiteResponseDTO response = new SiteResponseDTO();
        response.setId(site.getId());
        response.setName(site.getName());
        response.setCode(site.getCode());
        response.setAddress(site.getAddress());
        response.setPhone(site.getPhone());
        response.setMobile(site.getMobile());
        response.setEmail(site.getEmail());
        response.setFax(site.getFax());
        response.setActive(!site.isRetired());
        response.setCreatedAt(site.getCreatedAt());
        // Bed-board SVG fields (issue #21592) — returned verbatim.
        response.setSvgParentView(site.getSvgParentView());
        response.setSvgChildView(site.getSvgChildView());

        // Set parent institution details if exists
        if (site.getInstitution() != null) {
            response.setParentInstitutionId(site.getInstitution().getId());
            response.setParentInstitutionName(site.getInstitution().getName());
        }

        response.setMessage(message);
        return response;
    }

    public BedBoardSvgDTO getSiteSvg(Long id) throws Exception {
        if (id == null) {
            throw new Exception("Site ID is required");
        }
        Institution site = loadAndValidateSite(id);
        return new BedBoardSvgDTO(site.getId(), site.getName(),
                site.getSvgParentView(), site.getSvgChildView());
    }

    // TODO(body: retention_calls_stubbed_member:edit)
    public BedBoardSvgDTO updateSiteSvg(Long id, BedBoardSvgDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSiteSvg — see lower::lir's module docs");
    }
}
