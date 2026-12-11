package com.divudi.adapters.out.legacy.ws.clinical;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;
import java.util.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.ApiKeyType;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Vocabulary;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.facade.VocabularyFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "clinical/metadata")
@Component
@RequestScope
public class ClinicalMetadataApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private ClinicalEntityFacade clinicalEntityFacade;

    @Autowired
    @Lazy
    private VocabularyFacade vocabularyFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public ClinicalMetadataApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    // TODO(body: retention_calls_stubbed_member:listClinicalEntities)
    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response list() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for list — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Response listClinicalEntities(SymanticType st, String typeLabel, String query, int offset, int size) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listClinicalEntities — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Response listVocabularies(String query, int offset, int size) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listVocabularies — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response create(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    private Response createClinicalEntity(SymanticType st, String typeLabel, String name, String code, String description) {
        Map<String, Object> params = new HashMap<>();
        params.put("t", st);
        params.put("n", name.toUpperCase());
        ClinicalEntity existing = clinicalEntityFacade.findFirstByJpql("select c from ClinicalEntity c where c.retired=false and c.symanticType=:t and upper(c.name)=:n", params);
        if (existing != null) {
            Map<String, Object> found = new HashMap<>();
            found.put("status", "already_exists");
            found.put("id", existing.getId());
            found.put("name", existing.getName());
            found.put("type", typeLabel);
            return Response.ok(gson.toJson(found)).build();
        }
        ClinicalEntity entity = new ClinicalEntity();
        entity.setName(name);
        entity.setCode(code);
        entity.setDescreption(description);
        entity.setSymanticType(st);
        entity.setCreatedAt(new Date());
        entity.setRetired(false);
        clinicalEntityFacade.create(entity);
        return successResponse(toMap(entity, typeLabel));
    }

    private Response createVocabulary(String name, String code, String description) {
        Map<String, Object> params = new HashMap<>();
        params.put("n", name.toUpperCase());
        Vocabulary existing = vocabularyFacade.findFirstByJpql("select v from Vocabulary v where v.retired=false and upper(v.name)=:n", params);
        if (existing != null) {
            Map<String, Object> found = new HashMap<>();
            found.put("status", "already_exists");
            found.put("id", existing.getId());
            found.put("name", existing.getName());
            found.put("type", "vocabulary");
            return Response.ok(gson.toJson(found)).build();
        }
        Vocabulary vocab = new Vocabulary();
        vocab.setName(name);
        vocab.setCode(code);
        vocab.setDescription(description);
        vocab.setRetired(false);
        vocabularyFacade.create(vocab);
        return successResponse(toMap(vocab));
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response update(Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response delete(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private SymanticType resolveSymanticType(String type) {
        if (type == null) return null;
        switch (type.toLowerCase()) {
            case "symptom":     return SymanticType.Symptom;
            case "sign":        return SymanticType.Sign;
            case "diagnosis":   return SymanticType.Disease_or_Syndrome;
            case "procedure":   return SymanticType.Therapeutic_Procedure;
            case "plan":        return SymanticType.Preventive_Procedure;
            case "race":        return SymanticType.Race;
            case "religion":    return SymanticType.Religion;
            case "employment":  return SymanticType.Employment;
            case "blood_group": return SymanticType.Blood_Group;
            case "civil_status":return SymanticType.Civil_status;
            case "relationship":return SymanticType.Relationships;
            default:            return null;
        }
    }

    private String typeLabel(SymanticType st) {
        if (st == null) return "unknown";
        switch (st) {
            case Symptom:                return "symptom";
            case Sign:                   return "sign";
            case Disease_or_Syndrome:    return "diagnosis";
            case Therapeutic_Procedure:  return "procedure";
            case Preventive_Procedure:   return "plan";
            case Race:                   return "race";
            case Religion:               return "religion";
            case Employment:             return "employment";
            case Blood_Group:            return "blood_group";
            case Civil_status:           return "civil_status";
            case Relationships:          return "relationship";
            default:                     return st.name().toLowerCase();
        }
    }

    private Map<String, Object> toMap(ClinicalEntity e, String typeLabel) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("name", e.getName());
        m.put("code", e.getCode());
        m.put("description", e.getDescreption());
        m.put("type", typeLabel);
        return m;
    }

    private Map<String, Object> toMap(Vocabulary v) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", v.getId());
        m.put("name", v.getName());
        m.put("code", v.getCode());
        m.put("description", v.getDescription());
        m.put("type", "vocabulary");
        return m;
    }

    private String param(String key) {
        return uriInfo.getQueryParameters().getFirst(key);
    }

    private int parseInt(String value, int defaultVal) {
        if (value == null) return defaultVal;
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            return defaultVal;
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private WebUser validateApiKey(String key) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validateApiKey — see lower::lir's module docs");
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
