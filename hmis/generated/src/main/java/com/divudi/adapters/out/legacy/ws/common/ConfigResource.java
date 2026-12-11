package com.divudi.adapters.out.legacy.ws.common;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.ApiKeyType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import jakarta.inject.Inject;
import jakarta.json.Json;
import jakarta.json.JsonArrayBuilder;
import jakarta.json.JsonException;
import jakarta.json.JsonObject;
import jakarta.json.JsonObjectBuilder;
import jakarta.json.JsonReader;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.HttpHeaders;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.io.StringReader;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.jsoup.Jsoup;
import org.jsoup.safety.Safelist;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "config")
@Component
@Scope("request")
public class ConfigResource {

    public ConfigResource() {
    }

    @Context
    private UriInfo context;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    ConfigOptionFacade configOptionFacade;

    private static final Logger LOGGER = Logger.getLogger(ConfigResource.class.getName());

    @POST
    @Path(value = "setBoolean/{key}/{value}")
    @Produces(value = MediaType.TEXT_PLAIN)
    public Response setBooleanValue(@PathParam(value = "key") String key, @PathParam(value = "value") boolean value, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        configOptionApplicationController.setBooleanValueByKey(key, value);
        return successResponse();
    }

    @POST
    @Path(value = "setLongText/{key}/{value}")
    @Produces(value = MediaType.TEXT_PLAIN)
    public Response setLongTextValue(@PathParam(value = "key") String key, @PathParam(value = "value") String value, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        configOptionApplicationController.setLongTextValueByKey(key, value);
        return successResponse();
    }

    @POST
    @Path(value = "setInteger/{key}/{value}")
    @Produces(value = MediaType.TEXT_PLAIN)
    public Response setIntegerValue(@PathParam(value = "key") String key, @PathParam(value = "value") int value, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        configOptionApplicationController.setIntegerValueByKey(key, value);
        return successResponse();
    }

    @POST
    @Path(value = "setShortText/{key}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.TEXT_PLAIN)
    public Response setShortTextValue(@PathParam(value = "key") String key, String requestBody, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        String value;
        try {
            if (requestBody == null || requestBody.trim().isEmpty()) {
                return badRequestResponse("Request body with a \"value\" field is required");
            }
            JsonReader reader = Json.createReader(new StringReader(requestBody));
            JsonObject body = reader.readObject();
            if (!body.containsKey("value") || body.isNull("value")) {
                return badRequestResponse("\"value\" field is required");
            }
            value = body.getString("value");
        } catch (JsonException | IllegalStateException e) {
            return badRequestResponse("Invalid JSON body: " + e.getMessage());
        }
        configOptionApplicationController.setShortTextValueByKey(key, value);
        return successResponse();
    }

    // TODO(body: retention_namespace_token)
    @POST
    @Path(value = "setDouble/{key}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.TEXT_PLAIN)
    public Response setDoubleValue(@PathParam(value = "key") String key, String requestBody, @Context HttpHeaders headers) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDoubleValue — see lower::lir's module docs");
    }

    @GET
    @Path(value = "search")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response searchConfigOptions(@QueryParam(value = "keyword") String keyword, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        if (keyword == null || keyword.trim().isEmpty()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\":\"keyword query parameter is required\"}")
                    .build();
        }
        String jpql = "SELECT o FROM ConfigOption o "
                + "WHERE o.retired = false "
                + "AND o.scope = :scope "
                + "AND LOWER(o.optionKey) LIKE :kw "
                + "ORDER BY o.optionKey";
        Map<String, Object> params = new HashMap<>();
        params.put("scope", OptionScope.APPLICATION);
        params.put("kw", "%" + keyword.toLowerCase().trim() + "%");

        List<ConfigOption> options = configOptionFacade.findByJpql(jpql, params);

        JsonArrayBuilder arrayBuilder = Json.createArrayBuilder();
        for (ConfigOption opt : options) {
            String value = maskSensitiveValue(opt.getOptionKey(), opt.getOptionValue());
            JsonObjectBuilder obj = Json.createObjectBuilder()
                    .add("key", opt.getOptionKey() != null ? opt.getOptionKey() : "")
                    .add("type", opt.getValueType() != null ? opt.getValueType().toString() : "")
                    .add("value", value != null ? value : "");
            arrayBuilder.add(obj);
        }
        return Response.ok(arrayBuilder.build().toString()).build();
    }

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response listConfigOptions(@QueryParam(value = "scope") String scope, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }

        Map<String, Object> params = new HashMap<>();
        params.put("scope", OptionScope.APPLICATION);
        StringBuilder jpql = new StringBuilder(
                "SELECT o FROM ConfigOption o WHERE o.retired = false AND o.scope = :scope ");
        if (scope != null && !scope.trim().isEmpty()) {
            jpql.append("AND LOWER(o.optionKey) LIKE :scopeTag ");
            params.put("scopeTag", "%" + scope.toLowerCase().trim() + "%");
        }
        jpql.append("ORDER BY o.optionKey");

        List<ConfigOption> options = configOptionFacade.findByJpql(jpql.toString(), params);

        JsonArrayBuilder arrayBuilder = Json.createArrayBuilder();
        for (ConfigOption opt : options) {
            arrayBuilder.add(toJson(opt));
        }
        return Response.ok(arrayBuilder.build().toString()).build();
    }

    @GET
    @Path(value = "inward-charge-types")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response listInwardChargeTypes(@Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }

        JsonArrayBuilder arrayBuilder = Json.createArrayBuilder();
        // Batched: same reasoning as InwardChargeTypeLabelController.init() — this
        // endpoint's whole purpose is seeding every missing row in one call, so
        // suppress the per-key cache reload and do it once at the end instead.
        configOptionApplicationController.seedInBatch(() -> {
            for (InwardChargeType type : InwardChargeType.values()) {
                JsonObjectBuilder obj = Json.createObjectBuilder()
                        .add("name", type.name())
                        .add("defaultLabel", type.getLabel() != null ? type.getLabel() : "")
                        .add("label", configOptionApplicationController.getInwardChargeTypeLabel(type))
                        .add("reportOrder", configOptionApplicationController.getInwardChargeTypeReportOrder(type))
                        .add("finalBillOrder", configOptionApplicationController.getInwardChargeTypeFinalBillOrder(type))
                        .add("finalBillGroup", configOptionApplicationController.getInwardChargeTypeFinalBillGroup(type));
                arrayBuilder.add(obj);
            }
        });
        return Response.ok(arrayBuilder.build().toString()).build();
    }

    @GET
    @Path(value = "{key}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getConfigOption(@PathParam(value = "key") String key, @Context HttpHeaders headers) {
        if (validateConfigKey(headers) == null) {
            return unauthorizedResponse();
        }
        ConfigOption option = findApplicationOption(key);
        if (option == null) {
            return notFoundResponse(key);
        }
        return Response.ok(toJson(option).build().toString()).build();
    }

    // TODO(body: retention_namespace_token)
    @PUT
    @Path(value = "{key}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response updateConfigOption(@PathParam(value = "key") String key, String requestBody, @Context HttpHeaders headers) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateConfigOption — see lower::lir's module docs");
    }

    private ConfigOption findApplicationOption(String key) {
        if ((key == null) || key.trim().isEmpty()) {
            return null;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("scope", OptionScope.APPLICATION);
        params.put("k", key);
        return configOptionFacade.findFirstByJpql("SELECT o FROM ConfigOption o WHERE o.retired = false AND o.scope = :scope AND o.optionKey = :k", params);
    }

    private ApiKey validateConfigKey(HttpHeaders headers) {
        String apiKeyValue = headers.getHeaderString("Config");
        ApiKey apiKey = apiKeyController.findApiKey(apiKeyValue);
        if (((((apiKey == null) || apiKey.isRetired()) || (apiKey.getKeyType() != ApiKeyType.Config)) || (apiKey.getDateOfExpiary() == null)) || apiKey.getDateOfExpiary().before(new java.util.Date())) {
            return null;
        }
        return apiKey;
    }

    private JsonObjectBuilder toJson(ConfigOption opt) {
        String value = maskSensitiveValue(opt.getOptionKey(), opt.getOptionValue());
        return Json.createObjectBuilder()
                .add("key", opt.getOptionKey() != null ? opt.getOptionKey() : "")
                .add("type", opt.getValueType() != null ? opt.getValueType().toString() : "")
                .add("scope", opt.getScope() != null ? opt.getScope().toString() : "")
                .add("value", value != null ? value : "");
    }

    private Response notFoundResponse(String key) {
        String body = Json.createObjectBuilder()
                .add("error", "Config option not found: " + (key != null ? key : ""))
                .build().toString();
        return Response.status(Response.Status.NOT_FOUND).entity(body).build();
    }

    private Response badRequestResponse(String message) {
        String body = Json.createObjectBuilder()
                .add("error", message != null ? message : "")
                .build().toString();
        return Response.status(Response.Status.BAD_REQUEST).entity(body).build();
    }

    private static String sanitizeForLog(String value) {
        return value == null ? null : value.replaceAll("[\\r\\n]", "_");
    }

    private String maskSensitiveValue(String key, String value) {
        if (((key == null) || (value == null)) || value.isEmpty()) {
            return value;
        }
        String lk = key.toLowerCase();
        if (((((lk.contains("password") || lk.contains("secret")) || lk.contains("api key")) || lk.contains("token")) || lk.contains("apikey")) || lk.contains("private")) {
            return "***masked***";
        }
        return value;
    }

    private Response successResponse() {
        return Response.ok("Configuration updated successfully.").build();
    }

    private Response unauthorizedResponse() {
        return Response.status(Response.Status.UNAUTHORIZED).entity("Not authorized").build();
    }
}
