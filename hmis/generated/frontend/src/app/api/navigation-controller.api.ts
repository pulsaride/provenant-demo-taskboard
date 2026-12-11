// Typed client of the REST endpoints that replace the JSF backing bean `navigationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class NavigationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/navigationController/navigateToAdminDoctorConsultant */
  navigateToAdminDoctorConsultant(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToAdminDoctorConsultant', null);
  }

  /** POST /api/navigationController/navigateToAdminDoctorSpeciality */
  navigateToAdminDoctorSpeciality(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToAdminDoctorSpeciality', null);
  }

  /** POST /api/navigationController/navigateToAdminStaffSignature */
  navigateToAdminStaffSignature(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToAdminStaffSignature', null);
  }

  /** POST /api/navigationController/navigateToAdminUserStaff */
  navigateToAdminUserStaff(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToAdminUserStaff', null);
  }

  /** POST /api/navigationController/navigateToArea */
  navigateToArea(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToArea', null);
  }

  /** POST /api/navigationController/navigateToBankingBranch */
  navigateToBankingBranch(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToBankingBranch', null);
  }

  /** POST /api/navigationController/navigateToCollectingCenter */
  navigateToCollectingCenter(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToCollectingCenter', null);
  }

  /** POST /api/navigationController/navigateToCreditCompany */
  navigateToCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToCreditCompany', null);
  }

  /** POST /api/navigationController/navigateToCreditCompanyUpload */
  navigateToCreditCompanyUpload(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToCreditCompanyUpload', null);
  }

  /** POST /api/navigationController/navigateToDepartmentBulkDelete */
  navigateToDepartmentBulkDelete(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToDepartmentBulkDelete', null);
  }

  /** POST /api/navigationController/navigateToDoctorSpecilaity */
  navigateToDoctorSpecilaity(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToDoctorSpecilaity', null);
  }

  /** POST /api/navigationController/navigateToHome */
  navigateToHome(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToHome', null);
  }

  /** POST /api/navigationController/navigateToInstitutionBranch */
  navigateToInstitutionBranch(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToInstitutionBranch', null);
  }

  /** POST /api/navigationController/navigateToInstitutionBulkDelete */
  navigateToInstitutionBulkDelete(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToInstitutionBulkDelete', null);
  }

  /** POST /api/navigationController/navigateToListBankAccounts */
  navigateToListBankAccounts(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToListBankAccounts', null);
  }

  /** POST /api/navigationController/navigateToListBanks */
  navigateToListBanks(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToListBanks', null);
  }

  /** POST /api/navigationController/navigateToManageBanks */
  navigateToManageBanks(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToManageBanks', null);
  }

  /** POST /api/navigationController/navigateToManageDepartment */
  navigateToManageDepartment(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToManageDepartment', null);
  }

  /** POST /api/navigationController/navigateToManageDepartmentAll */
  navigateToManageDepartmentAll(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToManageDepartmentAll', null);
  }

  /** POST /api/navigationController/navigateToManageInstitution */
  navigateToManageInstitution(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToManageInstitution', null);
  }

  /** POST /api/navigationController/navigateToManageSite */
  navigateToManageSite(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToManageSite', null);
  }

  /** POST /api/navigationController/navigateToMembershipPaymentMethodAllowed */
  navigateToMembershipPaymentMethodAllowed(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipPaymentMethodAllowed', null);
  }

  /** POST /api/navigationController/navigateToMembershipSchemeDiscountChannelingByDepartment */
  navigateToMembershipSchemeDiscountChannelingByDepartment(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipSchemeDiscountChannelingByDepartment', null);
  }

  /** POST /api/navigationController/navigateToMembershipSchemeDiscountInward */
  navigateToMembershipSchemeDiscountInward(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipSchemeDiscountInward', null);
  }

  /** POST /api/navigationController/navigateToMembershipSchemeDiscountOpdByCategory */
  navigateToMembershipSchemeDiscountOpdByCategory(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipSchemeDiscountOpdByCategory', null);
  }

  /** POST /api/navigationController/navigateToMembershipSchemeDiscountOpdByDepartment */
  navigateToMembershipSchemeDiscountOpdByDepartment(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipSchemeDiscountOpdByDepartment', null);
  }

  /** POST /api/navigationController/navigateToMembershipSchemeDiscountPharmacyByCategory */
  navigateToMembershipSchemeDiscountPharmacyByCategory(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToMembershipSchemeDiscountPharmacyByCategory', null);
  }

  /** POST /api/navigationController/navigateToPaymentMethodAllowed */
  navigateToPaymentMethodAllowed(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentMethodAllowed', null);
  }

  /** POST /api/navigationController/navigateToPaymentMethodDiscountOpdByCategory */
  navigateToPaymentMethodDiscountOpdByCategory(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentMethodDiscountOpdByCategory', null);
  }

  /** POST /api/navigationController/navigateToPaymentMethodDiscountOpdByDepartment */
  navigateToPaymentMethodDiscountOpdByDepartment(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentMethodDiscountOpdByDepartment', null);
  }

  /** POST /api/navigationController/navigateToPaymentMethodDiscountOpdByItem */
  navigateToPaymentMethodDiscountOpdByItem(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentMethodDiscountOpdByItem', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountChannel */
  navigateToPaymentSchemeDiscountChannel(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountChannel', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountOpdBtCategory */
  navigateToPaymentSchemeDiscountOpdBtCategory(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountOpdBtCategory', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountOpdByDepartment */
  navigateToPaymentSchemeDiscountOpdByDepartment(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountOpdByDepartment', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountOpdByItem */
  navigateToPaymentSchemeDiscountOpdByItem(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountOpdByItem', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountOpdBySite */
  navigateToPaymentSchemeDiscountOpdBySite(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountOpdBySite', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountPharmacyByCategory */
  navigateToPaymentSchemeDiscountPharmacyByCategory(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountPharmacyByCategory', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountforCreditCompany */
  navigateToPaymentSchemeDiscountforCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountforCreditCompany', null);
  }

  /** POST /api/navigationController/navigateToPaymentSchemeDiscountforCreditCompanyItems */
  navigateToPaymentSchemeDiscountforCreditCompanyItems(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPaymentSchemeDiscountforCreditCompanyItems', null);
  }

  /** POST /api/navigationController/navigateToPersonInstitution */
  navigateToPersonInstitution(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToPersonInstitution', null);
  }

  /** POST /api/navigationController/navigateToReportInward */
  navigateToReportInward(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToReportInward', null);
  }

  /** POST /api/navigationController/navigateToReportOpd */
  navigateToReportOpd(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToReportOpd', null);
  }

  /** POST /api/navigationController/navigateToStaffBulkDelete */
  navigateToStaffBulkDelete(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToStaffBulkDelete', null);
  }

  /** POST /api/navigationController/navigateToStaffList */
  navigateToStaffList(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToStaffList', null);
  }

  /** POST /api/navigationController/navigateToStaffSignature */
  navigateToStaffSignature(): Observable<void> {
    return this.http.post<void>('/api/navigationController/navigateToStaffSignature', null);
  }
}
