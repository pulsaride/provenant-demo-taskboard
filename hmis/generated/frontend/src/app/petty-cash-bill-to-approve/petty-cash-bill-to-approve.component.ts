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
import { SearchControllerCreatePettyCashToApproveTableRequest } from '../api/models';

@Component({
  selector: 'app-petty-cash-bill-to-approve',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPettyCashToApproveTable()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div style="line-height: 40px;"><label class="mx-4">Petty Cash Bill Search To Approved</label><!-- TODO(ui_text): command_text_not_carried --></div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <button type="submit" [disabled]="submitting()">Search </button>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pay-index">pay-index</button>
      <!-- TODO(p:commandButton class=ui-button-success event=action onclick=if (!confirm(&#39;Are you sure you want to approve this ?&#39;))                                                                      return false;) bound to pettyCashBillController.approveBill: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PettyCashBillToApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-petty-cash-bill-to-approve-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createPettyCashToApproveTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreatePettyCashToApproveTableRequest;
    this.searchControllerApi.createPettyCashToApproveTable(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPettyCashToApproveTable', error);
        this.submitting.set(false);
      },
    });
  }
}
