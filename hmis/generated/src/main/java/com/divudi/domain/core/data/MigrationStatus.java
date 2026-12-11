package com.divudi.domain.core.data;

public enum MigrationStatus {
    PENDING("Pending", "Migration is waiting to be executed"),
    EXECUTING("Executing", "Migration is currently running"),
    SUCCESS("Success", "Migration completed successfully"),
    FAILED("Failed", "Migration failed during execution"),
    ROLLED_BACK("Rolled Back", "Migration was successfully rolled back"),
    ROLLBACK_FAILED("Rollback Failed", "Migration rollback failed"),
    ;

    private MigrationStatus(String label, String description) {
        this.label = label;
        this.description = description;
    }

    private final String label;

    private final String description;

    public String getLabel() {
        return label;
    }

    public String getDescription() {
        return description;
    }

    public boolean isCompleted() {
        return (((this == SUCCESS) || (this == FAILED)) || (this == ROLLED_BACK)) || (this == ROLLBACK_FAILED);
    }

    public boolean isActive() {
        return this == EXECUTING;
    }

    public boolean isSuccessful() {
        return this == SUCCESS;
    }

    public boolean isFailed() {
        return (this == FAILED) || (this == ROLLBACK_FAILED);
    }

    public String getCssClass() {
        switch (this) {
            case SUCCESS:
                return "text-success";
            case FAILED:
            case ROLLBACK_FAILED:
                return "text-danger";
            case EXECUTING:
                return "text-info";
            case ROLLED_BACK:
                return "text-warning";
            case PENDING:
            default:
                return "text-muted";
        }
    }

    public String getIconClass() {
        switch (this) {
            case SUCCESS:
                return "fa fa-check-circle";
            case FAILED:
            case ROLLBACK_FAILED:
                return "fa fa-exclamation-circle";
            case EXECUTING:
                return "fa fa-spinner fa-spin";
            case ROLLED_BACK:
                return "fa fa-undo";
            case PENDING:
            default:
                return "fa fa-clock-o";
        }
    }
}
