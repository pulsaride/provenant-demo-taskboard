package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;

import com.divudi.domain.core.data.Sex;
import com.divudi.core.entity.Item;
import jakarta.persistence.EnumType;
import java.io.Serializable;
import jakarta.persistence.Column;

@Entity
public class TestFlag extends InvestigationItemValue implements Serializable {

    public TestFlag() {
    }

    @Enumerated(value = EnumType.STRING)
    Sex sex;

    @ManyToOne
    InvestigationItem investigationItemOfLabelType;

    @ManyToOne
    private InvestigationItem investigationItemOfValueType;

    @ManyToOne
    InvestigationItem investigationItemOfFlagType;

    @ManyToOne
    Item item;

    long fromAge;

    long toAge;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.flagMessage
    private String flagMessage;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.highMessage
    String highMessage;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.lowMessage
    String lowMessage;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.normalMessage
    String normalMessage;

    boolean displayFlagMessage;

    boolean displayHighMessage;

    boolean displayLowMessage;

    boolean displayNormalMessage;

    double fromVal;

    double toVal;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.maxPossibleValue
    private String maxPossibleValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: TestFlag.minPossibleValue
    private String minPossibleValue;

    public double getFromVal() {
        return fromVal;
    }

    public void setFromVal(double fromVal) {
        this.fromVal = fromVal;
    }

    public double getToVal() {
        return toVal;
    }

    public void setToVal(double toVal) {
        this.toVal = toVal;
    }

    public InvestigationItem getInvestigationItemOfLabelType() {
        return investigationItemOfLabelType;
    }

    public void setInvestigationItemOfLabelType(InvestigationItem investigationItemOfLabelType) {
        this.investigationItemOfLabelType = investigationItemOfLabelType;
    }

    public String getHighMessage() {
        return highMessage;
    }

    public void setHighMessage(String highMessage) {
        this.highMessage = highMessage;
    }

    public String getLowMessage() {
        return lowMessage;
    }

    public void setLowMessage(String lowMessage) {
        this.lowMessage = lowMessage;
    }

    public String getNormalMessage() {
        return normalMessage;
    }

    public void setNormalMessage(String normalMessage) {
        this.normalMessage = normalMessage;
    }

    public boolean isDisplayFlagMessage() {
        return displayFlagMessage;
    }

    public void setDisplayFlagMessage(boolean displayFlagMessage) {
        this.displayFlagMessage = displayFlagMessage;
    }

    public boolean isDisplayHighMessage() {
        return displayHighMessage;
    }

    public void setDisplayHighMessage(boolean displayHighMessage) {
        this.displayHighMessage = displayHighMessage;
    }

    public boolean isDisplayLowMessage() {
        return displayLowMessage;
    }

    public void setDisplayLowMessage(boolean displayLowMessage) {
        this.displayLowMessage = displayLowMessage;
    }

    public boolean isDisplayNormalMessage() {
        return displayNormalMessage;
    }

    public void setDisplayNormalMessage(boolean displayNormalMessage) {
        this.displayNormalMessage = displayNormalMessage;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Sex getSex() {
        return sex;
    }

    public void setSex(Sex sex) {
        this.sex = sex;
    }

    public long getFromAge() {
        return fromAge;
    }

    public void setFromAge(long fromAge) {
        this.fromAge = fromAge;
    }

    public long getToAge() {
        return toAge;
    }

    public void setToAge(long toAge) {
        this.toAge = toAge;
    }

    public String getFlagMessage() {
        return flagMessage;
    }

    public void setFlagMessage(String flagMessage) {
        this.flagMessage = flagMessage;
    }

    public InvestigationItem getInvestigationItemOfValueType() {
        return investigationItemOfValueType;
    }

    public void setInvestigationItemOfValueType(InvestigationItem investigationItemOfValueType) {
        this.investigationItemOfValueType = investigationItemOfValueType;
    }

    public InvestigationItem getInvestigationItemOfFlagType() {
        return investigationItemOfFlagType;
    }

    public void setInvestigationItemOfFlagType(InvestigationItem investigationItemOfFlagType) {
        this.investigationItemOfFlagType = investigationItemOfFlagType;
    }

    public String getMaxPossibleValue() {
        return maxPossibleValue;
    }

    public void setMaxPossibleValue(String maxPossibleValue) {
        this.maxPossibleValue = maxPossibleValue;
    }

    public String getMinPossibleValue() {
        return minPossibleValue;
    }

    public void setMinPossibleValue(String minPossibleValue) {
        this.minPossibleValue = minPossibleValue;
    }
}
