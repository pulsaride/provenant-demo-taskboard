import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-pharmacy-transfer-request-for-approvel',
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
      <label>Select a Department to Request : </label>
      <!-- TODO(widget): p:autoComplete bound to toDepartment not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="processTransferRequest()" [disabled]="submitting()">Select</button>
      <button type="button" (click)="recreate()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="changeDepartment()" [disabled]="submitting()">Change Department</button>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="tmpQty" type="text" formControlName="tmpQty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete, onfocus -->
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to transferRequestController.billItems not emitted: table_attributes_unsupported (editable) -->
      <button type="button" (click)="recreate()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(p:ajax event= process=&#64;this update=btn) bound to transferRequestController.toDepartment: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;transferRequestController.onEdit()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferRequestController.currentBillItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect update=focusQty) bound to transferRequestController.currentBillItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change update=focusItem) bound to tmpQty: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur listener=#&#123;transferRequestController.onEdit(bi)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125; ) bound to tmpQty: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=focus listener=#&#123;transferRequestController.onEdit(bi)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125; ) bound to tmpQty: ajax_event_unsupported:focus -->
    </form>
  `,
})
export class PharmacyTransferRequestForApprovelComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    tmpQty: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}

  protected processTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.processTransferRequest
    // business logic not yet extracted for processTransferRequest — see eir::uir's module docs
    console.warn("processTransferRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_transfer_request_for_approvel.xhtml)
    this.submitting.set(false);
  }

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.recreate
    // business logic not yet extracted for recreate — see eir::uir's module docs
    console.warn("recreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changeDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.changeDepartment
    // business logic not yet extracted for changeDepartment — see eir::uir's module docs
    console.warn("changeDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
