package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.ApiKeyType;
import com.divudi.core.entity.ApiKey;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhApiKeyControllerEndpoints {

    private final ObjectProvider<ApiKeyController> apiKeyControllerProvider;

    public RhApiKeyControllerEndpoints(ObjectProvider<ApiKeyController> apiKeyControllerProvider) {
        this.apiKeyControllerProvider = apiKeyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ApiKeyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/apiKeyController/apiKeyTypes")
    public ResponseEntity<List<Map<String, String>>> apiApikeycontrollerApikeytypes() {
        ApiKeyController bean = apiKeyControllerProvider.getObject();
        var optionSource = bean.getApiKeyTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ApiKeyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/apiKeyController/current")
    public ResponseEntity<ApiKeyControllerCurrentView> apiApikeycontrollerCurrent() {
        ApiKeyController bean = apiKeyControllerProvider.getObject();
        return ResponseEntity.ok(toApiKeyControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ApiKeyControllerCurrentView(String dateOfExpiary, ApiKeyType keyType, String keyValue) {}

    private static ApiKeyControllerCurrentView toApiKeyControllerCurrentView(ApiKey source) {
        return source == null ? null : new ApiKeyControllerCurrentView(source.getDateOfExpiary() == null ? "" : String.valueOf(source.getDateOfExpiary()), source.getKeyType(), source.getKeyValue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ApiKeyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/apiKeyController/delete")
    public ResponseEntity<Void> apiApikeycontrollerDelete() {
        ApiKeyController bean = apiKeyControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ApiKeyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/apiKeyController/items")
    public ResponseEntity<List<ApiKeyControllerItemsView>> apiApikeycontrollerItems() {
        ApiKeyController bean = apiKeyControllerProvider.getObject();
        List<ApiKey> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toApiKeyControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ApiKeyControllerItemsView(String dateOfExpiary, Long id, ApiKeyType keyType, String keyValue) {}

    private static ApiKeyControllerItemsView toApiKeyControllerItemsView(ApiKey source) {
        return source == null ? null : new ApiKeyControllerItemsView(source.getDateOfExpiary() == null ? "" : String.valueOf(source.getDateOfExpiary()), source.getId(), source.getKeyType(), source.getKeyValue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ApiKeyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/apiKeyController/toManageMyApiKeys")
    public ResponseEntity<Void> apiApikeycontrollerTomanagemyapikeys() {
        ApiKeyController bean = apiKeyControllerProvider.getObject();
        bean.toManageMyApiKeys();
        return ResponseEntity.noContent().build();
    }
}
