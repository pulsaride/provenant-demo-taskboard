package com.divudi.adapters.out.legacy.ws.institution;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.dto.bedboard.BedBoardSvgDTO;
import com.divudi.core.data.dto.config.DepartmentConfigDTO;
import com.divudi.domain.core.data.dto.config.DepartmentConfigUpdateDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentCreateRequestDTO;
import com.divudi.domain.core.data.dto.department.DepartmentPreferenceDTO;
import com.divudi.domain.core.data.dto.department.DepartmentRelationshipUpdateDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentResponseDTO;
import com.divudi.adapters.out.legacy.core.data.dto.department.DepartmentUpdateRequestDTO;
import com.divudi.core.data.dto.search.DepartmentDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.institution.ConfigOptionApiService;
import com.divudi.adapters.out.legacy.service.institution.DepartmentApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "departments")
@Component
@RequestScope
public class DepartmentApi {

    public DepartmentApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private DepartmentApiService departmentService;

    @Inject
    private ConfigOptionApiService configOptionService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchDepartments() {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            // Get query parameters
            String query = uriInfo.getQueryParameters().getFirst("query");
            String typeStr = uriInfo.getQueryParameters().getFirst("type");
            String institutionIdStr = uriInfo.getQueryParameters().getFirst("institutionId");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            // Parse department type if provided
            DepartmentType type = null;
            if (typeStr != null && !typeStr.trim().isEmpty()) {
                try {
                    type = DepartmentType.valueOf(typeStr.trim());
                } catch (IllegalArgumentException e) {
                    return errorResponse("Invalid department type: " + typeStr, 400);
                }
            }

            // Parse institution ID if provided
            Long institutionId = null;
            if (institutionIdStr != null && !institutionIdStr.trim().isEmpty()) {
                try {
                    institutionId = Long.parseLong(institutionIdStr.trim());
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid institution ID format", 400);
                }
            }

            // Either query or institutionId must be provided so we don't list
            // the entire department table (issue #20276)
            if ((query == null || query.trim().isEmpty()) && institutionId == null) {
                return errorResponse("Either query or institutionId is required", 400);
            }

            // Parse limit if provided
            Integer limit = null;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    limit = Integer.parseInt(limitStr.trim());
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            // Perform search
            String trimmedQuery = (query != null) ? query.trim() : null;
            List<DepartmentDTO> results = departmentService.searchDepartments(trimmedQuery, type, institutionId, limit);

            return successResponse(results);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getDepartmentById(Long id) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Get department
            DepartmentResponseDTO result = departmentService.findDepartmentById(id);

            return successResponse(result);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createDepartment(String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            // Parse request body
            DepartmentCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, DepartmentCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Create department
            DepartmentResponseDTO response = departmentService.createDepartment(request, user);
            return successResponse(response);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateDepartment(Long id, String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Parse request body
            DepartmentUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, DepartmentUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Validate path id against payload id if present
            if (request.getId() != null && !request.getId().equals(id)) {
                return errorResponse("Path id and payload id mismatch", 400);
            }

            // Set id from path parameter
            request.setId(id);

            // Update department
            DepartmentResponseDTO response = departmentService.updateDepartment(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireDepartment(Long id) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Get retire comments from query parameter
            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");

            // Retire department
            DepartmentResponseDTO response = departmentService.retireDepartment(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response changeDepartmentRelationships(Long id, String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Parse request body
            DepartmentRelationshipUpdateDTO request;
            try {
                request = gson.fromJson(requestBody, DepartmentRelationshipUpdateDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Set department ID from path parameter
            request.setDepartmentId(id);

            // Change department relationships
            DepartmentResponseDTO response = departmentService.changeDepartmentRelationships(request, user);
            return successResponse(response);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getDepartmentConfig(Long id) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Get department config options
            List<DepartmentConfigDTO> results = configOptionService.getDepartmentConfigs(id);

            return successResponse(results);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateDepartmentConfig(Long id, String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Parse request body
            DepartmentConfigUpdateDTO request;
            try {
                request = gson.fromJson(requestBody, DepartmentConfigUpdateDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Set department ID from path parameter
            request.setDepartmentId(id);

            // Validate required fields
            if (request.getConfigKey() == null || request.getConfigKey().trim().isEmpty() ||
                request.getConfigValue() == null) {
                return errorResponse("configKey and configValue are required", 400);
            }

            // Update department config option
            DepartmentConfigDTO response = configOptionService.updateDepartmentConfig(request, user);
            return successResponse(response);

        } catch (Exception e) {
            if (e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            if (e.getMessage() != null && e.getMessage().startsWith("Invalid ")) {
                return errorResponse(e.getMessage(), 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getDepartmentPreferences(Long id) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            DepartmentPreferenceDTO result = departmentService.getDepartmentPreferences(id);
            return successResponse(result);

        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateDepartmentPreferences(Long id, String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }

            // Parse request body
            DepartmentPreferenceDTO request;
            try {
                request = gson.fromJson(requestBody, DepartmentPreferenceDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Reject a payload departmentId that contradicts the path id
            // (mirrors the check in updateDepartment)
            if (request.getDepartmentId() != null && !request.getDepartmentId().equals(id)) {
                return errorResponse("Path id and payload departmentId mismatch", 400);
            }

            DepartmentPreferenceDTO response = departmentService.updateDepartmentPreferences(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            if (e.getMessage() != null && e.getMessage().startsWith("Invalid ")) {
                return errorResponse(e.getMessage(), 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getDepartmentSvg(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }
            BedBoardSvgDTO result = departmentService.getDepartmentSvg(id);
            return successResponse(result);
        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateDepartmentSvg(Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            if (id == null) {
                return errorResponse("Department ID is required", 400);
            }
            BedBoardSvgDTO request;
            try {
                request = gson.fromJson(requestBody, BedBoardSvgDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (request == null) {
                return errorResponse("Request body is required", 400);
            }
            // Reject a payload id that contradicts the path id (mirrors updateDepartment)
            if (request.getId() != null && !request.getId().equals(id)) {
                return errorResponse("Path id and payload id mismatch", 400);
            }
            BedBoardSvgDTO response = departmentService.updateDepartmentSvg(id, request, user);
            return successResponse(response);
        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("not found")) {
                return errorResponse(e.getMessage(), 404);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }

        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null) {
            return null;
        }

        if (apiKey.isRetired()) {
            return null;
        }

        WebUser user = apiKey.getWebUser();
        if (user == null) {
            return null;
        }

        if (user.isRetired()) {
            return null;
        }

        if (!user.isActivated()) {
            return null;
        }

        // Treat null expiry date as expired
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) {
            return null;
        }

        return user;
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(gson.toJson(response)).build();
    }

    private Response successResponse(Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return Response.status(200).entity(gson.toJson(response)).build();
    }
}
