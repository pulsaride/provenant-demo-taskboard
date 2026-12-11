package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.VocabularyController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhVocabularyControllerEndpoints {

    private final ObjectProvider<VocabularyController> vocabularyControllerProvider;

    public RhVocabularyControllerEndpoints(ObjectProvider<VocabularyController> vocabularyControllerProvider) {
        this.vocabularyControllerProvider = vocabularyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.VocabularyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vocabularyController/downloadAsExcel")
    public ResponseEntity<Void> apiVocabularycontrollerDownloadasexcel(@RequestBody VocabularyControllerDownloadAsExcelRequest body) {
        VocabularyController bean = vocabularyControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record VocabularyControllerDownloadAsExcelRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.VocabularyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vocabularyController/navigateToManageVocabularies")
    public ResponseEntity<Void> apiVocabularycontrollerNavigatetomanagevocabularies() {
        VocabularyController bean = vocabularyControllerProvider.getObject();
        bean.navigateToManageVocabularies();
        return ResponseEntity.noContent().build();
    }
}
