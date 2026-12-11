package com.divudi.adapters.out.legacy.bean.membership;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.inject.Named;
import java.io.Serializable;

@Named
@SessionScope
public class MembershipController implements Serializable {

    public MembershipController() {
    }

    private int membershipAdminIndex;

    public int getMembershipAdminIndex() {
        return membershipAdminIndex;
    }

    public void setMembershipAdminIndex(int membershipAdminIndex) {
        this.membershipAdminIndex = membershipAdminIndex;
    }

    public String navigateToMembershipAnalyticsIndex() {
        return "/membership/analytics/index?faces-redirect=true";
    }

    public String navigateToMembershipAdministrationIndex() {
        return "/membership/admin/index?faces-redirect=true";
    }

    public String navigateToManageMembershipScheme() {
        return "/membership/admin/membership_scheme?faces-redirect=true";
    }

    public String navigateToManageRelationships() {
        return "/membership/admin/relationships?faces-redirect=true";
    }
}
