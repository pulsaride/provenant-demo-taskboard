import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';

@Component({
  selector: 'app-opd-bill-payments',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Opd Bill Payment Search </label></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <label>Institution</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="institution" formControlName="institution">
                    <option [ngValue]="null">All</option>
                    @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, filter, placeholder -->
                  <label>Department</label>
                  <br>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="department" formControlName="department">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, placeholder -->
                  <div class="d-grid gap-2 mt-2">
                    <button type="button" (click)="searchOpdPayments()" [disabled]="submitting()">Search</button>
                    <button type="button" (click)="clearOpdBillSearchData()" [disabled]="submitting()">Clear</button>
                  </div>
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to opdBillController.payments not emitted: table_attributes_unsupported (column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=cmdFromInstitution update=cmdFromDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=my-2 ui-button-danger event=action process=btnClear update=searchKeyword) bound to opdBillController.clearOpdBillSearchData: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpdBillPaymentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly collectingCentresAndManagedInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected opdBillController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly opdBillControllerApi: OpdBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-opd-bill-payments-xhtml');
    this.opdBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('opdBillController.fromDate', error); },
    });
    this.opdBillControllerApi.getToDate().subscribe({
      next: (value) => { this.opdBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('opdBillController.toDate', error); },
    });
  }

  protected searchOpdPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: opdBillController.searchOpdPayments
    // business logic not yet extracted for searchOpdPayments — see eir::uir's module docs
    console.warn("searchOpdPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearOpdBillSearchData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: opdBillController.clearOpdBillSearchData
    // business logic not yet extracted for clearOpdBillSearchData — see eir::uir's module docs
    console.warn("clearOpdBillSearchData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
