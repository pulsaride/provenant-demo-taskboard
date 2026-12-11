package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.membership.FamilyController;
import com.divudi.core.entity.Family;
import com.divudi.core.entity.membership.MembershipScheme;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFamilyControllerEndpoints {

    private final ObjectProvider<FamilyController> familyControllerProvider;

    public RhFamilyControllerEndpoints(ObjectProvider<FamilyController> familyControllerProvider) {
        this.familyControllerProvider = familyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.membership.FamilyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/familyController/navigateToListFamilyMembers")
    public ResponseEntity<Void> apiFamilycontrollerNavigatetolistfamilymembers() {
        FamilyController bean = familyControllerProvider.getObject();
        bean.navigateToListFamilyMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.membership.FamilyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/familyController/navigateToListFamilies")
    public ResponseEntity<Void> apiFamilycontrollerNavigatetolistfamilies() {
        FamilyController bean = familyControllerProvider.getObject();
        bean.navigateToListFamilies();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.membership.FamilyController (one Spring-managed instance per call)
    @GetMapping("/api/familyController/families")
    public ResponseEntity<List<FamilyControllerFamiliesView>> apiFamilycontrollerFamilies() {
        FamilyController bean = familyControllerProvider.getObject();
        List<Family> legacyItems = bean.getFamilies();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toFamilyControllerFamiliesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record FamilyControllerFamiliesView(Long id, Long membershipCardNo, FamilyControllerFamiliesMembershipSchemeView membershipScheme, String phoneNo) {}

    private static FamilyControllerFamiliesView toFamilyControllerFamiliesView(Family source) {
        return source == null ? null : new FamilyControllerFamiliesView(source.getId(), source.getMembershipCardNo(), source.getMembershipScheme() == null ? null : toFamilyControllerFamiliesMembershipSchemeView(source.getMembershipScheme()), source.getPhoneNo());
    }

    public record FamilyControllerFamiliesMembershipSchemeView(String name) {}

    private static FamilyControllerFamiliesMembershipSchemeView toFamilyControllerFamiliesMembershipSchemeView(MembershipScheme source) {
        return source == null ? null : new FamilyControllerFamiliesMembershipSchemeView(source.getName());
    }
}
