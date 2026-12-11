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
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillClassType, BillType } from '../api/models';

@Component({
  selector: 'app-billfee-type-summery',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Type Summary</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Fill</span></div>
                      <div class="ui-panel-content">
                        <table>
                          <tbody>
                            <tr>
                              <td><label>From</label></td>
                              <td>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="fromDate" type="text" formControlName="fromDate" />
                                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                              </td>
                            </tr>
                            <tr>
                              <td><label>To</label></td>
                              <td>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="toDate" type="text" formControlName="toDate" />
                                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                              </td>
                            </tr>
                            <tr>
                              <td><label>Department</label></td>
                              <td>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="department" formControlName="department">
                                  <option [ngValue]="null">All Departments</option>
                                  @for (item of itemsOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td><label>Type</label></td>
                              <td>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="billType" formControlName="billType">
                                  <option [ngValue]="null">All Types</option>
                                  @for (item of billTypesOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td><label>Billed/Cancelled/Refunded</label></td>
                              <td>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="billClassType" formControlName="billClassType">
                                  <option [ngValue]="null">All Types</option>
                                  @for (item of billClassTypesOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td><label>User</label></td>
                              <td>
                                <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:source_shape (inputStyle) -->
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <table>
                          <tbody>
                            <tr>
                              <td>
                                <button type="button" class="noPrintButton" (click)="fillBillFeeTypeSummery()" [disabled]="submitting()">Process </button>
                              </td>
                              <td>
                                <button type="button" class="noPrintButton" (click)="clearSearchFIelds()" [disabled]="submitting()">Clear </button>
                              </td>
                              <td><!-- TODO(ui_text): command_text_not_carried --></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Data</span></div>
                      <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to billSearch.billSummeries not emitted: table_attributes_unsupported (column:sortBy) -->
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=dateSelect process=tblBills  cmbUser update=tblBills toDate fromDate) bound to fromDate: ajax_process_target_unresolved:tblBills -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills cmbUser update=tblBills toDate fromDate) bound to toDate: ajax_process_target_unresolved:tblBills -->
    </form>
  `,
})
export class BillfeeTypeSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billClassTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billSearch: { fromDate: string | null; toDate: string | null; billType: BillType | null; billClassType: BillClassType | null } = { fromDate: null, toDate: null, billType: null, billClassType: null };

  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-income-billfee-type-summery-xhtml');
    this.billSearchApi.getFromDate().subscribe({
      next: (value) => { this.billSearch.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.fromDate', error); },
    });
    this.billSearchApi.getToDate().subscribe({
      next: (value) => { this.billSearch.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.toDate', error); },
    });
    this.billSearchApi.getBillType().subscribe({
      next: (value) => { this.billSearch.billType = value;  },
      error: (error: unknown) => { console.error('billSearch.billType', error); },
    });
    this.billSearchApi.getBillClassType().subscribe({
      next: (value) => { this.billSearch.billClassType = value;  },
      error: (error: unknown) => { console.error('billSearch.billClassType', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.enumController.billClassTypes = value;  },
      error: (error: unknown) => { console.error('enumController.billClassTypes', error); },
    });
    this.enumControllerApi.getBillTypes$2().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~2 items', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.billClassTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billClassTypes items', error); },
    });
  }

  protected fillBillFeeTypeSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billSearch.fillBillFeeTypeSummery
    // business logic not yet extracted for fillBillFeeTypeSummery — see eir::uir's module docs
    console.warn("fillBillFeeTypeSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSearchFIelds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billSearch.clearSearchFIelds
    // business logic not yet extracted for clearSearchFIelds — see eir::uir's module docs
    console.warn("clearSearchFIelds: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
