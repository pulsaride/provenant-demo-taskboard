import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-purchase-order-list-for-recieve',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPoTablePharmacy()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel" style="min-width: 100%;">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label>Purchase Order List</label>
              <table>
                <tbody>
                  <tr>
                    <td><label>From Date</label></td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="fromDate" type="text" formControlName="fromDate" />
                      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                    </td>
                    <td><label>To Date</label></td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="toDate" type="text" formControlName="toDate" />
                      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                    </td>
                    <td>
                      <button type="submit" [disabled]="submitting()">Search</button>
                    </td>
                  </tr>
                  <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td><label>Distributor</label></td>
                    <td><label>Po Number</label></td>
                    <td><label>Po Value</label></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="toInstitution" type="text" formControlName="toInstitution" />
                      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="billNo" type="text" formControlName="billNo" />
                      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="netTotal" type="text" formControlName="netTotal" />
                      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                    </td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content"></div>
        </div>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
      }
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-grn">pharmacy-wholesale-pharmacy-grn</button>
    </form>
  `,
})
export class PharmacyPurchaseOrderListForRecieveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    toInstitution: [''],
    billNo: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_po" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_order_list_for_recieve.xhtml@2822)
  // TODO(nav): outcome "pharmacy_reprint_po" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_order_list_for_recieve.xhtml@3958)
  // TODO(nav): outcome "pharmacy_reprint_po" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_order_list_for_recieve.xhtml@4871)
  // TODO(nav): outcome "pharmacy_reprint_po" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_order_list_for_recieve.xhtml@5256)
  // TODO(nav): outcome "pharmacy_reprint_po" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_order_list_for_recieve.xhtml@5627)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-wholesale-pharmacy-purchase-order-list-for-recieve-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createPoTablePharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createPoTablePharmacy
    // business logic not yet extracted for createPoTablePharmacy — see eir::uir's module docs
    console.warn("createPoTablePharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
