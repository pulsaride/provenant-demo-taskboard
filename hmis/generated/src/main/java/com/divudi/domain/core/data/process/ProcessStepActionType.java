package com.divudi.domain.core.data.process;

public enum ProcessStepActionType {
    COMPLETE_STEP("Complete Current Step"),
    COMPLETE_PROCESS("Complete Entire Process"),
    CANCEL_PROCESS("Cancel Process"),
    REJECT_PROCESS("Reject Process"),
    MOVE_TO_NEXT_STEP("Move to Next Step"),
    RETURN_TO_PREVIOUS_STEP("Return to Previous Step"),
    MOVE_TO_SPECIFIED_STEP("Move to a Specified Step"),
    PAUSE_PROCESS("Pause Entire Process"),
    ESCALATE_ISSUE("Escalate Issue"),
    CUSTOM_ACTION("Custom Action"),
    ;

    private ProcessStepActionType(String displayLabel) {
        this.displayLabel = displayLabel;
    }

    private final String displayLabel;

    public String getDisplayLabel() {
        return displayLabel;
    }
}
