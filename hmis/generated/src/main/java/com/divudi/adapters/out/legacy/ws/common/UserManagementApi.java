package com.divudi.adapters.out.legacy.ws.common;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import com.divudi.core.entity.Department; import com.divudi.core.entity.WebUser; import com.divudi.core.entity.WebUserRole;

import jakarta.ws.rs.*;
import java.util.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.domain.core.data.LoginPage;
import com.divudi.domain.core.data.Privileges;
import com.divudi.domain.core.data.dto.user.BulkPrivilegeAssignmentRequestDTO;
import com.divudi.domain.core.data.dto.user.DepartmentAssignmentRequestDTO;
import com.divudi.domain.core.data.dto.user.PasswordChangeRequestDTO;
import com.divudi.domain.core.data.dto.user.PrivilegeAssignmentRequestDTO;
import com.divudi.domain.core.data.dto.user.PrivilegeCategoryAssignmentRequestDTO;
import com.divudi.domain.core.data.dto.user.UserUpsertRequestDTO;
import com.divudi.core.light.common.WebUserLight;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleApplicationResult;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleAspect;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleOperation;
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
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: webUserFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: webUserPrivilegeFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: webUserRolePrivilegeFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: webUserDepartmentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: webUserRoleFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: departmentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: institutionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: personFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: staffFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: userIconFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: triggerSubscriptionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: webUserDefaultLoginPageFacade: ejb_ref_unresolved)
@Path(value = "users")
@Component
@RequestScope
public class UserManagementApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    private final SecurityController securityController;

    @Autowired
    @Lazy
    private UserRoleApplicationService userRoleApplicationService;

    private static final Gson gson = new GsonBuilder().setDateFormat("yyyy-MM-dd HH:mm:ss").create();

    public UserManagementApi(ApiKeyController apiKeyController, SecurityController securityController) {
        this.apiKeyController = apiKeyController;
        this.securityController = securityController;
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response listUsers() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listUsers — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:webUserFacade)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getUser(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getUser — see lower::lir's module docs");
    }

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchUsers() {
        return listUsers();
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createUser(String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createUser — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateUser(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateUser — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireUser(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireUser — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response resetPassword(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetPassword — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response changeOwnPassword(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeOwnPassword — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response forcePasswordReset(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for forcePasswordReset — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listPasswordStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPasswordStatus — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listUserPrivileges(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listUserPrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response assignUserPrivileges(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignUserPrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: departmentId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response assignUserPrivilegeCategories(Long id, Long departmentId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignUserPrivilegeCategories — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: privilegeId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response revokeUserPrivilege(Long id, Long privilegeId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for revokeUserPrivilege — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listUserDepartments(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listUserDepartments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response assignUserDepartments(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignUserDepartments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: assignmentId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response revokeUserDepartment(Long id, Long assignmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for revokeUserDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: departmentId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response revokeAllDepartmentPrivileges(Long id, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for revokeAllDepartmentPrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: departmentId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response assignAllDepartmentPrivileges(Long id, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignAllDepartmentPrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response assignAllPrivilegesMultiDept(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignAllPrivilegesMultiDept — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response linkStaffToUser(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for linkStaffToUser — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listAvailablePrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listAvailablePrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response bulkAssignPrivileges(String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkAssignPrivileges — see lower::lir's module docs");
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response resetUserRole(Long id, String body) {
        return applyRoleOperation(RoleOperation.RESET, id, body, false);
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response expandUserRole(Long id, String body) {
        return applyRoleOperation(RoleOperation.EXPAND, id, body, true);
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response narrowUserRole(Long id, String body) {
        return applyRoleOperation(RoleOperation.NARROW, id, body, true);
    }

    // TODO(body: retention_unresolved_type_name)
    private Response applyRoleOperation(RoleOperation op, Long id, String body, boolean roleRequired) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyRoleOperation — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response bulkRoleOperations(String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkRoleOperations — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @SuppressWarnings(value = "unchecked")
    private List<WebUser> resolveUsersByFilter(Object filterObj) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveUsersByFilter — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listUserRolesWithTemplateCounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listUserRolesWithTemplateCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response setUserLoginPage(Long id, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setUserLoginPage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: departmentId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteUserLoginPage(Long id, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteUserLoginPage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Object> previewResponse(RoleOperation op, WebUser user, WebUserRole role, List<Department> departments, Set<RoleAspect> aspects, Map<RoleAspect, Long> counts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for previewResponse — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Object> resultResponse(RoleOperation op, RoleApplicationResult result) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resultResponse — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Long> departmentIdsOf(List<Department> departments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for departmentIdsOf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private WebUserRole findRoleOrThrow(Long roleId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findRoleOrThrow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Department> resolveDepartments(List<Long> ids) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveDepartments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Set<RoleAspect> parseAspects(List<String> names) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseAspects — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @SuppressWarnings(value = "unchecked")
    private Map<String, Object> parseJsonBody(String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseJsonBody — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @SuppressWarnings(value = "unchecked")
    private List<Long> extractLongList(Map<String, Object> req, String key, boolean required) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for extractLongList — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @SuppressWarnings(value = "unchecked")
    private List<String> extractStringList(Map<String, Object> req, String key, List<String> defaultVal) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for extractStringList — see lower::lir's module docs");
    }

    private Long toLong(Object obj, String field) {
        if (obj == null) return null;
        if (obj instanceof Number) return ((Number) obj).longValue();
        if (obj instanceof String) {
            try {
                return Long.parseLong(((String) obj).trim());
            } catch (NumberFormatException e) {
                throw new ApiValidationException(field + " must be numeric", 400);
            }
        }
        throw new ApiValidationException(field + " must be numeric", 400);
    }

    private boolean toBoolean(Object obj, boolean defaultVal) {
        if (obj == null) return defaultVal;
        if (obj instanceof Boolean) return (Boolean) obj;
        if (obj instanceof String) return Boolean.parseBoolean((String) obj);
        return defaultVal;
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Object> kv(Object... pairs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for kv — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void applyUserChanges(WebUser u, UserUpsertRequestDTO req, WebUser actor, boolean create) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyUserChanges — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Object> toUserMap(WebUser u) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toUserMap — see lower::lir's module docs");
    }

    private String value(String key) {
        return uriInfo.getQueryParameters().getFirst(key);
    }

    private int parseInt(String v, int d) {
        try { return v == null ? d : Integer.parseInt(v); } catch (Exception e) { return d; }
    }

    private Long parseLong(String v, Long d) {
        try { return v == null ? d : Long.parseLong(v); } catch (Exception e) { return d; }
    }

    private Date parseDateParam(String v) {
        if (v == null || v.trim().isEmpty()) return null;
        try {
            return new java.text.SimpleDateFormat("yyyy-MM-dd").parse(v.trim());
        } catch (java.text.ParseException e) {
            return null;
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private WebUser validateApiUser() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validateApiUser — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean isAdmin(WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isAdmin — see lower::lir's module docs");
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

    // TODO(body: retention_unresolved_type_name)
    private static Map<String, String> buildCanonicalPrivilegeMap() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildCanonicalPrivilegeMap — see lower::lir's module docs");
    }

    private String canonicalPrivilegeName(Privileges p) {
        return buildCanonicalPrivilegeMap().getOrDefault(p.name().toLowerCase(), p.name());
    }

    private static class ApiValidationException extends RuntimeException {

        ApiValidationException(String message, int code) {
            super(message);
            this.code = code;
        }
        private final int code;

        int getCode() {
            return code;
        }
    }
}
