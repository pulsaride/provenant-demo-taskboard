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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-bill-all-view',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop" style="width: 100%;">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                      <div class="ui-panel-content">
                        <table class="ui-panelgrid">
                          <tbody>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Patient ​Name:</label></td>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>BHT No:</label></td>
                              <td class="ui-panelgrid-cell">
                                <span>{{ displayValues.bhtNo }}</span>
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Staff ​Name:</label></td>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Age</label></td>
                              <td class="ui-panelgrid-cell">
                                <span>{{ displayValues.ageAsString }}</span>
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Sex </label></td>
                              <td class="ui-panelgrid-cell">
                                <span>{{ displayValues.sex }}</span>
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Phone </label></td>
                              <td class="ui-panelgrid-cell">
                                <span>{{ displayValues.phone }}</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Detail</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                        Bill No (Ins Id) :
      <!-- TODO(widget): output bound to billSearch.billSearch.deptId not emitted: endpoint_not_available -->
                        Bill No (Dept Id) :
      <!-- TODO(widget): output bound to billSearch.billSearch.deptId not emitted: endpoint_not_available -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.billSearch.billedBill.id not emitted: endpoint_not_available -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.billSearch.paidBill.id not emitted: endpoint_not_available -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(widget): p:calendar bound to createdAt not emitted: widget_type_unproven -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven -->
                        <label>Canceled :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="cancelled" type="checkbox" formControlName="cancelled" />
                        <label>Canceled Bill(Id) :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="cancelledBill" type="text" formControlName="cancelledBill" />
                        <label>Refunded :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="refunded" type="checkbox" formControlName="refunded" />
                        <label>Refunded Bill(Id) :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="refundedBill" type="text" formControlName="refundedBill" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="deptId" type="text" formControlName="deptId" />
                        <label>Reference Bill(Id) :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="referenceBill" type="text" formControlName="referenceBill" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <label>Forward ref Bill(Id) :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="forwardReferenceBill" type="text" formControlName="forwardReferenceBill" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <label>Backword ref Bill(Id) :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="backwardReferenceBill" type="text" formControlName="backwardReferenceBill" />
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <span>{{ displayValues.deptId }}</span>
                        <label>Bill Date :</label>
                        <span>{{ displayValues.createdAt }}</span>
                        <label>Bill Id :</label>
                        <span>{{ displayValues.id }}</span>
                        <label>Bill Type :</label>
                        <span>{{ displayValues.billType }}</span>
                        <label>Bill Class :</label>
                        <span>{{ displayValues.billClass }}</span>
                        <label>Institution :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="institution" type="text" formControlName="institution" />
                        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>Department :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <label>Staff :</label>
                        <span>{{ displayValues.name }}</span>
                        <label>From Institution :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromInstitution" type="text" formControlName="fromInstitution" />
                        <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>To Institution :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toInstitution" type="text" formControlName="toInstitution" />
                        <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>To Department :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <label>To Staff :</label>
                        <span>{{ displayValues.name }}</span>
                        <label>From Institution :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromInstitution" type="text" formControlName="fromInstitution" />
                        <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>From Department :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <label>From Staff :</label>
                        <span>{{ displayValues.name }}</span>
                        <label>Company Name : </label>
                        <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: widget_attributes_unsupported (disabled) -->
                        <label>Payment Type : </label>
                        <span>{{ displayValues.paymentMethod }}</span>
                        <label>Payment Type : </label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="paymentMethod" formControlName="paymentMethod">
                          <option [ngValue]="null">Payment Method</option>
                          @for (item of paymentMethodsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <label>Cheque No :</label>
                        <span>{{ displayValues.chequeRefNo }}</span>
                        <label>Cheque Date :</label>
                        <span>{{ displayValues.chequeDate }}</span>
                        <label>Total :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="total" type="text" formControlName="total" />
                        <label>Discount :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="discount" type="text" formControlName="discount" />
                        <label>Margin :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="margin" type="text" formControlName="margin" />
                        <label>Net Total :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="netTotal" type="text" formControlName="netTotal" />
                        <label>vat :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="vat" type="text" formControlName="vat" />
                        <label>VAT Plus Net Total :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="vatPlusNetTotal" type="text" formControlName="vatPlusNetTotal" />
                        <label>Paid Amount :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="paidAmount" type="text" formControlName="paidAmount" />
                        <label>Balance:</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="balance" type="text" formControlName="balance" />
                        <label>PerformInstitutionFee</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="performInstitutionFee" type="text" formControlName="performInstitutionFee" />
                        <label>Staff Fee</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="staffFee" type="text" formControlName="staffFee" />
                        <label>Billed By :</label>
                        <span>{{ displayValues.name }}</span>
                        <label>Edited By :</label>
                        <span>{{ displayValues.name }}</span>
                        <label>Retired :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="retired" type="checkbox" formControlName="retired" />
                        <label>Update Bill :</label>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <button type="button" (click)="updateBill()" [disabled]="submitting()">Update</button>
                        <label>Rset Value</label>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <button type="button" (click)="updateValue()" [disabled]="submitting()">Reset Value</button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Fee Detail</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to billSearch.billFeesList not emitted: table_attributes_unsupported (ajax, column:rendered, editable) -->
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Detail</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to billSearch.billItemList not emitted: table_attributes_unsupported (ajax) -->
      <!-- TODO(widget): p:dataTable bound to billSearch.billItemList not emitted: table_attributes_unsupported (ajax, editable) -->
              </div>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=acCreditCompany) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFeesList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFeesList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEditItem&#125;) bound to billSearch.billItemList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEditItem&#125;) bound to billSearch.billItemList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEditItem&#125;) bound to billSearch.billItemList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEditItem&#125;) bound to billSearch.billItemList: ajax_owner_not_emitted -->
    </form>
  `,
})
export class BillAllViewComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string; ageAsString: string; sex: unknown; phone: string; deptId: string; createdAt: string; id: number; billType: unknown; billClass: string; name: string; paymentMethod: unknown; chequeRefNo: string; chequeDate: string } = { bhtNo: '', ageAsString: '', sex: null, phone: '', deptId: '', createdAt: '', id: 0, billType: null, billClass: '', name: '', paymentMethod: null, chequeRefNo: '', chequeDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    deptId: [''],
    cancelled: [false],
    cancelledBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    refunded: [false],
    refundedBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referenceBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    forwardReferenceBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    backwardReferenceBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [''],
    fromInstitution: [''],
    toInstitution: [''],
    toDepartment: [''],
    fromDepartment: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    total: [0],
    discount: [0],
    margin: [0],
    netTotal: [0],
    vat: [0],
    vatPlusNetTotal: [0],
    paidAmount: [0],
    balance: [0],
    performInstitutionFee: [0],
    staffFee: [0],
    retired: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "search_bill" unresolved: target_view_not_captured (source: src/main/webapp/bill_all_view.xhtml@838)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/bill_all_view.xhtml@54144)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/bill_all_view.xhtml@55179)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-bill-all-view-xhtml');
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected updateBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.updateBill
    // business logic not yet extracted for updateBill — see eir::uir's module docs
    console.warn("updateBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateValue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.updateValue
    // business logic not yet extracted for updateValue — see eir::uir's module docs
    console.warn("updateValue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }

  protected readonly suggestions_toDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toDepartment = signal<string>('');

  protected suggest_toDepartment(text: string): void {
    this.label_toDepartment.set(text);
    this.form.get('toDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_toDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_toDepartment(suggestion: Record<string, string>): void {
    this.label_toDepartment.set(suggestion['label']);
    this.form.get('toDepartment')?.setValue(suggestion['value']);
    this.suggestions_toDepartment.set([]);
  }

  protected blur_toDepartment(): void {
    this.suggestions_toDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toDepartment')?.value === '') {
      this.label_toDepartment.set('');
    }
  }

  protected readonly suggestions_fromDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_fromDepartment = signal<string>('');

  protected suggest_fromDepartment(text: string): void {
    this.label_fromDepartment.set(text);
    this.form.get('fromDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_fromDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_fromDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_fromDepartment(suggestion: Record<string, string>): void {
    this.label_fromDepartment.set(suggestion['label']);
    this.form.get('fromDepartment')?.setValue(suggestion['value']);
    this.suggestions_fromDepartment.set([]);
  }

  protected blur_fromDepartment(): void {
    this.suggestions_fromDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('fromDepartment')?.value === '') {
      this.label_fromDepartment.set('');
    }
  }
}
