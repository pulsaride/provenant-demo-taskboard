package com.divudi.adapters.out.legacy.ws.channel;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.DoctorSpeciality;
import com.divudi.adapters.out.legacy.core.facade.DoctorSpecialityFacade;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "channel/speciality")
@Component
@Scope("request")
public class ChannelSpecialityApi {

    public ChannelSpecialityApi() {
    }

    @Context
    private UriInfo uriInfo;

    @Autowired
    @Lazy
    private DoctorSpecialityFacade doctorSpecialityFacade;

    @Inject
    private ApiKeyController apiKeyController;

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response listSpecialities(@Context HttpServletRequest requestContext) {
        String key = requestContext.getHeader("Token");
        if (!isValidKey(key)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(errorMessageNotValidKey().toString()).build();
        }

        String query = uriInfo.getQueryParameters().getFirst("query");
        int page = Math.max(parseIntParam(uriInfo.getQueryParameters().getFirst("page"), 0), 0);
        int size = parseIntParam(uriInfo.getQueryParameters().getFirst("size"), 20);
        if (size < 1) {
            size = 20;
        }
        if (size > 200) {
            size = 200;
        }
        long offsetLong = (long) page * size;
        long endLong = offsetLong + size - 1L;
        if (offsetLong > Integer.MAX_VALUE || endLong > Integer.MAX_VALUE) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(errorResponse(400, "page is too large").toString()).build();
        }
        int offset = (int) offsetLong;
        int end = (int) endLong;

        Map<String, Object> params = new HashMap<>();
        String jpql;
        if (query != null && !query.trim().isEmpty()) {
            jpql = "select d from DoctorSpeciality d where d.retired = false"
                    + " and d.name like :q order by d.name";
            params.put("q", "%" + query.trim() + "%");
        } else {
            jpql = "select d from DoctorSpeciality d where d.retired = false order by d.name";
        }

        List<DoctorSpeciality> items = doctorSpecialityFacade.findByJpql(jpql, params, offset, end);
        List<Map<String, Object>> result = new ArrayList<>();
        for (DoctorSpeciality ds : items) {
            result.add(toMap(ds));
        }

        Map<String, Object> response = new HashMap<>();
        response.put("code", "200");
        response.put("message", "OK");
        response.put("data", result);
        return Response.ok(response).build();
    }

    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response createSpeciality(@Context HttpServletRequest requestContext, Map<String, Object> requestBody) {
        String key = requestContext.getHeader("Token");
        if (!isValidKey(key)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(errorMessageNotValidKey().toString()).build();
        }

        if (requestBody == null) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(errorResponse(400, "request body is required").toString()).build();
        }

        String name = requestBody.get("name") != null ? requestBody.get("name").toString().trim() : "";
        if (name.isEmpty()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(errorResponse(400, "name is required").toString()).build();
        }

        String dupJpql = "select d from DoctorSpeciality d where d.retired = false and upper(d.name) = upper(:n)";
        Map<String, Object> dupParams = new HashMap<>();
        dupParams.put("n", name);
        List<DoctorSpeciality> existing = doctorSpecialityFacade.findByJpql(dupJpql, dupParams);
        if (!existing.isEmpty()) {
            DoctorSpeciality dup = existing.get(0);
            Map<String, Object> dupResponse = new HashMap<>();
            dupResponse.put("status", "already_exists");
            dupResponse.put("id", dup.getId());
            dupResponse.put("name", dup.getName());
            return Response.ok(dupResponse).build();
        }

        DoctorSpeciality ds = new DoctorSpeciality();
        ds.setName(name);
        ds.setCreatedAt(new Date());
        if (requestBody.get("code") != null) {
            ds.setCode(requestBody.get("code").toString().trim());
        }
        if (requestBody.get("description") != null) {
            ds.setDescription(requestBody.get("description").toString().trim());
        }

        doctorSpecialityFacade.create(ds);

        Map<String, Object> data = toMap(ds);
        Map<String, Object> response = new HashMap<>();
        response.put("code", "201");
        response.put("message", "Created");
        response.put("data", data);
        return Response.status(Response.Status.CREATED).entity(response).build();
    }

    @PUT
    @Path(value = "/{id}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response updateSpeciality(@Context HttpServletRequest requestContext, @PathParam(value = "id") Long id, Map<String, Object> requestBody) {
        String key = requestContext.getHeader("Token");
        if (!isValidKey(key)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(errorMessageNotValidKey().toString()).build();
        }

        if (requestBody == null) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(errorResponse(400, "request body is required").toString()).build();
        }

        DoctorSpeciality ds = doctorSpecialityFacade.find(id);
        if (ds == null || ds.isRetired()) {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity(errorResponse(404, "DoctorSpeciality not found for id: " + id).toString()).build();
        }

        if (requestBody.containsKey("name")) {
            Object v = requestBody.get("name");
            if (v != null && !v.toString().trim().isEmpty()) {
                String newName = v.toString().trim();
                if (!newName.equalsIgnoreCase(ds.getName())) {
                    String dupJpql = "select d from DoctorSpeciality d"
                            + " where d.retired = false and d.id <> :id and upper(d.name) = upper(:n)";
                    Map<String, Object> dupParams = new HashMap<>();
                    dupParams.put("id", id);
                    dupParams.put("n", newName);
                    List<DoctorSpeciality> existing = doctorSpecialityFacade.findByJpql(dupJpql, dupParams);
                    if (!existing.isEmpty()) {
                        DoctorSpeciality dup = existing.get(0);
                        Map<String, Object> dupResponse = new HashMap<>();
                        dupResponse.put("status", "already_exists");
                        dupResponse.put("id", dup.getId());
                        dupResponse.put("name", dup.getName());
                        return Response.ok(dupResponse).build();
                    }
                }
                ds.setName(newName);
            }
        }
        if (requestBody.containsKey("code")) {
            Object v = requestBody.get("code");
            ds.setCode(v != null ? v.toString().trim() : null);
        }
        if (requestBody.containsKey("description")) {
            Object v = requestBody.get("description");
            ds.setDescription(v != null ? v.toString().trim() : null);
        }

        doctorSpecialityFacade.edit(ds);

        Map<String, Object> data = toMap(ds);
        Map<String, Object> response = new HashMap<>();
        response.put("code", "202");
        response.put("message", "Accepted");
        response.put("data", data);
        response.put("detailMessage", "DoctorSpeciality updated successfully");
        return Response.status(Response.Status.ACCEPTED).entity(response).build();
    }

    @DELETE
    @Path(value = "/{id}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response retireSpeciality(@Context HttpServletRequest requestContext, @PathParam(value = "id") Long id) {
        String key = requestContext.getHeader("Token");
        if (!isValidKey(key)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(errorMessageNotValidKey().toString()).build();
        }

        DoctorSpeciality ds = doctorSpecialityFacade.find(id);
        if (ds == null || ds.isRetired()) {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity(errorResponse(404, "DoctorSpeciality not found for id: " + id).toString()).build();
        }

        ds.setRetired(true);
        ds.setRetiredAt(new Date());
        doctorSpecialityFacade.edit(ds);

        Map<String, Object> response = new HashMap<>();
        response.put("code", "200");
        response.put("message", "Retired");
        response.put("id", id);
        return Response.ok(response).build();
    }

    private Map<String, Object> toMap(DoctorSpeciality ds) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", ds.getId());
        m.put("name", ds.getName() != null ? ds.getName() : "");
        m.put("code", ds.getCode() != null ? ds.getCode() : "");
        m.put("description", ds.getDescription() != null ? ds.getDescription() : "");
        return m;
    }

    private boolean isValidKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return false;
        }
        ApiKey k = apiKeyController.findApiKey(key);
        if (k == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getWebUser() == null) {
            return false;
        }
        if (k.getWebUser().isRetired()) {
            return false;
        }
        if (!k.getWebUser().isActivated()) {
            return false;
        }
        if (k.getDateOfExpiary().before(new Date())) {
            return false;
        }
        return true;
    }

    private JSONObject errorResponse(int httpStatusCode, String msg) {
        JSONObject j = new JSONObject();
        j.put("code", httpStatusCode);
        j.put("type", "Error");
        j.put("message", msg);
        return j;
    }

    private JSONObject errorMessageNotValidKey() {
        JSONObject j = new JSONObject();
        j.put("code", 401);
        j.put("type", "error");
        j.put("message", "Not a valid key.");
        return j;
    }

    private int parseIntParam(String s, int defaultVal) {
        if (s == null || s.trim().isEmpty()) {
            return defaultVal;
        }
        try {
            return Integer.parseInt(s.trim());
        } catch (NumberFormatException e) {
            return defaultVal;
        }
    }
}
