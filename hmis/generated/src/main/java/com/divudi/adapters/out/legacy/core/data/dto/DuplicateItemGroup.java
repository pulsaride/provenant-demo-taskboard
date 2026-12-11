package com.divudi.adapters.out.legacy.core.data.dto;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import com.divudi.core.data.dto.DuplicateItemDto;

public class DuplicateItemGroup implements Serializable {

    public DuplicateItemGroup() {
        this.items = new ArrayList<>();
    }

    public DuplicateItemGroup(MatchType matchType, String matchKey, List<DuplicateItemDto> items) {
        this.matchType = matchType;
        this.matchKey = matchKey;
        this.items = items != null ? items : new ArrayList<>();
    }

    private static final long serialVersionUID = 1L;

    private MatchType matchType;

    private String matchKey;

    private List<DuplicateItemDto> items;

    public String getMatchTypeLabel() {
        return matchType != null ? matchType.getLabel() : "";
    }

    public int getItemCount() {
        return items != null ? items.size() : 0;
    }

    public MatchType getMatchType() {
        return matchType;
    }

    public void setMatchType(MatchType matchType) {
        this.matchType = matchType;
    }

    public String getMatchKey() {
        return matchKey;
    }

    public void setMatchKey(String matchKey) {
        this.matchKey = matchKey;
    }

    public List<DuplicateItemDto> getItems() {
        return items;
    }

    public void setItems(List<DuplicateItemDto> items) {
        this.items = items;
    }

    public enum MatchType {
        CODE("Same Code"),
        BARCODE("Same Barcode"),
        NAME("Same Name"),
        FUZZY_NAME("Similar Name"),
        ;

        private MatchType(String label) {
            this.label = label;
        }
        private final String label;

        public String getLabel() {
            return label;
        }
    }
}
