import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PaymentSettlementControllerApi } from '../api/payment-settlement-controller.api';
import { PaymentSettlementControllerLoadPendingRequest, PaymentSettlementControllerPrepareNewSettlementRequest, PaymentSettlementControllerSettleSelectedRequest } from '../api/models';

@Component({
  selector: 'app-settle-non-cash',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="loadPending()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:dataTable bound to paymentSettlementController.myPendingRequests not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedDepartment" formControlName="selectedDepartment" (change)="ajax_selectedDepartment_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:dataTable bound to paymentSettlementController.pendingPayments not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceNumber" type="text" formControlName="referenceNumber" class="w-100" placeholder="Bank slip / POS batch / processor ref" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="2"></textarea>
      <span>{{ displayValues.selectedTotal }}</span>
      <button type="button" (click)="settleSelected()" [disabled]="submitting()">Submit for Approval</button>
      <button type="button" (click)="prepareNewSettlement()" [disabled]="submitting()">Prepare New Settlement</button>
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.referenceNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentSettlementController.lastSettlementBill.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to paymentSettlementController.lastSettledPayments not emitted: endpoint_not_available -->
      <span>{{ displayValues.lastSettledTotal }}</span>
      <!-- TODO(p:commandButton event=action onclick=if(!confirm(&#39;Withdraw this settlement request?&#39;)) return false; process=&#64;this update=settleNonCashForm) bound to paymentSettlementController.withdraw: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;selectedTotalPanel&#39;,view).clientId&#125;) bound to paymentSettlementController.pendingPayments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=:#&#123;p:resolveFirstComponentWithId(&#39;selectedTotalPanel&#39;,view).clientId&#125;) bound to paymentSettlementController.pendingPayments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox update=:#&#123;p:resolveFirstComponentWithId(&#39;selectedTotalPanel&#39;,view).clientId&#125;) bound to paymentSettlementController.pendingPayments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox update=:#&#123;p:resolveFirstComponentWithId(&#39;selectedTotalPanel&#39;,view).clientId&#125;) bound to paymentSettlementController.pendingPayments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;selectedTotalPanel&#39;,view).clientId&#125;) bound to paymentSettlementController.pendingPayments: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SettleNonCashComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly availableDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { selectedTotal: number; lastSettledTotal: number } = { selectedTotal: 0, lastSettledTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    selectedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referenceNumber: [''],
    comments: [''],
  });


  protected paymentSettlementController: { availableDepartments: Record<string, string>[]; referenceNumber: string | null; comments: string | null; selectedTotal: number | null; lastSettledTotal: number | null } = { availableDepartments: [], referenceNumber: null, comments: null, selectedTotal: null, lastSettledTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly paymentSettlementControllerApi: PaymentSettlementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentSettlementControllerApi.getAvailableDepartments().subscribe({
      next: (value) => { this.paymentSettlementController.availableDepartments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.availableDepartments', error); },
    });
    this.paymentSettlementControllerApi.getReferenceNumber().subscribe({
      next: (value) => { this.paymentSettlementController.referenceNumber = value; if (value != null) { this.form.patchValue({ referenceNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.referenceNumber', error); },
    });
    this.paymentSettlementControllerApi.getComments().subscribe({
      next: (value) => { this.paymentSettlementController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.comments', error); },
    });
    this.paymentSettlementControllerApi.getSelectedTotal().subscribe({
      next: (value) => { this.paymentSettlementController.selectedTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.selectedTotal', error); },
    });
    this.paymentSettlementControllerApi.getLastSettledTotal().subscribe({
      next: (value) => { this.paymentSettlementController.lastSettledTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.lastSettledTotal', error); },
    });
    this.paymentSettlementControllerApi.getAvailableDepartments().subscribe({
      next: (value) => { this.availableDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.availableDepartments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedDepartment', this.availableDepartmentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected loadPending(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comments: this.form.getRawValue().comments, referenceNumber: this.form.getRawValue().referenceNumber, selectedDepartment: this.form.getRawValue().selectedDepartment } as unknown as PaymentSettlementControllerLoadPendingRequest;
    this.paymentSettlementControllerApi.loadPending(body).subscribe({
      next: () => {
        this.reload_settleNonCashForm();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loadPending', error);
        this.submitting.set(false);
      },
    });
  }

  protected settleSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/settle_non_cash.xhtml)
    const body = { comments: this.form.getRawValue().comments, referenceNumber: this.form.getRawValue().referenceNumber, selectedDepartment: this.form.getRawValue().selectedDepartment } as unknown as PaymentSettlementControllerSettleSelectedRequest;
    this.paymentSettlementControllerApi.settleSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleSelected', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewSettlement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comments: this.form.getRawValue().comments, referenceNumber: this.form.getRawValue().referenceNumber, selectedDepartment: this.form.getRawValue().selectedDepartment } as unknown as PaymentSettlementControllerPrepareNewSettlementRequest;
    this.paymentSettlementControllerApi.prepareNewSettlement(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewSettlement', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_selectedDepartment_valueChange(): void {
    if (this.form.controls['selectedDepartment'].invalid) {
      this.form.controls['selectedDepartment'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for paymentSettlementController.onDepartmentChange
  }

  private reload_settleNonCashForm(): void {
    this.paymentSettlementControllerApi.getAvailableDepartments().subscribe({
      next: (value) => { this.paymentSettlementController.availableDepartments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.availableDepartments', error); },
    });
    this.paymentSettlementControllerApi.getComments().subscribe({
      next: (value) => { this.paymentSettlementController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.comments', error); },
    });
    this.paymentSettlementControllerApi.getLastSettledTotal().subscribe({
      next: (value) => { this.paymentSettlementController.lastSettledTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.lastSettledTotal', error); },
    });
    this.paymentSettlementControllerApi.getReferenceNumber().subscribe({
      next: (value) => { this.paymentSettlementController.referenceNumber = value; if (value != null) { this.form.patchValue({ referenceNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.referenceNumber', error); },
    });
    this.paymentSettlementControllerApi.getSelectedTotal().subscribe({
      next: (value) => { this.paymentSettlementController.selectedTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSettlementController.selectedTotal', error); },
    });
  }
}
