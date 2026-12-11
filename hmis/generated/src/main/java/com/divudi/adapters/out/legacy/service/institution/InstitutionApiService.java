package com.divudi.adapters.out.legacy.service.institution;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.InstitutionType;
import com.divudi.domain.core.data.dto.bedboard.BedBoardSvgDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionCreateRequestDTO;
import com.divudi.domain.core.data.dto.institution.InstitutionRelationshipUpdateDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionResponseDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionUpdateRequestDTO;
import com.divudi.core.data.dto.search.InstitutionDTO;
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
public class InstitutionApiService implements Serializable {

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    public List<InstitutionDTO> searchInstitutions(String query, InstitutionType type, Integer limit) throws Exception {
        if (query == null || query.trim().isEmpty()) {
            throw new Exception("Institution search query is required");
        }

        Map<String, Object> params = new HashMap<>();
        params.put("query", "%" + query.toUpperCase() + "%");

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT new com.divudi.core.data.dto.search.InstitutionDTO(")
            .append("i.id, i.name, i.code, i.institutionType, i.address, i.phone, i.email) ")
            .append("FROM Institution i ")
            .append("WHERE i.retired = false ")
            .append("AND (upper(i.name) LIKE :query OR upper(i.code) LIKE :query) ");

        // Add type filter if provided
        if (type != null) {
            jpql.append("AND i.institutionType = :type ");
            params.put("type", type);
        }

        jpql.append("ORDER BY i.name");

        int resultLimit = (limit != null && limit > 0 && limit <= 100) ? limit : 20;

        @SuppressWarnings("unchecked")
        List<InstitutionDTO> results = (List<InstitutionDTO>) institutionFacade.findLightsByJpql(
            jpql.toString(), params, TemporalType.TIMESTAMP, resultLimit);

        return results;
    }

    public InstitutionResponseDTO findInstitutionById(Long id) throws Exception {
        if (id == null) {
            throw new Exception("Institution ID is required");
        }

        Institution institution = institutionFacade.find(id);
        if (institution == null) {
            throw new Exception("Institution not found with ID: " + id);
        }

        return buildInstitutionResponseDTO(institution, "Institution found successfully");
    }

    public InstitutionResponseDTO createInstitution(InstitutionCreateRequestDTO request, WebUser user) throws Exception {
        validateCreateRequest(request);

        if (user == null) {
            throw new Exception("User is required for creating institution");
        }

        // Create new institution entity
        Institution institution = new Institution();
        institution.setName(request.getName());

        // Generate code if not provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            institution.setCode(request.getCode());
        } else {
            institution.setCode(CommonFunctions.nameToCode(request.getName()));
        }

        institution.setInstitutionType(request.getInstitutionType());
        institution.setAddress(request.getAddress());
        institution.setPhone(request.getPhone());
        institution.setMobile(request.getMobile());
        institution.setEmail(request.getEmail());
        institution.setFax(request.getFax());
        institution.setWeb(request.getWeb());
        institution.setContactPersonName(request.getContactPersonName());
        institution.setOwnerName(request.getOwnerName());
        institution.setOwnerEmail(request.getOwnerEmail());

        // Bed-board SVG fields (issue #21592) — stored verbatim; sanitised at
        // render time by BedBoardController.sanitizeSvg().
        if (request.getSvgParentView() != null) {
            institution.setSvgParentView(request.getSvgParentView());
        }
        if (request.getSvgChildView() != null) {
            institution.setSvgChildView(request.getSvgChildView());
        }

        // Set parent institution if provided
        if (request.getParentInstitutionId() != null) {
            Institution parentInstitution = loadAndValidateInstitution(request.getParentInstitutionId());
            institution.setInstitution(parentInstitution);
        }

        // Set audit fields
        institution.setCreater(user);
        institution.setCreatedAt(Calendar.getInstance().getTime());
        institution.setRetired(false);

        // Save institution and flush so the IDENTITY-generated id is populated
        // before we build the response DTO (issue #20276)
        institutionFacade.createAndFlush(institution);

        return buildInstitutionResponseDTO(institution, "Institution created successfully");
    }

    // TODO(body: retention_calls_stubbed_member:editAndFlush)
    public InstitutionResponseDTO updateInstitution(Long id, InstitutionUpdateRequestDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateInstitution — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:editAndFlush)
    public InstitutionResponseDTO retireInstitution(Long id, String retireComments, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireInstitution — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:editAndFlush)
    public InstitutionResponseDTO changeParentInstitution(InstitutionRelationshipUpdateDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeParentInstitution — see lower::lir's module docs");
    }

    private void validateCreateRequest(InstitutionCreateRequestDTO request) throws Exception {
        if (request == null || !request.isValid()) {
            throw new Exception("Valid create request is required");
        }

        // Check for duplicate name
        if (isDuplicateName(request.getName(), null)) {
            throw new Exception("Institution with name '" + request.getName() + "' already exists");
        }

        // Check for duplicate code if provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            if (isDuplicateCode(request.getCode(), null)) {
                throw new Exception("Institution with code '" + request.getCode() + "' already exists");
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

    private boolean wouldCreateCycle(Institution institution, Institution newParent) {
        if (institution == null || newParent == null) {
            return false;
        }

        Institution current = newParent;
        while (current != null) {
            if (current.getId().equals(institution.getId())) {
                return true;
            }
            current = current.getInstitution();
        }

        return false;
    }

    private boolean isDuplicateName(String name, Long excludeId) {
        Map<String, Object> params = new HashMap<>();
        params.put("name", name.trim());

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(i) FROM Institution i ")
            .append("WHERE i.retired = false ")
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

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(i) FROM Institution i ")
            .append("WHERE i.retired = false ")
            .append("AND i.code = :code ");

        if (excludeId != null) {
            jpql.append("AND i.id != :excludeId ");
            params.put("excludeId", excludeId);
        }

        Long count = institutionFacade.countByJpql(jpql.toString(), params);
        return count != null && count > 0;
    }

    private InstitutionResponseDTO buildInstitutionResponseDTO(Institution institution, String message) {
        InstitutionResponseDTO response = new InstitutionResponseDTO();
        response.setId(institution.getId());
        response.setName(institution.getName());
        response.setCode(institution.getCode());
        response.setInstitutionType(institution.getInstitutionType());
        response.setAddress(institution.getAddress());
        response.setPhone(institution.getPhone());
        response.setMobile(institution.getMobile());
        response.setEmail(institution.getEmail());
        response.setFax(institution.getFax());
        response.setWeb(institution.getWeb());
        response.setContactPersonName(institution.getContactPersonName());
        response.setOwnerName(institution.getOwnerName());
        response.setOwnerEmail(institution.getOwnerEmail());
        response.setActive(!institution.isRetired());
        response.setCreatedAt(institution.getCreatedAt());
        // Bed-board SVG fields (issue #21592) — returned verbatim.
        response.setSvgParentView(institution.getSvgParentView());
        response.setSvgChildView(institution.getSvgChildView());

        // Set parent institution details if exists
        if (institution.getInstitution() != null) {
            response.setParentInstitutionId(institution.getInstitution().getId());
            response.setParentInstitutionName(institution.getInstitution().getName());
        }

        response.setMessage(message);
        return response;
    }

    public BedBoardSvgDTO getInstitutionSvg(Long id) throws Exception {
        if (id == null) {
            throw new Exception("Institution ID is required");
        }
        Institution institution = loadAndValidateInstitution(id);
        return new BedBoardSvgDTO(institution.getId(), institution.getName(),
                institution.getSvgParentView(), institution.getSvgChildView());
    }

    // TODO(body: retention_calls_stubbed_member:editAndFlush)
    public BedBoardSvgDTO updateInstitutionSvg(Long id, BedBoardSvgDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateInstitutionSvg — see lower::lir's module docs");
    }
}
