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
  selector: 'app-channel-payment-agency-bill-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="channelAgentPaymentBills()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-2">
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <button type="submit" [disabled]="submitting()">Search</button>
            <label>Agency</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ins" type="text" formControlName="ins" />
            <!-- TODO(widget-attributes): attributes bound to ins not reproduced: class, inputStyleClass -->
          </div>
          <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: table_attributes_unsupported (sortBy) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/pay-index">pay-index</button>
      <!-- TODO(f:ajax event=dateSelect process=tblBills update=tblBills toDate fromDate) bound to fromDate: ajax_process_target_unresolved:tblBills -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills update=tblBills toDate fromDate) bound to toDate: ajax_process_target_unresolved:tblBills -->
    </form>
  `,
})
export class ChannelPaymentAgencyBillSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    ins: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@3695)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@4196)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@4903)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@5611)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@6124)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@6652)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@7296)
  // TODO(nav): outcome "payment_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agency_bill_search.xhtml@7749)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-payment-agency-bill-search-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected channelAgentPaymentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.channelAgentPaymentBills
    // business logic not yet extracted for channelAgentPaymentBills — see eir::uir's module docs
    console.warn("channelAgentPaymentBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
