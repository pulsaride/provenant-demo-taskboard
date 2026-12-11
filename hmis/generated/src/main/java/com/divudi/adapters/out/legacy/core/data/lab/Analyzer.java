package com.divudi.adapters.out.legacy.core.data.lab;

import com.divudi.adapters.out.legacy.core.data.lab.Dimension;

public enum Analyzer {
    Sysmex_XS_Series("Sysmex XS Series"),
    Dimension_Clinical_Chemistry_System("Dimension Clinical Chemistry System"),
    Gallery_Indiko("Gallery Indiko"),
    Celltac_MEK("Celltac MEK"),
    BA400("BA 400"),
    IndikoPlus("Indiko Plus"),
    BioRadD10("Bio-Rad D10"),
    MindrayBC5150("Mindray BC 5150"),
    MindrayCL1000i("Mindray CL-1000i"),
    SmartLytePlus("SmartLyte Plus"),
    SwelabLumi("Swelab Lumi"),
    HumaCount5D("HumaCount5D"),
    HumaLyte("HumaLyte"),
    HumaStar600("HumaStar600"),
    MaglumiX3HL7("Maglumi X3 HL7"),
    XL_200("XL 200"),
    AIA_360("AIA 360"),
    AutoLumo("AutoLumo"),
    ;

    private Analyzer(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return this.label;
    }

    public static Analyzer fromString(String text) {
        if (text != null) {
            for (Analyzer b : Analyzer.values()) {
                if (text.equalsIgnoreCase(b.label)) {
                    return b;
                }
            }
        }
        throw new IllegalArgumentException("No constant with text " + text + " found");
    }
}
