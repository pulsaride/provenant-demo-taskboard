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
  selector: 'app-inward-search-surgery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchSurgery()" data-legacy-body>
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
        <!-- TODO(ui_text): panel_group_attribute:class -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>From Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
        <label>To Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="activeAdvanceOption" type="checkbox" formControlName="activeAdvanceOption" />
      <label for="activeAdvanceOption">Search All</label>
        <!-- TODO(widget-attributes): attributes bound to activeAdvanceOption not reproduced: class -->
        <button type="submit" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Bill No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" />
        <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
        <label>BHT No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="bhtNo" type="text" formControlName="bhtNo" />
        <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
        <label>Surgery Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="itemName" type="text" formControlName="itemName" />
        <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
        <label>Surgery Name</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape -->
        <label>Perfomed Doctor Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="staffName" type="text" formControlName="staffName" />
        <!-- TODO(widget-attributes): attributes bound to staffName not reproduced: autocomplete -->
        <label>Patient Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" />
        <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
        <label>Patient Phone</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientPhone" type="text" formControlName="patientPhone" />
        <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
        <label>Total</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <div class="ui-panel">
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:class) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
    </form>
  `,
})
export class InwardSearchSurgeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    activeAdvanceOption: [false],
    billNo: [''],
    bhtNo: [''],
    itemName: [''],
    staffName: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-inward-search-surgery-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected searchSurgery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchSurgery
    // business logic not yet extracted for searchSurgery — see eir::uir's module docs
    console.warn("searchSurgery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
