import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { TransferReceiveCancellationControllerApi } from '../api/transfer-receive-cancellation-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-receive-cancel',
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <label class="font-weight-bold">Bill Number</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.insId not emitted: endpoint_not_available -->
      <label class="font-weight-bold">Bill Date</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.createdAt not emitted: endpoint_not_available -->
      <label class="font-weight-bold">From Department</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.fromDepartment.name not emitted: endpoint_not_available -->
      <label class="font-weight-bold">To Department</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.toDepartment.name not emitted: endpoint_not_available -->
      <label class="font-weight-bold">To Staff</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.toStaff.person.nameWithTitle not emitted: endpoint_not_available -->
      <label class="font-weight-bold">Bill Total</label>
      <label>:</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to transferReceiveCancellationController.cancellationBillItems not emitted: table_attributes_unsupported (column:class) -->
      <label class="font-weight-bold">Cancellation Total</label>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.netTotal not emitted: endpoint_not_available -->
      <label class="font-weight-bold">Cancellation Reason *</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="cancellationReason" formControlName="cancellationReason" class="w-100" cols="80" maxlength="500" placeholder="Please provide a detailed reason for cancelling this transfer receive..." rows="4"></textarea>
      <!-- TODO(widget-attributes): attributes bound to cancellationReason not reproduced: validation_message:requiredMessage -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Back to List</button>
      <button type="button" (click)="confirmCancellation()" [disabled]="submitting()">Cancel Bill</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Back to List</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Cancellation</button>
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.insId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.insId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.originalReceiveBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.fromDepartment.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.toDepartment.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <!-- TODO(widget): p:dataTable bound to transferReceiveCancellationController.cancellationBill.billItems not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveCancellationController.cancellationBill.department.name not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferReceiveCancellationController.displayItemDetails: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyTransferReceiveCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    cancellationReason: ['', [Validators.required]],
    comments: [{ value: '', disabled: true }],
  });


  protected transferReceiveCancellationController: { cancellationReason: string | null } = { cancellationReason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly transferReceiveCancellationControllerApi: TransferReceiveCancellationControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_transfer_receive_summary" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_cancel.xhtml@11731)
  // TODO(nav): outcome "pharmacy_transfer_receive_summary" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_cancel.xhtml@13909)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_cancel.xhtml@14901)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.transferReceiveCancellationControllerApi.getCancellationReason().subscribe({
      next: (value) => { this.transferReceiveCancellationController.cancellationReason = value; if (value != null) { this.form.patchValue({ cancellationReason: value }); } },
      error: (error: unknown) => { console.error('transferReceiveCancellationController.cancellationReason', error); },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().cancellationReason;
    this.transferReceiveCancellationControllerApi.makeNull(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmCancellation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().cancellationReason;
    this.transferReceiveCancellationControllerApi.confirmCancellation(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('confirmCancellation', error);
        this.submitting.set(false);
      },
    });
  }
}
