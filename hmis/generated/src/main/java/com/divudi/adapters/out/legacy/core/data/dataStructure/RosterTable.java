package com.divudi.adapters.out.legacy.core.data.dataStructure;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class RosterTable implements Serializable {

    public RosterTable() {
        this.dates = new ArrayList<>();
        this.rows = new ArrayList<>();
        this.warnings = new ArrayList<>();
    }

    private List<Date> dates;

    private List<RosterRow> rows;

    private List<String> warnings;

    public List<Date> getDates() {
        return dates;
    }

    public void setDates(List<Date> dates) {
        this.dates = dates;
    }

    public List<RosterRow> getRows() {
        return rows;
    }

    public void setRows(List<RosterRow> rows) {
        this.rows = rows;
    }

    public List<String> getWarnings() {
        return warnings;
    }

    public void setWarnings(List<String> warnings) {
        this.warnings = warnings;
    }
}
