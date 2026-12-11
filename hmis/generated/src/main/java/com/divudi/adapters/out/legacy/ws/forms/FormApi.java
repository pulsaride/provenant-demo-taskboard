package com.divudi.adapters.out.legacy.ws.forms;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.forms.FormChoiceDto;
import com.divudi.domain.core.data.dto.forms.FormEntryDto;
import com.divudi.domain.core.data.dto.forms.FormFieldDto;
import com.divudi.domain.core.data.dto.forms.FormTemplateDto;
import com.divudi.domain.core.data.dto.forms.FormValueDto;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.domain.service.forms.FormApiException;
import com.divudi.adapters.out.legacy.service.forms.FormApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "forms")
@Component
@RequestScope
public class FormApi {

    public FormApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private FormApiService formApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listTemplates() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            List<FormTemplateDto> list = formApiService.listFormTemplates();
            return successResponse(list);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getTemplate(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            FormTemplateDto dto = formApiService.getFormTemplateWithFields(id);
            return successResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createTemplate(String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            FormTemplateDto dto = formApiService.createFormTemplate(
                    safeGetString(body, "name"),
                    safeGetString(body, "description"),
                    safeGetString(body, "formCssClass"),
                    user);
            return createdResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateTemplate(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            FormTemplateDto dto = formApiService.updateFormTemplate(
                    id,
                    safeGetString(body, "name"),
                    safeGetString(body, "description"),
                    safeGetString(body, "formCssClass"),
                    user);
            return successResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), e.getMessage().contains("not found") ? 404 : 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireTemplate(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            formApiService.retireFormTemplate(id, null, user);
            return successResponse("Form template retired");
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listFields(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            List<FormFieldDto> list = formApiService.listFormFields(id);
            return successResponse(list);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response addField(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            FormFieldDto dto = formApiService.addFormField(id, body, user);
            return createdResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), e.getMessage().contains("not found") ? 404 : 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateField(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            FormFieldDto dto = formApiService.updateFormField(id, body, user);
            return successResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), e.getMessage().contains("not found") ? 404 : 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireField(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            formApiService.retireFormField(id, user);
            return successResponse("Field retired");
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listChoices(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            List<FormChoiceDto> list = formApiService.listChoices(id);
            return successResponse(list);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response addChoice(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            Integer orderNo = body.get("orderNo") != null ? (int) Double.parseDouble(body.get("orderNo").toString()) : null;
            FormChoiceDto dto = formApiService.addChoice(
                    id,
                    safeGetString(body, "label"),
                    safeGetString(body, "value"),
                    orderNo,
                    user);
            return createdResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), e.getMessage().contains("not found") ? 404 : 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateChoice(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            Map body = parseBody(requestBody);
            if (body == null) return errorResponse("Request body is required", 400);
            Integer orderNo = body.get("orderNo") != null ? (int) Double.parseDouble(body.get("orderNo").toString()) : null;
            FormChoiceDto dto = formApiService.updateChoice(
                    id,
                    safeGetString(body, "label"),
                    safeGetString(body, "value"),
                    orderNo,
                    user);
            return successResponse(dto);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), e.getMessage().contains("not found") ? 404 : 400);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireChoice(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            formApiService.retireChoice(id, user);
            return successResponse("Choice retired");
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: admissionId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listEntries(Long admissionId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            List<FormEntryDto> list = formApiService.listEntriesForAdmission(admissionId);
            return successResponse(list);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: entryId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listValues(Long entryId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            List<FormValueDto> list = formApiService.listValuesForEntry(entryId);
            return successResponse(list);
        } catch (FormApiException e) {
            return errorResponse(e.getMessage(), e.getStatus());
        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 404);
        } catch (Exception e) {
            Throwable root = rootCause(e);
            if (root instanceof IllegalArgumentException) {
                String msg = root.getMessage() != null ? root.getMessage() : e.getMessage();
                return errorResponse(msg, msg != null && msg.contains("not found") ? 404 : 400);
            }
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) return null;
        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null) return null;
        if (apiKey.isRetired()) return null;
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) return null;
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) return null;
        return user;
    }

    private String safeGetString(Map body, String key) {
        Object val = body.get(key);
        return val != null ? val.toString() : null;
    }

    @SuppressWarnings(value = "unchecked")
    private Map parseBody(String body) {
        if (body == null || body.trim().isEmpty()) return null;
        try {
            return gson.fromJson(body, Map.class);
        } catch (JsonSyntaxException e) {
            return null;
        }
    }

    private static Throwable rootCause(Throwable t) {
        Throwable cause = t.getCause();
        return (cause != null && cause != t) ? rootCause(cause) : t;
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(gson.toJson(response)).build();
    }

    private Response successResponse(Object data) {
        return Response.status(200).entity(gson.toJson(successData(data, 200))).build();
    }

    private Response createdResponse(Object data) {
        return Response.status(201).entity(gson.toJson(successData(data, 201))).build();
    }

    private Map<String, Object> successData(Object data, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", code);
        response.put("data", data);
        return response;
    }
}
