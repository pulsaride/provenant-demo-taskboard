package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.PersonRelationshipController;
import com.divudi.adapters.out.persistence.core.data.clinical.PersonRelationship;
import com.divudi.domain.core.data.hr.Relationship;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPersonRelationshipControllerEndpoints {

    private final ObjectProvider<PersonRelationshipController> personRelationshipControllerProvider;

    public RhPersonRelationshipControllerEndpoints(ObjectProvider<PersonRelationshipController> personRelationshipControllerProvider) {
        this.personRelationshipControllerProvider = personRelationshipControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PersonRelationshipController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/personRelationshipController/current")
    public ResponseEntity<PersonRelationshipControllerCurrentView> apiPersonrelationshipcontrollerCurrent() {
        PersonRelationshipController bean = personRelationshipControllerProvider.getObject();
        return ResponseEntity.ok(toPersonRelationshipControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PersonRelationshipControllerCurrentView(Relationship apToBpRelationship) {}

    private static PersonRelationshipControllerCurrentView toPersonRelationshipControllerCurrentView(PersonRelationship source) {
        return source == null ? null : new PersonRelationshipControllerCurrentView(source.getApToBpRelationship());
    }
}
