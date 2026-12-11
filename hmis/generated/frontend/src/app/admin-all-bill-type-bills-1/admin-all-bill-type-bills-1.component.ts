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
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-admin-all-bill-type-bills-1',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">All Bills</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Duplicate Bill Numbers</label></span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_incomplete_row -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                <label>Bill Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="billType" formControlName="billType">
                  <option [ngValue]="null">Select Bill Type</option>
                  @for (item of billTypesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <button type="button" (click)="createDuplicateBillTableByBillType()" [disabled]="submitting()">Process</button>
                <button type="button" (click)="createBillTable()" [disabled]="submitting()">Process All</button>
                <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class AdminAllBillTypeBills1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected dataAdministrationController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-admin-all-bill-type-bills-1-xhtml');
    this.dataAdministrationControllerApi.getFromDate().subscribe({
      next: (value) => { this.dataAdministrationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.fromDate', error); },
    });
    this.dataAdministrationControllerApi.getToDate().subscribe({
      next: (value) => { this.dataAdministrationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.toDate', error); },
    });
    this.enumControllerApi.getBillTypes$2().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~2 items', error); },
    });
  }

  protected createDuplicateBillTableByBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: dataAdministrationController.createDuplicateBillTableByBillType
    // business logic not yet extracted for createDuplicateBillTableByBillType — see eir::uir's module docs
    console.warn("createDuplicateBillTableByBillType: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createBillTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: dataAdministrationController.createBillTable
    // business logic not yet extracted for createBillTable — see eir::uir's module docs
    console.warn("createBillTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
