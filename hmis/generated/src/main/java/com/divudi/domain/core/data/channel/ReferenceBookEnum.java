package com.divudi.domain.core.data.channel;

public enum ReferenceBookEnum {
    ChannelBook,
    LabBook,
    ;

    public String getLabel() {
        switch (this) {
            case ChannelBook:
                return "Agent Book";
            case LabBook:
                return "Lab Book";

        }
        return "Other";
    }
}
