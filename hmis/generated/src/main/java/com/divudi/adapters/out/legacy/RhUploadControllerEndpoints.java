package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UploadController;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.WebContent;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUploadControllerEndpoints {

    private final ObjectProvider<UploadController> uploadControllerProvider;

    public RhUploadControllerEndpoints(ObjectProvider<UploadController> uploadControllerProvider) {
        this.uploadControllerProvider = uploadControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/toListDiagnosisCardUploads")
    public ResponseEntity<Void> apiUploadcontrollerTolistdiagnosiscarduploads() {
        UploadController bean = uploadControllerProvider.getObject();
        bean.toListDiagnosisCardUploads();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/toListUploads")
    public ResponseEntity<Void> apiUploadcontrollerTolistuploads() {
        UploadController bean = uploadControllerProvider.getObject();
        bean.toListUploads();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/upload")
    public ResponseEntity<Void> apiUploadcontrollerUpload(@RequestBody UploadControllerUploadRequest body) {
        UploadController bean = uploadControllerProvider.getObject();
        bean.getSelected().getWebContent().setName(body.selectedWebContentName());
        bean.getSelected().getWebContent().setOrderNo(body.selectedWebContentOrderNo());
        bean.upload();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record UploadControllerUploadRequest(String selectedWebContentName, double selectedWebContentOrderNo) {}

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/toAddNewDiagnosisCardTemplateUpload")
    public ResponseEntity<Void> apiUploadcontrollerToaddnewdiagnosiscardtemplateupload() {
        UploadController bean = uploadControllerProvider.getObject();
        bean.toAddNewDiagnosisCardTemplateUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/uploadController/items")
    public ResponseEntity<List<UploadControllerItemsView>> apiUploadcontrollerItems() {
        UploadController bean = uploadControllerProvider.getObject();
        List<Upload> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUploadControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UploadControllerItemsView(UploadControllerItemsWebContentView webContent) {}

    private static UploadControllerItemsView toUploadControllerItemsView(Upload source) {
        return source == null ? null : new UploadControllerItemsView(source.getWebContent() == null ? null : toUploadControllerItemsWebContentView(source.getWebContent()));
    }

    public record UploadControllerItemsWebContentView(String name, double orderNo) {}

    private static UploadControllerItemsWebContentView toUploadControllerItemsWebContentView(WebContent source) {
        return source == null ? null : new UploadControllerItemsWebContentView(source.getName(), source.getOrderNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/toViewDiagnosisCardTemplateUpload")
    public ResponseEntity<Void> apiUploadcontrollerToviewdiagnosiscardtemplateupload() {
        UploadController bean = uploadControllerProvider.getObject();
        bean.toViewDiagnosisCardTemplateUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/uploadController/selected")
    public ResponseEntity<UploadControllerSelectedView> apiUploadcontrollerSelected() {
        UploadController bean = uploadControllerProvider.getObject();
        return ResponseEntity.ok(toUploadControllerSelectedView(bean.getSelected()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UploadControllerSelectedView(String comments, String idStr, UploadControllerSelectedWebContentView webContent) {}

    private static UploadControllerSelectedView toUploadControllerSelectedView(Upload source) {
        return source == null ? null : new UploadControllerSelectedView(source.getComments(), source.getIdStr(), source.getWebContent() == null ? null : toUploadControllerSelectedWebContentView(source.getWebContent()));
    }

    public record UploadControllerSelectedWebContentView(String name, double orderNo) {}

    private static UploadControllerSelectedWebContentView toUploadControllerSelectedWebContentView(WebContent source) {
        return source == null ? null : new UploadControllerSelectedWebContentView(source.getName(), source.getOrderNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/save")
    public ResponseEntity<Void> apiUploadcontrollerSave(@RequestBody UploadControllerSaveRequest body) {
        UploadController bean = uploadControllerProvider.getObject();
        bean.getSelected().setComments(body.selectedComments());
        bean.getSelected().getWebContent().setName(body.selectedWebContentName());
        bean.save();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record UploadControllerSaveRequest(String selectedComments, String selectedWebContentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.UploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/uploadController/toAddNewUpload")
    public ResponseEntity<Void> apiUploadcontrollerToaddnewupload() {
        UploadController bean = uploadControllerProvider.getObject();
        bean.toAddNewUpload();
        return ResponseEntity.noContent().build();
    }
}
