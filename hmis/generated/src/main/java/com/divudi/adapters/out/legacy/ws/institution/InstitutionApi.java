package com.divudi.adapters.out.legacy.ws.institution;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.InstitutionType;
import com.divudi.domain.core.data.dto.bedboard.BedBoardSvgDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionCreateRequestDTO;
import com.divudi.domain.core.data.dto.institution.InstitutionRelationshipUpdateDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionResponseDTO;
import com.divudi.adapters.out.legacy.core.data.dto.institution.InstitutionUpdateRequestDTO;
import com.divudi.core.data.dto.search.InstitutionDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.institution.InstitutionApiService;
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
@Path(value = "institutions")
@Component
@RequestScope
public class InstitutionApi {

    public InstitutionApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private InstitutionApiService institutionService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchInstitutions() {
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
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            if (query == null || query.trim().isEmpty()) {
                return errorResponse("Query parameter is required", 400);
            }

            // Parse institution type if provided
            InstitutionType type = null;
            if (typeStr != null && !typeStr.trim().isEmpty()) {
                try {
                    type = InstitutionType.valueOf(typeStr.trim());
                } catch (IllegalArgumentException e) {
                    return errorResponse("Invalid institution type: " + typeStr, 400);
                }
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
            List<InstitutionDTO> results = institutionService.searchInstitutions(query.trim(), type, limit);

            return successResponse(results);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getInstitutionById(Long id) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Institution ID is required", 400);
            }

            // Get institution
            InstitutionResponseDTO result = institutionService.findInstitutionById(id);

            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createInstitution(String requestBody) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            // Parse request body
            InstitutionCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, InstitutionCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            // Create institution
            InstitutionResponseDTO response = institutionService.createInstitution(request, user);
            return successResponse(response);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateInstitution)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateInstitution(Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateInstitution — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retireInstitution)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireInstitution(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireInstitution — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:changeParentInstitution)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response changeParentInstitution(Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeParentInstitution — see lower::lir's module docs");
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getInstitutionSvg(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            if (id == null) {
                return errorResponse("Institution ID is required", 400);
            }
            BedBoardSvgDTO result = institutionService.getInstitutionSvg(id);
            return successResponse(result);
        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateInstitutionSvg)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateInstitutionSvg(Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateInstitutionSvg — see lower::lir's module docs");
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
