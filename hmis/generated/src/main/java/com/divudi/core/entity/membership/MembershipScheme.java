package com.divudi.core.entity.membership;

import jakarta.persistence.Entity;

import com.divudi.core.entity.Category;

@Entity
public class MembershipScheme extends Category {

    public boolean isCorporate() {
        return getInstitution() != null;
    }
}
