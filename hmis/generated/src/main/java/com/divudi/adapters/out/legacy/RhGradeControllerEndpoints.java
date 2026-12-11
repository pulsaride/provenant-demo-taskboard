package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.GradeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGradeControllerEndpoints {

    private final ObjectProvider<GradeController> gradeControllerProvider;

    public RhGradeControllerEndpoints(ObjectProvider<GradeController> gradeControllerProvider) {
        this.gradeControllerProvider = gradeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.GradeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/gradeController/saveSelected")
    public ResponseEntity<Void> apiGradecontrollerSaveselected(@RequestBody GradeControllerSaveSelectedRequest body) {
        GradeController bean = gradeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record GradeControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.GradeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/gradeController/prepareAdd")
    public ResponseEntity<Void> apiGradecontrollerPrepareadd(@RequestBody GradeControllerPrepareAddRequest body) {
        GradeController bean = gradeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record GradeControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.GradeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/gradeController/delete")
    public ResponseEntity<Void> apiGradecontrollerDelete(@RequestBody GradeControllerDeleteRequest body) {
        GradeController bean = gradeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record GradeControllerDeleteRequest(String currentName) {}
}
