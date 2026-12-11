package com.divudi.domain.core.data;

import java.io.Serializable;

public class EmailRecipientCandidate implements Serializable {

    public EmailRecipientCandidate() {
    }

    public EmailRecipientCandidate(String label, String email, String sourceType) {
        this();
        this.label = label;
        this.email = email;
        this.sourceType = sourceType;
    }

    private static final long serialVersionUID = 1L;

    private String label;

    private String email;

    private String sourceType;

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSourceType() {
        return sourceType;
    }

    public void setSourceType(String sourceType) {
        this.sourceType = sourceType;
    }

    @Override
    public String toString() {
        return ((label + " <") + email) + ">";
    }
}
