package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardDocumentUploadController;
import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Upload;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhInwardDocumentUploadControllerEndpoints {

    private final ObjectProvider<InwardDocumentUploadController> inwardDocumentUploadControllerProvider;
    private final ApplicationGates gates;

    public RhInwardDocumentUploadControllerEndpoints(ObjectProvider<InwardDocumentUploadController> inwardDocumentUploadControllerProvider, ApplicationGates gates) {
        this.inwardDocumentUploadControllerProvider = inwardDocumentUploadControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDocumentUploadController/selectedDocument")
    public ResponseEntity<InwardDocumentUploadControllerSelectedDocumentView> apiInwarddocumentuploadcontrollerSelecteddocument() {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        return ResponseEntity.ok(toInwardDocumentUploadControllerSelectedDocumentView(bean.getSelectedDocument(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardDocumentUploadControllerSelectedDocumentView(@JsonInclude(JsonInclude.Include.NON_NULL) String fileName, @JsonInclude(JsonInclude.Include.NON_NULL) Long id) {}

    private static InwardDocumentUploadControllerSelectedDocumentView toInwardDocumentUploadControllerSelectedDocumentView(Upload source, ApplicationGates gates) {
        return source == null ? null : new InwardDocumentUploadControllerSelectedDocumentView(gates.g184() ? (source.getFileName()) : null, gates.g650() ? (source.getId()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDocumentUploadController/comments")
    public ResponseEntity<String> apiInwarddocumentuploadcontrollerComments() {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDocumentUploadController/emailRecipient")
    public ResponseEntity<String> apiInwarddocumentuploadcontrollerEmailrecipient() {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDocumentUploadController/selectedUploadType")
    public ResponseEntity<UploadType> apiInwarddocumentuploadcontrollerSelecteduploadtype() {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedUploadType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDocumentUploadController/inwardUploadTypes")
    public ResponseEntity<List<Map<String, String>>> apiInwarddocumentuploadcontrollerInwarduploadtypes() {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        var optionSource = bean.getInwardUploadTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardDocumentUploadController/sendDocumentEmail")
    public ResponseEntity<Void> apiInwarddocumentuploadcontrollerSenddocumentemail(@RequestBody String body) {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendDocumentEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDocumentUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardDocumentUploadController/uploadDocument")
    public ResponseEntity<Void> apiInwarddocumentuploadcontrollerUploaddocument(@RequestBody InwardDocumentUploadControllerUploadDocumentRequest body) {
        InwardDocumentUploadController bean = inwardDocumentUploadControllerProvider.getObject();
        {
            var allowedOptions = bean.getInwardUploadTypes();
            if (body.selectedUploadType() != null && (allowedOptions == null || !allowedOptions.contains(body.selectedUploadType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComments(body.comments());
        bean.setSelectedUploadType(body.selectedUploadType());
        bean.uploadDocument();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardDocumentUploadControllerUploadDocumentRequest(String comments, UploadType selectedUploadType) {}
}
