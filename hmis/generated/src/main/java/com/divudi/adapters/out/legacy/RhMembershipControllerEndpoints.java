package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.MembershipController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMembershipControllerEndpoints {

    private final ObjectProvider<MembershipController> membershipControllerProvider;

    public RhMembershipControllerEndpoints(ObjectProvider<MembershipController> membershipControllerProvider) {
        this.membershipControllerProvider = membershipControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipController/navigateToManageRelationships")
    public ResponseEntity<Void> apiMembershipcontrollerNavigatetomanagerelationships() {
        MembershipController bean = membershipControllerProvider.getObject();
        bean.navigateToManageRelationships();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipController/navigateToMembershipAnalyticsIndex")
    public ResponseEntity<Void> apiMembershipcontrollerNavigatetomembershipanalyticsindex() {
        MembershipController bean = membershipControllerProvider.getObject();
        bean.navigateToMembershipAnalyticsIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipController/navigateToManageMembershipScheme")
    public ResponseEntity<Void> apiMembershipcontrollerNavigatetomanagemembershipscheme() {
        MembershipController bean = membershipControllerProvider.getObject();
        bean.navigateToManageMembershipScheme();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipController/navigateToMembershipAdministrationIndex")
    public ResponseEntity<Void> apiMembershipcontrollerNavigatetomembershipadministrationindex() {
        MembershipController bean = membershipControllerProvider.getObject();
        bean.navigateToMembershipAdministrationIndex();
        return ResponseEntity.noContent().build();
    }
}
