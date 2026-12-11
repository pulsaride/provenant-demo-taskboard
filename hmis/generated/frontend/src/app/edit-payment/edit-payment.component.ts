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
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-edit-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
              Edit Payment Details
              <div style="float: right"><!-- TODO(ui_text): command_text_not_carried --></div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            ID
      <!-- TODO(widget): output bound to billSearch.payment.id not emitted: endpoint_not_available -->
            Value
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="paidValue" type="text" formControlName="paidValue" />
            Retired or Not
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="retired" type="checkbox" formControlName="retired" />
            Payment Method
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <option [ngValue]="null">Select</option>
              @for (item of allPaymentMethodsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label>Institution</label>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.name }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="institution" type="text" formControlName="institution" />
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
            <label>Department</label>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.name }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
            <label>User</label>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.name }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:autoComplete bound to creater not emitted: entity_converter_not_proven:force_selection_absent -->
            <label>Created at</label>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.createdAt }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="createdAt" type="text" formControlName="createdAt" />
            <!-- TODO(widget-attributes): attributes bound to createdAt not reproduced: pattern -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="cashPaid" type="text" formControlName="cashPaid" (change)="ajax_cashPaid_valueChange()" placeholder="Tendered Amount" />
            <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: autocomplete -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="creditCardRefNo" type="text" formControlName="creditCardRefNo" (change)="ajax_creditCardRefNo_valueChange()" placeholder="Card Last 4 Digits" />
            <!-- TODO(widget-attributes): attributes bound to creditCardRefNo not reproduced: autocomplete -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
              <option [ngValue]="null">Select Bank</option>
              @for (item of banksOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to bank not reproduced: class, filter, filterMatchMode -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" placeholder="Cheque No" />
            <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
              <option [ngValue]="null">Select Bank</option>
              @for (item of banksOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to bank not reproduced: class -->
            <!-- TODO(widget): p:calendar bound to chequeDate not emitted: widget_type_unproven (placeholder) -->
            <!-- TODO(ui_text): layout_attributes_unsupported:toggleable -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Payment Date
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.paymentDate not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="paymentDate" type="text" formControlName="paymentDate" />
            <!-- TODO(widget-attributes): attributes bound to paymentDate not reproduced: pattern -->
            Written At
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.writtenAt not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="writtenAt" type="text" formControlName="writtenAt" />
            <!-- TODO(widget-attributes): attributes bound to writtenAt not reproduced: pattern -->
            To Realize At
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.toRealizeAt not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toRealizeAt" type="text" formControlName="toRealizeAt" />
            <!-- TODO(widget-attributes): attributes bound to toRealizeAt not reproduced: pattern -->
            Realized At
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.realizedAt not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="realizedAt" type="text" formControlName="realizedAt" />
            <!-- TODO(widget-attributes): attributes bound to realizedAt not reproduced: pattern -->
            Retired At
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.retiredAt not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="retiredAt" type="text" formControlName="retiredAt" />
            <!-- TODO(widget-attributes): attributes bound to retiredAt not reproduced: pattern -->
            Cancelled At
      <!-- TODO(widget): output bound to billSearch.payment.cancelledAt not emitted: endpoint_not_available -->
            Cheque Paid At
      <!-- TODO(widget): output bound to billSearch.payment.chequePaidAt not emitted: endpoint_not_available -->
            Cheque Realized At
      <!-- TODO(widget): output bound to billSearch.payment.chequeRealizedAt not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Realizer
      <!-- TODO(widget): output bound to billSearch.payment.realizer.webUserPerson.name not emitted: endpoint_not_available -->
            Retirer
      <!-- TODO(widget): output bound to billSearch.payment.retirer.webUserPerson.name not emitted: endpoint_not_available -->
            Current Holder
      <!-- TODO(widget): output bound to billSearch.payment.currentHolder.webUserPerson.name not emitted: endpoint_not_available -->
            Cancelled By
      <!-- TODO(widget): output bound to billSearch.payment.cancelledBy.webUserPerson.name not emitted: endpoint_not_available -->
            Cheque Payer
      <!-- TODO(widget): output bound to billSearch.payment.chequePayer.webUserPerson.name not emitted: endpoint_not_available -->
            Cheque Realizer
      <!-- TODO(widget): output bound to billSearch.payment.chequeRealizer.webUserPerson.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Realized
            <!-- TODO(widget): p:selectBooleanCheckbox bound to realized not emitted: widget_attributes_unsupported (disabled) -->
            Cashbook Entry Stated
            <!-- TODO(widget): p:selectBooleanCheckbox bound to cashbookEntryStated not emitted: widget_attributes_unsupported (disabled) -->
            Cashbook Entry Completed
            <!-- TODO(widget): p:selectBooleanCheckbox bound to cashbookEntryCompleted not emitted: widget_attributes_unsupported (disabled) -->
            Payment Record Stated
            <!-- TODO(widget): p:selectBooleanCheckbox bound to paymentRecordStated not emitted: widget_attributes_unsupported (disabled) -->
            Payment Record Completed
            <!-- TODO(widget): p:selectBooleanCheckbox bound to paymentRecordCompleted not emitted: widget_attributes_unsupported (disabled) -->
            Selected For Handover
            <!-- TODO(widget): p:selectBooleanCheckbox bound to selectedForHandover not emitted: widget_attributes_unsupported (disabled) -->
            Selected For Cashbook Entry
            <!-- TODO(widget): p:selectBooleanCheckbox bound to selectedForCashbookEntry not emitted: widget_attributes_unsupported (disabled) -->
            Selected For Recording
            <!-- TODO(widget): p:selectBooleanCheckbox bound to selectedForRecording not emitted: widget_attributes_unsupported (disabled) -->
            Selected For Recording Confirmation
            <!-- TODO(widget): p:selectBooleanCheckbox bound to selectedForRecordingConfirmation not emitted: widget_attributes_unsupported (disabled) -->
            Handing Over Started
            <!-- TODO(widget): p:selectBooleanCheckbox bound to handingOverStarted not emitted: widget_attributes_unsupported (disabled) -->
            Handing Over Completed
            <!-- TODO(widget): p:selectBooleanCheckbox bound to handingOverCompleted not emitted: widget_attributes_unsupported (disabled) -->
            Cancelled
            <!-- TODO(widget): p:selectBooleanCheckbox bound to cancelled not emitted: widget_attributes_unsupported (disabled) -->
            Cheque Paid
            <!-- TODO(widget): p:selectBooleanCheckbox bound to chequePaid not emitted: widget_attributes_unsupported (disabled) -->
            Cheque Realized
            <!-- TODO(widget): p:selectBooleanCheckbox bound to chequeRealized not emitted: widget_attributes_unsupported (disabled) -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Comments
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.comments not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="comments" formControlName="comments" cols="50" rows="3"></textarea>
            Realize Comments
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.realizeComments not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="realizeComments" formControlName="realizeComments" cols="50" rows="3"></textarea>
            Retire Comments
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.retireComments not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="retireComments" formControlName="retireComments" cols="50" rows="3"></textarea>
            Reference No
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.referenceNo not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="referenceNo" type="text" formControlName="referenceNo" />
            Policy No
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.policyNo not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="policyNo" type="text" formControlName="policyNo" />
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Credit Duration (Days)
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.creditDurationInDays not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:inputNumber bound to creditDurationInDays not emitted: widget_not_proven -->
            Discount Value
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.discountValue not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:inputNumber bound to discountValue not emitted: widget_not_proven -->
            Credit Company
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.creditCompany.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="creditCompany" type="text" formControlName="creditCompany" />
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            From Institution
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.fromInstitution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromInstitution" type="text" formControlName="fromInstitution" />
            To Institution
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.toInstitution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toInstitution" type="text" formControlName="toInstitution" />
            To Staff
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to billSearch.payment.toStaff.person.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Bill
      <!-- TODO(widget): output bound to billSearch.payment.bill.insId not emitted: endpoint_not_available -->
            Payment Record Create Bill
      <!-- TODO(widget): output bound to billSearch.payment.paymentRecordCreateBill.insId not emitted: endpoint_not_available -->
            Payment Record Create Component Bill
      <!-- TODO(widget): output bound to billSearch.payment.paymentRecordCreateComponantBill.insId not emitted: endpoint_not_available -->
            Payment Record Complete Bill
      <!-- TODO(widget): output bound to billSearch.payment.paymentRecordCompleteBill.insId not emitted: endpoint_not_available -->
            Payment Record Complete Component Bill
      <!-- TODO(widget): output bound to billSearch.payment.paymentRecordCompleteComponantBill.insId not emitted: endpoint_not_available -->
            Cancelled Bill
      <!-- TODO(widget): output bound to billSearch.payment.cancelledBill.insId not emitted: endpoint_not_available -->
            Cheque Paid Bill
      <!-- TODO(widget): output bound to billSearch.payment.chequePaidBill.insId not emitted: endpoint_not_available -->
            Cheque Realized Bill
      <!-- TODO(widget): output bound to billSearch.payment.chequeRealizedBill.insId not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Reference Payment ID
      <!-- TODO(widget): output bound to billSearch.payment.referancePayment.id not emitted: endpoint_not_available -->
            Cancelled Payment ID
      <!-- TODO(widget): output bound to billSearch.payment.cancelledPayment.id not emitted: endpoint_not_available -->
            Cashbook Entry ID
      <!-- TODO(widget): output bound to billSearch.payment.cashbookEntry.id not emitted: endpoint_not_available -->
            Cashbook Name
      <!-- TODO(widget): output bound to billSearch.payment.cashbook.name not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=acIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to billSearch.payment.chequeDate: ajax_owner_not_emitted -->
    </form>
  `,
})
export class EditPaymentComponent implements OnInit {
  protected readonly allPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; createdAt: string } = { name: '', createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    paidValue: [0],
    retired: [false],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    createdAt: [null as string | null],
    cashPaid: [0],
    creditCardRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeRefNo: [''],
    paymentDate: [null as string | null],
    writtenAt: [null as string | null],
    toRealizeAt: [null as string | null],
    realizedAt: [null as string | null],
    retiredAt: [null as string | null],
    comments: [''],
    realizeComments: [''],
    retireComments: [''],
    referenceNo: [''],
    policyNo: [''],
    creditCompany: [''],
    fromInstitution: [''],
    toInstitution: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method paymentController.save(path): argument binding unproven, no call emitted (source: src/main/webapp/admin/data/edit_payment.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-data-edit-payment-xhtml');
    this.enumControllerApi.getAllPaymentMethods$1().subscribe({
      next: (value) => { this.allPaymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.allPaymentMethods~1 items', error); },
    });
  }

  protected ajax_cashPaid_valueChange(): void {
    if (this.form.controls['cashPaid'].invalid) {
      this.form.controls['cashPaid'].markAsTouched();
      return;
    }
  }

  protected ajax_creditCardRefNo_valueChange(): void {
    if (this.form.controls['creditCardRefNo'].invalid) {
      this.form.controls['creditCardRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeRefNo_valueChange(): void {
    if (this.form.controls['chequeRefNo'].invalid) {
      this.form.controls['chequeRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange_2(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }
}
