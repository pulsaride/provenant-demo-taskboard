import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { TransferReceiveNativeSqlControllerApi } from '../api/transfer-receive-native-sql-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-receive-native-with-approval',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <button type="button" (click)="navigateBackToReceiveList()" [disabled]="submitting()">Back to Receive List</button>
      <!-- TODO(widget): call bound to transferReceiveNativeSqlController.cancelPendingReceive not emitted: endpoint_not_available -->
      <button type="button" (click)="finalizeRequest()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="saveRequest()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): p:dataTable bound to transferReceiveNativeSqlController.itemRowList not emitted: table_attributes_unsupported (column:rendered, sortBy) -->
      <label>Issued From</label>
      <span>{{ displayValues.name }}</span>
      <label>Issued To</label>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.absoluteNetTotal }}</span>
      <span>{{ displayValues.displayReceivedNetTotal }}</span>
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Issued List</button>
      <button type="button" routerLink="/pharmacy-transfer-issued-list">pharmacy-transfer-issued-list</button>
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferReceiveNativeSqlController.onQuantityChangeForTransferReceive(item)&#125; process=&#64;this update=value :#&#123;p:resolveFirstComponentWithId(&#39;gpReceivingNetTotal&#39;,view).clientId&#125;) bound to item.receivingQty: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyTransferReceiveNativeWithApprovalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; absoluteNetTotal: number; displayReceivedNetTotal: number } = { name: '', absoluteNetTotal: 0, displayReceivedNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  protected transferReceiveNativeSqlController: { comments: string | null } = { comments: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly transferReceiveNativeSqlControllerApi: TransferReceiveNativeSqlControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_native_with_approval.xhtml@9477)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method cancelPendingReceive(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_native_with_approval.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.transferReceiveNativeSqlControllerApi.getComments().subscribe({
      next: (value) => { this.transferReceiveNativeSqlController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } },
      error: (error: unknown) => { console.error('transferReceiveNativeSqlController.comments', error); },
    });
  }

  protected navigateBackToReceiveList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveNativeSqlController.navigateBackToReceiveList
    // business logic not yet extracted for navigateBackToReceiveList — see eir::uir's module docs
    console.warn("navigateBackToReceiveList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-transfer-issued-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_transfer_receive_native_with_approval.xhtml)
    this.submitting.set(false);
  }

  protected finalizeRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveNativeSqlController.finalizeRequest
    // business logic not yet extracted for finalizeRequest — see eir::uir's module docs
    console.warn("finalizeRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveNativeSqlController.saveRequest
    // business logic not yet extracted for saveRequest — see eir::uir's module docs
    console.warn("saveRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveNativeSqlController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
