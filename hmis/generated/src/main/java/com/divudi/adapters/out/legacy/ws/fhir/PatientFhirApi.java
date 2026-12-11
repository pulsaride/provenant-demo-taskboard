package com.divudi.adapters.out.legacy.ws.fhir;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.fhir.PatientFhirService;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.Response;
import java.io.IOException;
import java.util.Date;
import java.util.List;
import org.hl7.fhir.exceptions.FHIRException;
import org.hl7.fhir.r5.formats.IParser;
import org.hl7.fhir.r5.formats.JsonParser;
import org.hl7.fhir.r5.model.Bundle;
import org.hl7.fhir.r5.model.Resource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "fhir/Patient")
@Component
@Scope("request")
public class PatientFhirApi {

    private static final String FHIR_JSON = "application/fhir+json";

    @Context
    private HttpServletRequest requestContext;

    @Autowired
    @Lazy
    private PatientFhirService patientFhirService;

    private final ApiKeyController apiKeyController;

    public PatientFhirApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    // TODO(body: retention_unresolved_qualified_name)
    @GET
    @Path(value = "/{id}")
    // TODO(annotation: Produces, annotation_arguments_not_literal)
    public Response getById(@PathParam(value = "id") String idStr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getById — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:errorResponse)
    @GET
    // TODO(annotation: Produces, annotation_arguments_not_literal)
    public Response search(@QueryParam(value = "name") String name, @QueryParam(value = "phone") String phone, @QueryParam(value = "identifier") String identifier) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for search — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    @POST
    // TODO(annotation: Consumes, annotation_arguments_not_literal)
    // TODO(annotation: Produces, annotation_arguments_not_literal)
    public Response create(String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    @PUT
    @Path(value = "/{id}")
    // TODO(annotation: Consumes, annotation_arguments_not_literal)
    // TODO(annotation: Produces, annotation_arguments_not_literal)
    public Response update(@PathParam(value = "id") String idStr, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    private String toJson(Resource resource) {
        try {
            JsonParser parser = new JsonParser();
            parser.setOutputStyle(IParser.OutputStyle.PRETTY);
            return parser.composeString(resource);
        } catch (IOException e) {
            throw new IllegalStateException("Could not encode FHIR resource", e);
        }
    }

    private void requireTypesTheParserCoerces(JsonObject json) {
        JsonElement active = json.get("active");
        boolean activeIsBoolean = active != null && active.isJsonPrimitive() && active.getAsJsonPrimitive().isBoolean();
        // "_active" without "active" parses to a value-less element that the service cannot read.
        if ((active != null || json.has("_active")) && !activeIsBoolean) {
            throw new FHIRException("active must be true or false");
        }
        requireJsonString(json, "birthDate");
        requireJsonString(json, "gender");
    }

    private void requireJsonString(JsonObject json, String field) {
        JsonElement value = json.get(field);
        if (value != null && !(value.isJsonPrimitive() && value.getAsJsonPrimitive().isString())) {
            throw new FHIRException(field + " must be a JSON string");
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private org.hl7.fhir.r5.model.Patient parsePatient(String body) throws IOException, FHIRException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parsePatient — see lower::lir's module docs");
    }

    private WebUser validateApiKey() {
        String key = requestContext.getHeader("FHIR");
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
        if (apiKey.getKeyType() != com.divudi.domain.core.data.ApiKeyType.FHIR) {
            return null;
        }
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) {
            return null;
        }
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) {
            return null;
        }
        return user;
    }

    // TODO(body: retention_namespace_token)
    private Response unauthorizedResponse() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for unauthorizedResponse — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private Response errorResponse(String message, int code) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorResponse — see lower::lir's module docs");
    }
}
