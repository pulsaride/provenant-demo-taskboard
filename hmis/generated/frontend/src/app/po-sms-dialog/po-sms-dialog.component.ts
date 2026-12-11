import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { PurchaseOrderSmsControllerApi } from '../api/purchase-order-sms-controller.api';
import { PurchaseOrderSmsControllerSendSmsRequest } from '../api/models';

@Component({
  selector: 'app-po-sms-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="sendSms()">
      <dialog id="dlg_poSmsDialog">
        <header>Send Purchase Order SMS</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Supplier: </label>
            <span>{{ displayValues.supplierName }}</span>
          </div>
          <div class="mb-3">
            <label for="smsNumber" class="form-label">Mobile Number:</label>
            <input id="smsNumber" type="text" formControlName="smsNumber" class="w-100" placeholder="Enter mobile number" />
            <!-- TODO(widget-attributes): attributes bound to smsNumber not reproduced: label, validation_message:requiredMessage -->
          </div>
          <div class="mb-3">
            <label for="smsMessage" class="form-label">Message:</label>
            <textarea id="smsMessage" formControlName="smsMessage" class="w-100" rows="5"></textarea>
            <!-- TODO(widget-attributes): attributes bound to smsMessage not reproduced: label -->
          </div>
          <div class="ui-messages ui-widget" aria-live="polite" id="poSmsMessages">
            @for (message of facesMessages.list(); track $index) {
              <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
              </div>
            }
          </div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="submit" [disabled]="submitting()">Send SMS</button>
          </div>
        </div>
        <button type="button" (click)="hide_poSmsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;poSmsDialog&#39;).hide();) bound to offset:2379: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=poSmsMessages) bound to purchaseOrderSmsController.sendSms: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PoSmsDialogComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { supplierName: string } = { supplierName: '' };
  protected readonly form = this.fb.nonNullable.group({
    smsNumber: ['', [Validators.required]],
    smsMessage: [''],
  });


  protected purchaseOrderSmsController: { supplierName: string | null } = { supplierName: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly purchaseOrderSmsControllerApi: PurchaseOrderSmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.purchaseOrderSmsControllerApi.getSupplierName().subscribe({
      next: (value) => { this.purchaseOrderSmsController.supplierName = value;  },
      error: (error: unknown) => { console.error('purchaseOrderSmsController.supplierName', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected sendSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { smsMessage: this.form.getRawValue().smsMessage, smsNumber: this.form.getRawValue().smsNumber } as unknown as PurchaseOrderSmsControllerSendSmsRequest;
    this.purchaseOrderSmsControllerApi.sendSms(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_poSmsDialog(): void {
    (document.getElementById('dlg_poSmsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_poSmsDialog(): void {
    (document.getElementById('dlg_poSmsDialog') as HTMLDialogElement | null)?.close();
  }
}
