package com.divudi.adapters.out.legacy.service.institution;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.InstitutionType;
import com.divudi.domain.core.data.ItemListingStrategy;
import com.divudi.domain.core.data.dto.bedboard.BedBoardSvgDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentCreateRequestDTO;
import com.divudi.domain.core.data.dto.department.DepartmentPreferenceDTO;
import com.divudi.domain.core.data.dto.department.DepartmentRelationshipUpdateDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentResponseDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentUpdateRequestDTO;
import com.divudi.core.data.dto.search.DepartmentDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.UserPreference;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.UserPreferenceFacade;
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
public class DepartmentApiService implements Serializable {

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private UserPreferenceFacade userPreferenceFacade;

    public List<DepartmentDTO> searchDepartments(String query, DepartmentType type, Long institutionId, Integer limit) throws Exception {
        boolean hasQuery = query != null && !query.trim().isEmpty();

        // At least one filter (query or institutionId) must be provided so we
        // don't return the entire department table. Either alone is sufficient.
        if (!hasQuery && institutionId == null) {
            throw new Exception("Either query or institutionId is required");
        }

        Map<String, Object> params = new HashMap<>();

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT new com.divudi.core.data.dto.search.DepartmentDTO(")
            .append("d.id, d.name, d.code) ")
            .append("FROM Department d ")
            .append("WHERE d.retired = false ");

        if (hasQuery) {
            jpql.append("AND (upper(d.name) LIKE :query OR upper(d.code) LIKE :query) ");
            params.put("query", "%" + query.toUpperCase() + "%");
        }

        // Add type filter if provided
        if (type != null) {
            jpql.append("AND d.departmentType = :type ");
            params.put("type", type);
        }

        // Add institution filter if provided
        if (institutionId != null) {
            jpql.append("AND d.institution.id = :institutionId ");
            params.put("institutionId", institutionId);
        }

        jpql.append("ORDER BY d.name");

        int resultLimit = (limit != null && limit > 0 && limit <= 100) ? limit : 20;

        @SuppressWarnings("unchecked")
        List<DepartmentDTO> results = (List<DepartmentDTO>) departmentFacade.findLightsByJpql(
            jpql.toString(), params, TemporalType.TIMESTAMP, resultLimit);

        return results;
    }

    public DepartmentResponseDTO findDepartmentById(Long id) throws Exception {
        if (id == null) {
            throw new Exception("Department ID is required");
        }

        Department department = departmentFacade.find(id);
        if (department == null) {
            throw new Exception("Department not found with ID: " + id);
        }

        return buildDepartmentResponseDTO(department, "Department found successfully");
    }

    public DepartmentResponseDTO createDepartment(DepartmentCreateRequestDTO request, WebUser user) throws Exception {
        validateCreateRequest(request);

        if (user == null) {
            throw new Exception("User is required for creating department");
        }

        // Load and validate institution
        Institution institution = loadAndValidateInstitution(request.getInstitutionId());

        // Create new department entity
        Department department = new Department();
        department.setName(request.getName());

        // Generate code if not provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            department.setCode(request.getCode());
        } else {
            department.setCode(CommonFunctions.nameToCode(request.getName()));
        }

        department.setDepartmentType(request.getDepartmentType());
        department.setInstitution(institution);
        department.setDescription(request.getDescription());
        department.setPrintingName(request.getPrintingName());
        department.setAddress(request.getAddress());
        department.setTelephone1(request.getTelephone1());
        department.setTelephone2(request.getTelephone2());
        department.setFax(request.getFax());
        department.setEmail(request.getEmail());

        // Bed-board SVG fields (issue #21592) — stored verbatim; sanitised at
        // render time by BedBoardController.sanitizeSvg().
        if (request.getSvgParentView() != null) {
            department.setSvgParentView(request.getSvgParentView());
        }
        if (request.getSvgChildView() != null) {
            department.setSvgChildView(request.getSvgChildView());
        }

        // Set site if provided
        if (request.getSiteId() != null) {
            Institution site = loadAndValidateSite(request.getSiteId());
            department.setSite(site);
        }

        // Set super department if provided
        if (request.getSuperDepartmentId() != null) {
            Department superDepartment = loadAndValidateDepartment(request.getSuperDepartmentId());
            department.setSuperDepartment(superDepartment);
        }

        // Set margins if provided
        if (request.getMargin() != null) {
            department.setMargin(request.getMargin());
        }

        if (request.getPharmacyMarginFromPurchaseRate() != null) {
            department.setPharmacyMarginFromPurchaseRate(request.getPharmacyMarginFromPurchaseRate());
        }

        // Set audit fields
        department.setCreater(user);
        department.setCreatedAt(Calendar.getInstance().getTime());
        department.setRetired(false);

        // Save department and flush so the IDENTITY-generated id is populated
        // before we build the response DTO (issue #20276)
        departmentFacade.createAndFlush(department);

        return buildDepartmentResponseDTO(department, "Department created successfully");
    }

    public DepartmentResponseDTO updateDepartment(Long id, DepartmentUpdateRequestDTO request, WebUser user) throws Exception {
        if (id == null) {
            throw new Exception("Department ID is required");
        }

        if (request == null || !request.isValid()) {
            throw new Exception("Valid update request is required");
        }

        if (user == null) {
            throw new Exception("User is required for updating department");
        }

        Department department = loadAndValidateDepartment(id);

        // Update fields only if provided
        if (request.getName() != null && !request.getName().trim().isEmpty()) {
            department.setName(request.getName());
        }

        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            department.setCode(request.getCode());
        }

        if (request.getDepartmentType() != null) {
            department.setDepartmentType(request.getDepartmentType());
        }

        if (request.getDescription() != null) {
            department.setDescription(request.getDescription());
        }

        if (request.getPrintingName() != null) {
            department.setPrintingName(request.getPrintingName());
        }

        if (request.getAddress() != null) {
            department.setAddress(request.getAddress());
        }

        if (request.getTelephone1() != null) {
            department.setTelephone1(request.getTelephone1());
        }

        if (request.getTelephone2() != null) {
            department.setTelephone2(request.getTelephone2());
        }

        if (request.getFax() != null) {
            department.setFax(request.getFax());
        }

        if (request.getEmail() != null) {
            department.setEmail(request.getEmail());
        }

        if (request.getMargin() != null) {
            department.setMargin(request.getMargin());
        }

        if (request.getPharmacyMarginFromPurchaseRate() != null) {
            department.setPharmacyMarginFromPurchaseRate(request.getPharmacyMarginFromPurchaseRate());
        }

        // Bed-board SVG fields (issue #21592) — stored verbatim.
        if (request.getSvgParentView() != null) {
            department.setSvgParentView(request.getSvgParentView());
        }
        if (request.getSvgChildView() != null) {
            department.setSvgChildView(request.getSvgChildView());
        }

        // Save updated department and flush so response reflects persisted state
        departmentFacade.editAndFlush(department);

        return buildDepartmentResponseDTO(department, "Department updated successfully");
    }

    public DepartmentResponseDTO retireDepartment(Long id, String retireComments, WebUser user) throws Exception {
        if (id == null) {
            throw new Exception("Department ID is required");
        }

        if (user == null) {
            throw new Exception("User is required for retiring department");
        }

        Department department = loadAndValidateDepartment(id);

        if (department.isRetired()) {
            throw new Exception("Department is already retired");
        }

        // Set retire fields
        department.setRetired(true);
        department.setRetirer(user);
        department.setRetiredAt(Calendar.getInstance().getTime());
        department.setRetireComments(retireComments);

        // Save retired department and flush so response reflects persisted state
        departmentFacade.editAndFlush(department);

        return buildDepartmentResponseDTO(department, "Department retired successfully");
    }

    public DepartmentResponseDTO changeDepartmentRelationships(DepartmentRelationshipUpdateDTO request, WebUser user) throws Exception {
        if (request == null || !request.isValid()) {
            throw new Exception("Valid relationship update request is required");
        }

        if (user == null) {
            throw new Exception("User is required for updating department relationships");
        }

        Department department = loadAndValidateDepartment(request.getDepartmentId());

        // Update institution if provided
        if (request.getInstitutionId() != null) {
            Institution institution = loadAndValidateInstitution(request.getInstitutionId());
            department.setInstitution(institution);
        }

        // Update site if provided
        if (request.getSiteId() != null) {
            Institution site = loadAndValidateSite(request.getSiteId());
            department.setSite(site);
        }

        // Update super department if provided
        if (request.getSuperDepartmentId() != null) {
            Department superDepartment = loadAndValidateDepartment(request.getSuperDepartmentId());

            // Prevent circular reference (direct and transitive)
            if (superDepartment.getId().equals(department.getId())) {
                throw new Exception("Department cannot be its own super department");
            }

            // Walk the ancestor chain to detect circular hierarchy
            Department ancestor = superDepartment.getSuperDepartment();
            while (ancestor != null) {
                if (ancestor.getId().equals(department.getId())) {
                    throw new Exception("Circular department hierarchy detected");
                }
                ancestor = ancestor.getSuperDepartment();
            }

            department.setSuperDepartment(superDepartment);
        }

        // Save updated department and flush so response reflects persisted state
        departmentFacade.editAndFlush(department);

        return buildDepartmentResponseDTO(department, "Department relationships updated successfully");
    }

    public DepartmentPreferenceDTO getDepartmentPreferences(Long id) throws Exception {
        Department department = loadAndValidateDepartment(id);

        UserPreference preference = findDepartmentPreference(department);
        boolean exists = preference != null;
        if (!exists) {
            // Transient instance so the getters supply the entity defaults
            // without persisting anything.
            preference = new UserPreference();
        }

        return buildDepartmentPreferenceDTO(department, preference, exists);
    }

    public DepartmentPreferenceDTO updateDepartmentPreferences(Long id, DepartmentPreferenceDTO request, WebUser user) throws Exception {
        if (request == null) {
            throw new Exception("Request body is required");
        }
        if (user == null) {
            throw new Exception("User is required for updating department preferences");
        }

        Department department = loadAndValidateDepartment(id);

        UserPreference preference = findDepartmentPreference(department);
        boolean creating = preference == null;
        if (creating) {
            preference = new UserPreference();
            preference.setDepartment(department);
            // Leave institution null: SessionController's institution-preference
            // fallback query (`where p.institution=:ins`) does not exclude
            // department-scoped rows, so setting institution here would let this
            // department preference shadow the real institution-wide preference
            // for every other department in the same institution. This matches
            // the admin department-preference UI flow.
        }

        // Partial update: apply only the strategy fields supplied in the body.
        if (request.getOpdItemListingStrategy() != null) {
            preference.setOpdItemListingStrategy(parseItemListingStrategy(request.getOpdItemListingStrategy(), "opdItemListingStrategy"));
        }
        if (request.getCcItemListingStrategy() != null) {
            preference.setCcItemListingStrategy(parseItemListingStrategy(request.getCcItemListingStrategy(), "ccItemListingStrategy"));
        }
        if (request.getInwardItemListingStrategy() != null) {
            preference.setInwardItemListingStrategy(parseItemListingStrategy(request.getInwardItemListingStrategy(), "inwardItemListingStrategy"));
        }

        if (creating) {
            userPreferenceFacade.createAndFlush(preference);
        } else {
            userPreferenceFacade.editAndFlush(preference);
        }

        return buildDepartmentPreferenceDTO(department, preference, true);
    }

    private UserPreference findDepartmentPreference(Department department) {
        Map<String, Object> params = new HashMap<>();
        params.put("dep", department);
        return userPreferenceFacade.findFirstByJpql("select p from UserPreference p where p.department=:dep order by p.id desc", params);
    }

    private ItemListingStrategy parseItemListingStrategy(String value, String fieldName) throws Exception {
        try {
            return ItemListingStrategy.valueOf(value.trim());
        } catch (IllegalArgumentException e) {
            throw new Exception("Invalid " + fieldName + " value: " + value);
        }
    }

    private DepartmentPreferenceDTO buildDepartmentPreferenceDTO(Department department, UserPreference preference, boolean exists) {
        DepartmentPreferenceDTO dto = new DepartmentPreferenceDTO();
        dto.setId(preference.getId());
        dto.setDepartmentId(department.getId());
        dto.setDepartmentName(department.getName());
        dto.setPreferenceExists(exists);
        dto.setOpdItemListingStrategy(preference.getOpdItemListingStrategy().name());
        dto.setCcItemListingStrategy(preference.getCcItemListingStrategy().name());
        dto.setInwardItemListingStrategy(preference.getInwardItemListingStrategy().name());
        return dto;
    }

    private void validateCreateRequest(DepartmentCreateRequestDTO request) throws Exception {
        if (request == null || !request.isValid()) {
            throw new Exception("Valid create request is required");
        }

        // Check for duplicate name within same institution
        if (isDuplicateName(request.getName(), request.getInstitutionId(), null)) {
            throw new Exception("Department with name '" + request.getName() + "' already exists in this institution");
        }

        // Check for duplicate code if provided
        if (request.getCode() != null && !request.getCode().trim().isEmpty()) {
            if (isDuplicateCode(request.getCode(), request.getInstitutionId(), null)) {
                throw new Exception("Department with code '" + request.getCode() + "' already exists in this institution");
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
        if (site.isRetired()) {
            throw new Exception("Site is retired");
        }
        if (site.getInstitutionType() == null || site.getInstitutionType() != InstitutionType.Site) {
            throw new Exception("Institution is not a Site");
        }
        return site;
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

    private boolean isDuplicateName(String name, Long institutionId, Long excludeId) {
        Map<String, Object> params = new HashMap<>();
        params.put("name", name.trim());
        params.put("institutionId", institutionId);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(d) FROM Department d ")
            .append("WHERE d.retired = false ")
            .append("AND d.name = :name ")
            .append("AND d.institution.id = :institutionId ");

        if (excludeId != null) {
            jpql.append("AND d.id != :excludeId ");
            params.put("excludeId", excludeId);
        }

        Long count = departmentFacade.countByJpql(jpql.toString(), params);
        return count != null && count > 0;
    }

    private boolean isDuplicateCode(String code, Long institutionId, Long excludeId) {
        Map<String, Object> params = new HashMap<>();
        params.put("code", code.trim());
        params.put("institutionId", institutionId);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT COUNT(d) FROM Department d ")
            .append("WHERE d.retired = false ")
            .append("AND d.code = :code ")
            .append("AND d.institution.id = :institutionId ");

        if (excludeId != null) {
            jpql.append("AND d.id != :excludeId ");
            params.put("excludeId", excludeId);
        }

        Long count = departmentFacade.countByJpql(jpql.toString(), params);
        return count != null && count > 0;
    }

    private DepartmentResponseDTO buildDepartmentResponseDTO(Department department, String message) {
        DepartmentResponseDTO response = new DepartmentResponseDTO();
        response.setId(department.getId());
        response.setName(department.getName());
        response.setCode(department.getCode());
        response.setDepartmentType(department.getDepartmentType());
        response.setDescription(department.getDescription());
        response.setPrintingName(department.getPrintingName());
        response.setAddress(department.getAddress());
        response.setTelephone1(department.getTelephone1());
        response.setTelephone2(department.getTelephone2());
        response.setFax(department.getFax());
        response.setEmail(department.getEmail());
        response.setMargin(department.getMargin());
        response.setPharmacyMarginFromPurchaseRate(department.getPharmacyMarginFromPurchaseRate());
        response.setActive(!department.isRetired());
        response.setCreatedAt(department.getCreatedAt());
        // Bed-board SVG fields (issue #21592) — returned verbatim.
        response.setSvgParentView(department.getSvgParentView());
        response.setSvgChildView(department.getSvgChildView());

        // Set institution details
        if (department.getInstitution() != null) {
            response.setInstitutionId(department.getInstitution().getId());
            response.setInstitutionName(department.getInstitution().getName());
        }

        // Set site details if exists
        if (department.getSite() != null) {
            response.setSiteId(department.getSite().getId());
            response.setSiteName(department.getSite().getName());
        }

        // Set super department details if exists
        if (department.getSuperDepartment() != null) {
            response.setSuperDepartmentId(department.getSuperDepartment().getId());
            response.setSuperDepartmentName(department.getSuperDepartment().getName());
        }

        response.setMessage(message);
        return response;
    }

    public BedBoardSvgDTO getDepartmentSvg(Long id) throws Exception {
        Department department = loadAndValidateDepartment(id);
        return new BedBoardSvgDTO(department.getId(), department.getName(), department.getSvgParentView(), department.getSvgChildView());
    }

    public BedBoardSvgDTO updateDepartmentSvg(Long id, BedBoardSvgDTO request, WebUser user) throws Exception {
        if (request == null) {
            throw new Exception("Request body is required");
        }
        if (user == null) {
            throw new Exception("User is required for updating department SVG");
        }
        Department department = loadAndValidateDepartment(id);
        if (request.getSvgParentView() != null) {
            department.setSvgParentView(request.getSvgParentView());
        }
        if (request.getSvgChildView() != null) {
            department.setSvgChildView(request.getSvgChildView());
        }
        departmentFacade.editAndFlush(department);
        return new BedBoardSvgDTO(department.getId(), department.getName(),
                department.getSvgParentView(), department.getSvgChildView());
    }
}
