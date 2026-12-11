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
import { AdminOpdBillDiscountControllerApi } from '../api/admin-opd-bill-discount-controller.api';
import { BillSearchApi } from '../api/bill-search.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-bill-admin',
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <label class="mt-2">Bill Administration</label>
                <button type="button" (click)="saveViewingBillData()" [disabled]="submitting()">Save</button>
                <button type="button" (click)="navigateToBillListFromAdminBill()" [disabled]="submitting()">Bill Search</button>
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12">
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToApplyDiscount()" [disabled]="submitting()">Apply Discount</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to viewingBill not emitted: widget_not_proven -->
                <label>Bill Number:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.deptId not emitted: endpoint_not_available -->
                <label>Bill Type:</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="billTypeAtomic" formControlName="billTypeAtomic">
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to billTypeAtomic not reproduced: class, filter, filterMatchMode -->
                <label>Total:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.total not emitted: endpoint_not_available -->
                <label>Discount:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.discount not emitted: endpoint_not_available -->
                <label>Net Total:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.netTotal not emitted: endpoint_not_available -->
                <label>Created By:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.creater.webUserPerson.name not emitted: endpoint_not_available -->
                <label>Created At:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.createdAt not emitted: endpoint_not_available -->
                <label>Institution</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="institution" type="text" formControlName="institution" />
                <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
                <label>Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
                <label>From Institution</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromInstitution" type="text" formControlName="fromInstitution" />
                <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: class, inputStyleClass -->
                <label>From Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, inputStyleClass -->
                <label>To Institution</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toInstitution" type="text" formControlName="toInstitution" />
                <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, inputStyleClass -->
                <label>To Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
                <label>From:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.fromDepartment.name not emitted: endpoint_not_available -->
                <label>To:</label>
      <!-- TODO(widget): output bound to billSearch.viewingBill.toDepartment.name not emitted: endpoint_not_available -->
                <label>Cancelled:</label>
                <!-- TODO(ui_text): text_expression_not_carried -->
                <label>Refunded:</label>
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <label class="mx-4">Bill Details</label>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to billSearch.viewingBillItems not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="ui-button-success mb-2" (click)="addPaymentToViewingBillForAdminToCorrectErrors()" [disabled]="submitting()">Add New Payment</button>
      <!-- TODO(widget): p:dataTable bound to billSearch.viewingBillPayments not emitted: table_attributes_unsupported (size) -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <button type="button" (click)="navigateToAdminBillByAtomicBillType()" [disabled]="submitting()">Admin</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to cancelledBill not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToViewBillByAtomicBillType()" [disabled]="submitting()">View Cancelled Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to cancelledBill not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToManageBillByAtomicBillType()" [disabled]="submitting()">Manage Cancelled Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to cancelledBill not emitted: widget_not_proven -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to billSearch.viewingBill.refundBills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to billSearch.viewingReferanceBills not emitted: table_attributes_unsupported (column:filterMatchMode_without_filterBy, column:sortBy) -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToChangeFromInstitution()" [disabled]="submitting()">Change From Institution</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to viewingBill not emitted: widget_not_proven -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect update=acDept) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect update=acFDept) bound to fromInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect update=acTDept) bound to toInstitution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class BillAdminComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billTypeAtomic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [''],
    fromInstitution: [''],
    fromDepartment: [''],
    toInstitution: [''],
    toDepartment: [''],
  });


  protected searchController: { total: number | null; discount: number | null; netTotal: number | null } = { total: null, discount: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly adminOpdBillDiscountControllerApi: AdminOpdBillDiscountControllerApi,
    private readonly billSearchApi: BillSearchApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-view-bill-admin-xhtml');
    this.searchControllerApi.getTotal().subscribe({
      next: (value) => { this.searchController.total = value;  },
      error: (error: unknown) => { console.error('searchController.total', error); },
    });
    this.searchControllerApi.getDiscount().subscribe({
      next: (value) => { this.searchController.discount = value;  },
      error: (error: unknown) => { console.error('searchController.discount', error); },
    });
    this.searchControllerApi.getNetTotal().subscribe({
      next: (value) => { this.searchController.netTotal = value;  },
      error: (error: unknown) => { console.error('searchController.netTotal', error); },
    });
  }

  protected saveViewingBillData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.saveViewingBillData
    // business logic not yet extracted for saveViewingBillData — see eir::uir's module docs
    console.warn("saveViewingBillData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToBillListFromAdminBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.navigateToBillListFromAdminBill
    // business logic not yet extracted for navigateToBillListFromAdminBill — see eir::uir's module docs
    console.warn("navigateToBillListFromAdminBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.submitting.set(false);
  }

  protected navigateToApplyDiscount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.adminOpdBillDiscountControllerApi.navigateToApplyDiscount().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToApplyDiscount', error);
        this.submitting.set(false);
      },
    });
  }

  protected addPaymentToViewingBillForAdminToCorrectErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.addPaymentToViewingBillForAdminToCorrectErrors
    // business logic not yet extracted for addPaymentToViewingBillForAdminToCorrectErrors — see eir::uir's module docs
    console.warn("addPaymentToViewingBillForAdminToCorrectErrors: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdminBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.billSearchApi.navigateToAdminBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.billSearchApi.navigateToViewBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/bill_admin.xhtml)
    this.billSearchApi.navigateToManageBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChangeFromInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.navigateToChangeFromInstitution
    // business logic not yet extracted for navigateToChangeFromInstitution — see eir::uir's module docs
    console.warn("navigateToChangeFromInstitution: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/view/bill_admin.xhtml)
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
}
