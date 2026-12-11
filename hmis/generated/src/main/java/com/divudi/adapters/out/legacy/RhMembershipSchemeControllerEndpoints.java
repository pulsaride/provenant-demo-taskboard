package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMembershipSchemeControllerEndpoints {

    private final ObjectProvider<MembershipSchemeController> membershipSchemeControllerProvider;

    public RhMembershipSchemeControllerEndpoints(ObjectProvider<MembershipSchemeController> membershipSchemeControllerProvider) {
        this.membershipSchemeControllerProvider = membershipSchemeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipSchemeController/navigateToMembershipScheme")
    public ResponseEntity<Void> apiMembershipschemecontrollerNavigatetomembershipscheme() {
        MembershipSchemeController bean = membershipSchemeControllerProvider.getObject();
        bean.navigateToMembershipScheme();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipSchemeController/delete")
    public ResponseEntity<Void> apiMembershipschemecontrollerDelete(@RequestBody MembershipSchemeControllerDeleteRequest body) {
        MembershipSchemeController bean = membershipSchemeControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MembershipSchemeControllerDeleteRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipSchemeController/fillItems")
    public ResponseEntity<Void> apiMembershipschemecontrollerFillitems() {
        MembershipSchemeController bean = membershipSchemeControllerProvider.getObject();
        bean.fillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.MembershipSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/membershipSchemeController/prepareAdd")
    public ResponseEntity<Void> apiMembershipschemecontrollerPrepareadd() {
        MembershipSchemeController bean = membershipSchemeControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }
}
