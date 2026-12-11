package com.divudi.core.entity.inward;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Lob;

import com.divudi.core.data.inward.BedStatus;
import com.divudi.core.entity.Category;
import jakarta.persistence.EnumType;
import java.io.Serializable;

@Entity
public class Room extends Category implements Serializable {

    @Enumerated(value = EnumType.STRING)
    @Column(name = "BED_STATUS")
    private BedStatus bedStatus = BedStatus.Available;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Room.svgChildView
    private String svgChildView;

    public BedStatus getBedStatus() {
        return bedStatus;
    }

    public void setBedStatus(BedStatus bedStatus) {
        this.bedStatus = bedStatus;
    }

    public String getSvgChildView() {
        return svgChildView;
    }

    public void setSvgChildView(String svgChildView) {
        this.svgChildView = svgChildView;
    }
}
