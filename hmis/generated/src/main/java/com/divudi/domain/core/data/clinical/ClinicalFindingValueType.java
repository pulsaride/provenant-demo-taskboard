package com.divudi.domain.core.data.clinical;

public enum ClinicalFindingValueType {
    PatientDiagnosis,
    PatientAllergy,
    PatientFoodAllergy,
    PatientPlasterAllergy,
    PatientOtherAllergy,
    PatientMedicine,
    PatientImage,
    PatientDiagnosticImage,
    PatientProcedure,
    VisitDiagnosis,
    VisitMedicine,
    VisitHistory,
    VisitExamination,
    VisitImage,
    VisitInvestigation,
    VisitDiagnosticImage,
    VisitDocument,
    VisitProcedure,
    VisitPrescription,
    VisitDischargeMedicine,
    PlanOfAction,
    VisitInvestigationResult,
    ;

    public static java.util.List<ClinicalFindingValueType> patientAllergyTypes() {
        return java.util.Arrays.asList(PatientAllergy, PatientFoodAllergy,
                PatientPlasterAllergy, PatientOtherAllergy);
    }

    public boolean isPatientAllergyType() {
        return (((this == PatientAllergy) || (this == PatientFoodAllergy)) || (this == PatientPlasterAllergy)) || (this == PatientOtherAllergy);
    }
}
