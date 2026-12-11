package com.divudi.adapters.out.legacy.ws.common;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;
import java.util.Set;

@ApplicationPath(value = "api")
public class ApplicationConfig extends Application {

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public Set<Class<?>> getClasses() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getClasses — see lower::lir's module docs");
    }

    private void addRestResourceClasses(Set<Class<?>> resources) {
        resources.add(com.divudi.adapters.out.legacy.ws.channel.ChannelApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.channel.ChannelSpecialityApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.channel.CorsResponseFilter.class);
        resources.add(com.divudi.adapters.out.legacy.ws.clinical.ClinicalMetadataApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.clinical.FavouriteMedicineApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.ApiMembership.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.CapabilityStatementResource.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.CategoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.ConfigResource.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.LoginHistoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.PaymentSchemeApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.StaffApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.SubscriptionApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.UserManagementApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.common.UserRoleApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.fhir.Fhir.class);
        resources.add(com.divudi.adapters.out.legacy.ws.fhir.PatientFhirApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.BalanceHistoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.BillDataCorrectionApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.CostingData.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.DrawerApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.Finance.class);
        resources.add(com.divudi.adapters.out.legacy.ws.finance.Qb.class);
        resources.add(com.divudi.adapters.out.legacy.ws.forms.FormApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.institution.DepartmentApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.institution.InstitutionApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.institution.SiteApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationComponentApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationFeeApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationFormatApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationFullApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.InvestigationValidatorApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.investigation.ReportFormatApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.AdmissionChargeApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.AdmissionNumberApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.AdmissionSearchApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.ApiInward.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InpatientPackageApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardDiscountMatrixApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardDocumentTemplateApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardPriceAdjustmentApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardRoomApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardRoomCategoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.InwardRoomFacilityChargeApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.ItemRequestApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.PriceMatrixInwardApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.inward.TimedItemApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.AnalyzerTestApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.Lims.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.LimsMiddlewareController.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.MachineApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.MiddlewareController.class);
        resources.add(com.divudi.adapters.out.legacy.ws.lims.PatientSampleApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmaceuticalConfigApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmaceuticalItemApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyAdjustmentApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyBatchApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyBfdBackfillApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyDiscountApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyF15ReportApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyGrnBifdBackfillApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyItemApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyItemSupplierApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyPurchaseOrdersApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacySearchApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyTransferBifdBackfillApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.PharmacyTransferDeptTypeBackfillApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.StockHistoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pharmacy.WarmupApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.pricing.CollectingCentreFeesApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.sap.SapBillingApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.sap.SapInventoryApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.service.ItemMappingApi.class);
        resources.add(com.divudi.adapters.out.legacy.ws.service.ServiceApi.class);
    }
}
