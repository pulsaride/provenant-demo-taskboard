package com.divudi.domain.core.data;

public enum UploadType {
    User_Signature("User Signature"),
    Lab_Report("Out Source Report"),
    Web_Image("Web Image"),
    Report_background_image("Report Background Image"),
    Background_Image("Background Image"),
    Diagnosis_Card_Template("Diagnosis Card Template"),
    Inward_Consent_Form("Consent Form"),
    Inward_Insurance_Document("Insurance Document"),
    Inward_Referral_Letter("Referral Letter"),
    Inward_GOP("GOP"),
    Inward_Other("Other Document"),
    PVC_Card_Front_Background("PVC Card Front Background"),
    PVC_Card_Back_Background("PVC Card Back Background"),
    Lab_Report_Page_Background("Lab Report Page Background"),
    ;

    private UploadType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
