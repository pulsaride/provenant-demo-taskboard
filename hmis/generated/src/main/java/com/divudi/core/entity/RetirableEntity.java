package com.divudi.core.entity;

import java.util.Date;

public interface RetirableEntity {

    void setRetired(boolean retired);

    boolean isRetired();

    void setRetiredAt(Date retiredAt);

    Date getRetiredAt();

    void setRetirer(WebUser retirer);

    WebUser getRetirer();

    void setRetireComments(String comments);

    String getRetireComments();
}
