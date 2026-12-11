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
import { EnumControllerApi } from '../api/enum-controller.api';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingAgentControllerCancelBillView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-ob-agent-paid-bill-reprint',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="clearPreviousValues()" [disabled]="submitting()">Back to Bill List</button>
      <button type="button" (click)="fetchAllOnlineBookings()" [disabled]="submitting()">Back to OB List</button>
      <dialog id="dlg_billToCancel">
        <span>{{ displayValues.netTotal }}</span>
        <button type="button" (click)="prepareCancellationAgentPaidToHospitalBills()" [disabled]="submitting()">Refrsh</button>
        <button type="button" (click)="paidToHospitalBillCancellation()" [disabled]="submitting()">Cancel</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="cancelPaymentMethod" formControlName="cancelPaymentMethod" (change)="ajax_cancelPaymentMethod_change()">
          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" (keyup)="ajax_netTotal_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" placeholder="Enter a Comment" />
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.onlineBookingList not emitted: table_attributes_unsupported (ajax, column:headerText, column:selectionBox, selection, selectionMode) -->
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:dynamic -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/ob-payment-bill-search">ob-payment-bill-search</button>
      <button type="button" routerLink="/view-all-online-bookings">view-all-online-bookings</button>
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=PF(&#39;billToCancel&#39;).show() process=&#64;this update=payementSettleDlg onlineBookingsToPay) bound to offset:2771: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click) bound to offset:4920: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=payementSettleDlg dialogContentForCancellation  update=dialogContentForCancellation txtNetTotal gpPaymentDetails totalToPay onlineBookingsToPay cancelBtn) bound to onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills()&#125; process=cmbPs update=gpPaymentDetails) bound to cancelPaymentMethod: ajax_update_target_static:gpPaymentDetails -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills()&#125; process=&#64;this update=gpPaymentDetails) bound to netTotal: ajax_update_target_static:gpPaymentDetails -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills&#125; process=&#64;this dialogContentForCancellation update=:#&#123;p:resolveFirstComponentWithId(&#39;payementSettleDlg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalToPay&#39;,view).clientId&#125; ) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;onlineBookingAgentController.onRowUnselectForCancellation&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;payementSettleDlg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalToPay&#39;,view).clientId&#125;) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ObAgentPaidBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    cancelPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected onlineBookingAgentController: { cancelBill: OnlineBookingAgentControllerCancelBillView | null; cancelPaymentMethod: PaymentMethod | null } = { cancelBill: null, cancelPaymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-online-booking-agent-management-ob-agent-paid-bill-reprint-xhtml');
    this.onlineBookingAgentControllerApi.getCancelBill().subscribe({
      next: (value) => { this.onlineBookingAgentController.cancelBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.cancelBill', error); },
    });
    this.onlineBookingAgentControllerApi.getCancelPaymentMethod().subscribe({
      next: (value) => { this.onlineBookingAgentController.cancelPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.cancelPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('cancelPaymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected clearPreviousValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.clearPreviousValues
    // business logic not yet extracted for clearPreviousValues — see eir::uir's module docs
    console.warn("clearPreviousValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchAllOnlineBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: onlineBookingAgentController.fetchAllOnlineBookings
    // business logic not yet extracted for fetchAllOnlineBookings — see eir::uir's module docs
    console.warn("fetchAllOnlineBookings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareCancellationAgentPaidToHospitalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_scopes_differ: onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills
    // business logic not yet extracted for prepareCancellationAgentPaidToHospitalBills — see eir::uir's module docs
    console.warn("prepareCancellationAgentPaidToHospitalBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected paidToHospitalBillCancellation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: onlineBookingAgentController.paidToHospitalBillCancellation
    // business logic not yet extracted for paidToHospitalBillCancellation — see eir::uir's module docs
    console.warn("paidToHospitalBillCancellation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_cancelPaymentMethod_change(): void {
    if (this.form.controls['cancelPaymentMethod'].invalid) {
      this.form.controls['cancelPaymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills
  }

  protected ajax_netTotal_keyup(): void {
    if (this.form.controls['netTotal'].invalid) {
      this.form.controls['netTotal'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for onlineBookingAgentController.prepareCancellationAgentPaidToHospitalBills
  }

  protected show_billToCancel(): void {
    (document.getElementById('dlg_billToCancel') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_billToCancel(): void {
    (document.getElementById('dlg_billToCancel') as HTMLDialogElement | null)?.close();
  }
}
