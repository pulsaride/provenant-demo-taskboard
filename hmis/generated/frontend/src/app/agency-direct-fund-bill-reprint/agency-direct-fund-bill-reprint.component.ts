import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingAgentControllerCancelAgentDirectFundBillRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-agency-direct-fund-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="cancelAgentDirectFundBill()" data-legacy-body>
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
      <dialog id="dlg_cancelPayementSettle">
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Cancellation</label></span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Cancel Payment Method</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="paidToHospitalPaymentMethod" formControlName="paidToHospitalPaymentMethod">
                      @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to paidToHospitalPaymentMethod not reproduced: class -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Comments</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <textarea id="comment" formControlName="comment" class="w-100"></textarea>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell">
                    <button type="submit" class="w-100 ui-button-warning" [disabled]="submitting()">Cancel Bill</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <button type="button" (click)="hide_cancelPayementSettle()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(p:commandButton class=my-1 ml-5 event=action oncomplete=PF(&#39;cancelPayementSettle&#39;).show() process=&#64;this update=billCancelDlg) bound to offset:1442: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AgencyDirectFundBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; deptId: string; paymentMethod: unknown; netTotal: number } = { name: '', deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paidToHospitalPaymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected onlineBookingAgentController: { paidToHospitalPaymentMethod: PaymentMethod | null; comment: string | null } = { paidToHospitalPaymentMethod: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.onlineBookingAgentControllerApi.getPaidToHospitalPaymentMethod().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.onlineBookingAgentControllerApi.getComment().subscribe({
      next: (value) => { this.onlineBookingAgentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.comment', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paidToHospitalPaymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected cancelAgentDirectFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paidToHospitalPaymentMethod: this.form.getRawValue().paidToHospitalPaymentMethod } as unknown as OnlineBookingAgentControllerCancelAgentDirectFundBillRequest;
    this.onlineBookingAgentControllerApi.cancelAgentDirectFundBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelAgentDirectFundBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_cancelPayementSettle(): void {
    (document.getElementById('dlg_cancelPayementSettle') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_cancelPayementSettle(): void {
    (document.getElementById('dlg_cancelPayementSettle') as HTMLDialogElement | null)?.close();
  }
}
