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
  selector: 'app-inward-search-provisional',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
        <div class="ui-panel" style="height: 100vh">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Provisional Bills</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
                  <label>From</label>
                  <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                  <label>To</label>
                  <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                  <button type="button" (click)="createInwardProvisionalBills()" [disabled]="submitting()">Search Bills</button>
                  <button type="button" (click)="createCancelledInwardFinalBills()" [disabled]="submitting()">Search Cancelled Bills</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <label>Bill No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>BHT No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="bhtNo" type="text" formControlName="bhtNo" />
                  <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                  <label>Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientName" type="text" formControlName="patientName" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                  <label>MRN / PHN No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="number" type="text" formControlName="number" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                  <label>Telephone</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientPhone" type="text" formControlName="patientPhone" />
                  <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                  <label>Gross Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="total" type="text" formControlName="total" />
                  <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-provisional-bill-edit">inward-provisional-bill-edit</button>
    </form>
  `,
})
export class InwardSearchProvisionalComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    number: [''],
    patientPhone: [''],
    total: [''],
    netTotal: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-search-provisional-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createInwardProvisionalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createInwardProvisionalBills
    // business logic not yet extracted for createInwardProvisionalBills — see eir::uir's module docs
    console.warn("createInwardProvisionalBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCancelledInwardFinalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createCancelledInwardFinalBills
    // business logic not yet extracted for createCancelledInwardFinalBills — see eir::uir's module docs
    console.warn("createCancelledInwardFinalBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
