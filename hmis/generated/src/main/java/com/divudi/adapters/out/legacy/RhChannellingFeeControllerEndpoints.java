package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.ChannellingFeeController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhChannellingFeeControllerEndpoints {

    private final ObjectProvider<ChannellingFeeController> channellingFeeControllerProvider;

    public RhChannellingFeeControllerEndpoints(ObjectProvider<ChannellingFeeController> channellingFeeControllerProvider) {
        this.channellingFeeControllerProvider = channellingFeeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannellingFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/channellingFeeController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiChannellingfeecontrollerInstitutiondepatrments() {
        ChannellingFeeController bean = channellingFeeControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
