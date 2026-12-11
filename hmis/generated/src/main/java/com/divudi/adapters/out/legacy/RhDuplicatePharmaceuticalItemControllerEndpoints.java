package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DuplicatePharmaceuticalItemController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDuplicatePharmaceuticalItemControllerEndpoints {

    private final ObjectProvider<DuplicatePharmaceuticalItemController> duplicatePharmaceuticalItemControllerProvider;

    public RhDuplicatePharmaceuticalItemControllerEndpoints(ObjectProvider<DuplicatePharmaceuticalItemController> duplicatePharmaceuticalItemControllerProvider) {
        this.duplicatePharmaceuticalItemControllerProvider = duplicatePharmaceuticalItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DuplicatePharmaceuticalItemController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/duplicatePharmaceuticalItemController/fuzzyMaxDistance")
    public ResponseEntity<Integer> apiDuplicatepharmaceuticalitemcontrollerFuzzymaxdistance() {
        ConversationRuntime.ensureViewConversation();
        DuplicatePharmaceuticalItemController bean = duplicatePharmaceuticalItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFuzzyMaxDistance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DuplicatePharmaceuticalItemController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/duplicatePharmaceuticalItemController/navigateToPossibleDuplicateItems")
    public ResponseEntity<Void> apiDuplicatepharmaceuticalitemcontrollerNavigatetopossibleduplicateitems() {
        ConversationRuntime.ensureViewConversation();
        DuplicatePharmaceuticalItemController bean = duplicatePharmaceuticalItemControllerProvider.getObject();
        bean.navigateToPossibleDuplicateItems();
        return ResponseEntity.noContent().build();
    }
}
