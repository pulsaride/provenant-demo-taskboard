// Typed client of the REST endpoints that replace the JSF backing bean `tokenController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenControllerCallTokenRequest, TokenControllerFillPharmacyTokensCalledCounterWiseRequest, TokenControllerFillPharmacyTokensCompletedRequest, TokenControllerFillPharmacyTokensRequest, TokenControllerLogoutFromTvScreenRequest, TokenControllerNavigateToNewPharmacyBillForCashierRequest, TokenControllerNavigateToNewPharmacyRetailSaleRequest, TokenControllerNavigateToSaleForCashierRequest, TokenControllerNavigateToSettlePharmacyPreBillRequest, TokenControllerToggleCalledStatusRequest, TokenControllerToggleCompletedStatusAndRefreshPharmacyTokensRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TokenControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/tokenController/callToken */
  callToken(body: TokenControllerCallTokenRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/callToken', body);
  }

  /** POST /api/tokenController/fillPharmacyTokens */
  fillPharmacyTokens(body: TokenControllerFillPharmacyTokensRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/fillPharmacyTokens', body);
  }

  /** POST /api/tokenController/fillPharmacyTokensCalledCounterWise */
  fillPharmacyTokensCalledCounterWise(body: TokenControllerFillPharmacyTokensCalledCounterWiseRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/fillPharmacyTokensCalledCounterWise', body);
  }

  /** POST /api/tokenController/fillPharmacyTokensCompleted */
  fillPharmacyTokensCompleted(body: TokenControllerFillPharmacyTokensCompletedRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/fillPharmacyTokensCompleted', body);
  }

  /** POST /api/tokenController/fillSaleForCashierCalledBillsTokens */
  fillSaleForCashierCalledBillsTokens(): Observable<void> {
    return this.http.post<void>('/api/tokenController/fillSaleForCashierCalledBillsTokens', null);
  }

  /** POST /api/tokenController/logoutFromTvScreen */
  logoutFromTvScreen(body: TokenControllerLogoutFromTvScreenRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/logoutFromTvScreen', body);
  }

  /** POST /api/tokenController/navigateToCreateNewPharmacyToken */
  navigateToCreateNewPharmacyToken(): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToCreateNewPharmacyToken', null);
  }

  /** POST /api/tokenController/navigateToManagePharmacyTokensCalled */
  navigateToManagePharmacyTokensCalled(): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToManagePharmacyTokensCalled', null);
  }

  /** POST /api/tokenController/navigateToManagePharmacyTokensCalledByCounter */
  navigateToManagePharmacyTokensCalledByCounter(): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToManagePharmacyTokensCalledByCounter', null);
  }

  /** POST /api/tokenController/navigateToManagePharmacyTokensCompleted */
  navigateToManagePharmacyTokensCompleted(): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToManagePharmacyTokensCompleted', null);
  }

  /** POST /api/tokenController/navigateToNewPharmacyBillForCashier */
  navigateToNewPharmacyBillForCashier(body: TokenControllerNavigateToNewPharmacyBillForCashierRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToNewPharmacyBillForCashier', body);
  }

  /** POST /api/tokenController/navigateToNewPharmacyRetailSale */
  navigateToNewPharmacyRetailSale(body: TokenControllerNavigateToNewPharmacyRetailSaleRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToNewPharmacyRetailSale', body);
  }

  /** POST /api/tokenController/navigateToSaleForCashier */
  navigateToSaleForCashier(body: TokenControllerNavigateToSaleForCashierRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToSaleForCashier', body);
  }

  /** POST /api/tokenController/navigateToSettlePharmacyPreBill */
  navigateToSettlePharmacyPreBill(body: TokenControllerNavigateToSettlePharmacyPreBillRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToSettlePharmacyPreBill', body);
  }

  /** POST /api/tokenController/navigateToTokenIndex */
  navigateToTokenIndex(): Observable<void> {
    return this.http.post<void>('/api/tokenController/navigateToTokenIndex', null);
  }

  /** POST /api/tokenController/toggleCalledStatus */
  toggleCalledStatus(body: TokenControllerToggleCalledStatusRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/toggleCalledStatus', body);
  }

  /** POST /api/tokenController/toggleCompletedStatusAndRefreshPharmacyTokens */
  toggleCompletedStatusAndRefreshPharmacyTokens(body: TokenControllerToggleCompletedStatusAndRefreshPharmacyTokensRequest): Observable<void> {
    return this.http.post<void>('/api/tokenController/toggleCompletedStatusAndRefreshPharmacyTokens', body);
  }
}
