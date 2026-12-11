package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.adapters.out.legacy.core.data.dto.StockHistoryDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "stock_history")
@Component
@Scope("request")
public class StockHistoryApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    public StockHistoryApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    // TODO(body: retention_calls_stubbed_member:findStockHistoryDtos)
    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getStockHistory(@QueryParam(value = "itemId") Long itemId, @QueryParam(value = "departmentId") Long departmentId, @QueryParam(value = "billId") Long billId, @QueryParam(value = "fromDate") String fromDateStr, @QueryParam(value = "toDate") String toDateStr, @QueryParam(value = "historyType") String historyTypeStr, @QueryParam(value = "limit") Integer limit, @QueryParam(value = "includeArchived") boolean includeArchived) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStockHistory — see lower::lir's module docs");
    }

    private Date parseDate(String dateStr) {
        LocalDateTime localDateTime = LocalDateTime.parse(dateStr, DATE_FORMATTER);
        return java.sql.Timestamp.valueOf(localDateTime);
    }

    private boolean isValidKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return false;
        }
        ApiKey k = apiKeyController.findApiKey(key);
        if (k == null || k.getWebUser() == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getWebUser().isRetired() || !k.getWebUser().isActivated()) {
            return false;
        }
        if (k.getDateOfExpiary() == null || k.getDateOfExpiary().before(new Date())) {
            return false;
        }
        return true;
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
