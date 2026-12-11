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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReorderControllerApi } from '../api/reorder-controller.api';
import { BillType, DepartmentListMethod, ReorderControllerUserSelectedItemsView, ReorderControllerUserSelectedReordersView } from '../api/models';

@Component({
  selector: 'app-auto-ordering-by-selected-items',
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
        @for (usr of reorderController.userSelectedReorders; track $index) {
      <!-- TODO(widget): element bound to reorderController.userSelectedReorders not emitted: not_modelled_in_repeat -->
        }
        @for (usi of reorderController.userSelectedItems; track $index) {
      <!-- TODO(widget): element bound to reorderController.userSelectedItems not emitted: not_modelled_in_repeat -->
        }
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Auto ordering by items below Reorder Level</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Ordering</span></div>
              <div class="ui-panel-content">
                <table>
                  <tbody>
                    <tr>
                      <td><label>Ordering Date</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="orderingDate" type="text" formControlName="orderingDate" />
                        <!-- TODO(widget-attributes): attributes bound to orderingDate not reproduced: pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td><label>Expected Delivery Date</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="expectedDeliveryDate" type="text" formControlName="expectedDeliveryDate" />
                        <!-- TODO(widget-attributes): attributes bound to expectedDeliveryDate not reproduced: pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td><label>Next Delivery Date</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="nextDeliveryDate" type="text" formControlName="nextDeliveryDate" />
                        <!-- TODO(widget-attributes): attributes bound to nextDeliveryDate not reproduced: pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td><label>Days to Order</label></td>
                      <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Analysis</span></div>
              <div class="ui-panel-content">
                <table>
                  <tbody>
                    <tr>
                      <td><label>From</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td><label>To</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td><label>Bill types</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="billTypes" formControlName="billTypes" multiple>
                          <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Department List Method</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="departmentListMethod" formControlName="departmentListMethod">
                          @for (item of departmentListMethodsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Actions</label></span></div>
              <div class="ui-panel-content">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Order Request</label></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_incomplete_row -->
                    <label>Supplier</label>
                    <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:source_shape -->
                    <label>For</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="department" formControlName="department">
                      @for (item of institutionDepatrmentsOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <button type="button" (click)="createPharmacyOrderRequest()" [disabled]="submitting()">Create</button>
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Transfer Request</label></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_incomplete_row -->
                    <label>From</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="fromDepartment" formControlName="fromDepartment">
                      @for (item of institutionDepatrmentsOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <label>To</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="toDepartment" formControlName="toDepartment">
                      @for (item of institutionDepatrmentsOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <button type="button" (click)="createPharmacyTransferRequest()" [disabled]="submitting()">Create</button>
                  </div>
                </div>
              </div>
            </div>
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="button" (click)="generateReorders()" [disabled]="submitting()">Generate Reorders</button>
                  </td>
                  <td>
                    <button type="button" (click)="fillReorders()" [disabled]="submitting()">Fill All Items</button>
                  </td>
                  <td>
                    <button type="button" (click)="fillReordersForRequiredItems()" [disabled]="submitting()">Fill Required Items</button>
                  </td>
                  <td>
                    <button type="button" (click)="saveReorders()" [disabled]="submitting()">Save Reorders</button>
                  </td>
                  <td>
                    <!-- TODO(widget): p:selectBooleanButton bound to readOnly not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
                  </td>
                </tr>
              </tbody>
            </table>
      <!-- TODO(widget): p:dataTable bound to reorderController.itemReorders not emitted: table_attributes_unsupported (columnGroup, editMode, editable, subTable) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/item-stock-history">item-stock-history</button>
      <!-- TODO(p:ajax event= update=tbl) bound to reorderController.readOnly: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AutoOrderingBySelectedItemsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentListMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    orderingDate: [null as string | null],
    expectedDeliveryDate: [null as string | null],
    nextDeliveryDate: [null as string | null],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billTypes: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    departmentListMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  protected enumController: { pharmacyBillTypes: BillType[]; departmentListMethods: Record<string, string>[] } = { pharmacyBillTypes: [], departmentListMethods: [] };

  protected reorderController: { orderingDate: string | null; expectedDeliveryDate: string | null; nextDeliveryDate: string | null; fromDate: string | null; toDate: string | null; billTypes: BillType[]; departmentListMethod: DepartmentListMethod | null; readOnly: boolean | null; userSelectedReorders: ReorderControllerUserSelectedReordersView[]; userSelectedItems: ReorderControllerUserSelectedItemsView[] } = { orderingDate: null, expectedDeliveryDate: null, nextDeliveryDate: null, fromDate: null, toDate: null, billTypes: [], departmentListMethod: null, readOnly: null, userSelectedReorders: [], userSelectedItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reorderControllerApi: ReorderControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-auto-ordering-by-selected-items-xhtml');
    this.reorderControllerApi.getOrderingDate().subscribe({
      next: (value) => { this.reorderController.orderingDate = value; if (value != null) { this.form.patchValue({ orderingDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.orderingDate', error); },
    });
    this.reorderControllerApi.getExpectedDeliveryDate().subscribe({
      next: (value) => { this.reorderController.expectedDeliveryDate = value; if (value != null) { this.form.patchValue({ expectedDeliveryDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.expectedDeliveryDate', error); },
    });
    this.reorderControllerApi.getNextDeliveryDate().subscribe({
      next: (value) => { this.reorderController.nextDeliveryDate = value; if (value != null) { this.form.patchValue({ nextDeliveryDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.nextDeliveryDate', error); },
    });
    this.reorderControllerApi.getFromDate().subscribe({
      next: (value) => { this.reorderController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.fromDate', error); },
    });
    this.reorderControllerApi.getToDate().subscribe({
      next: (value) => { this.reorderController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.toDate', error); },
    });
    this.reorderControllerApi.getBillTypes().subscribe({
      next: (value) => { this.reorderController.billTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.billTypes', error); },
    });
    this.enumControllerApi.getPharmacyBillTypes().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypes', error); },
    });
    this.reorderControllerApi.getDepartmentListMethod().subscribe({
      next: (value) => { this.reorderController.departmentListMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.departmentListMethod', error); },
    });
    this.enumControllerApi.getDepartmentListMethods().subscribe({
      next: (value) => { this.enumController.departmentListMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.departmentListMethods', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.departmentController.institutionDepatrments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments', error); },
    });
    this.reorderControllerApi.getReadOnly().subscribe({
      next: (value) => { this.reorderController.readOnly = value; /* TODO(read): scalar_control_not_proven: reorderController.readOnly */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.readOnly', error); },
    });
    this.reorderControllerApi.getUserSelectedReorders().subscribe({
      next: (value) => { this.reorderController.userSelectedReorders = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.userSelectedReorders', error); },
    });
    this.reorderControllerApi.getUserSelectedItems().subscribe({
      next: (value) => { this.reorderController.userSelectedItems = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.userSelectedItems', error); },
    });
    this.enumControllerApi.getDepartmentListMethods().subscribe({
      next: (value) => { this.departmentListMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.departmentListMethods items', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('departmentListMethod', this.departmentListMethodsOptions(), (item) => item.value);
    this.defaultFirstOption('department', this.institutionDepatrmentsOptions(), (item) => item.value);
    this.defaultFirstOption('fromDepartment', this.institutionDepatrmentsOptions(), (item) => item.value);
    this.defaultFirstOption('toDepartment', this.institutionDepatrmentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createPharmacyOrderRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createPharmacyOrderRequest
    // business logic not yet extracted for createPharmacyOrderRequest — see eir::uir's module docs
    console.warn("createPharmacyOrderRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/auto_ordering_by_selected_items.xhtml)
    this.submitting.set(false);
  }

  protected createPharmacyTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createPharmacyTransferRequest
    // business logic not yet extracted for createPharmacyTransferRequest — see eir::uir's module docs
    console.warn("createPharmacyTransferRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/auto_ordering_by_selected_items.xhtml)
    this.submitting.set(false);
  }

  protected generateReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.generateReorders
    // business logic not yet extracted for generateReorders — see eir::uir's module docs
    console.warn("generateReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.fillReorders
    // business logic not yet extracted for fillReorders — see eir::uir's module docs
    console.warn("fillReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillReordersForRequiredItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.fillReordersForRequiredItems
    // business logic not yet extracted for fillReordersForRequiredItems — see eir::uir's module docs
    console.warn("fillReordersForRequiredItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.saveReorders
    // business logic not yet extracted for saveReorders — see eir::uir's module docs
    console.warn("saveReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
