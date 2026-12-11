package com.divudi.adapters.out.legacy.core.data.membership;

import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.membership.MembershipScheme;
import java.util.ArrayList;
import java.util.List;

public class OpdMemberShip {

    MembershipScheme membershipScheme;

    List<PriceMatrix> priceMatrixs;

    public MembershipScheme getMembershipScheme() {
        return membershipScheme;
    }

    public void setMembershipScheme(MembershipScheme membershipScheme) {
        this.membershipScheme = membershipScheme;
    }

    public List<PriceMatrix> getPriceMatrixs() {
        if (priceMatrixs == null) {
            priceMatrixs = new ArrayList<>();
        }
        return priceMatrixs;
    }

    public void setPriceMatrixs(List<PriceMatrix> priceMatrixs) {
        this.priceMatrixs = priceMatrixs;
    }
}
