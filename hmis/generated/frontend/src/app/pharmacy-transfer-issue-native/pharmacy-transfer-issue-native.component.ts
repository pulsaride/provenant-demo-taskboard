import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-pharmacy-transfer-issue-native',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="settle()" [disabled]="submitting()">Issue</button>
      <button type="button" (click)="saveDraftNativeIssue()" [disabled]="submitting()">Save Draft</button>
      <button type="button" (click)="finalizeDraftNativeIssue()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="approveDraftNativeIssue()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="cancelPendingNativeIssue()" [disabled]="submitting()">Cancel Draft</button>
      <!-- TODO(widget): p:dataTable bound to transferIssueNativeSqlController.issueItems not emitted: table_attributes_unsupported (column:rendered, sortBy) -->
      <label>From Department</label>
      <span>{{ displayValues.name }}</span>
      <label>To Department</label>
      <span>{{ displayValues.requestedBillToDepartmentName }}</span>
      <label>Staff</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <span>{{ displayValues.displayIssuedNetTotal }}</span>
      <button type="button" (click)="navigateBackToRequestList()" [disabled]="submitting()">Request List</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Request List</button>
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferIssueNativeSqlController.onQuantityChangeForTransferIssue(item)&#125; process=&#64;this update=lineTotal :#&#123;p:resolveFirstComponentWithId(&#39;txtIssuedNetTotal&#39;,view).clientId&#125;) bound to item.issuingQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-icon-only event=action process=&#64;this update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;txtIssuedNetTotal&#39;,view).clientId&#125;) bound to offset:13471: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyTransferIssueNativeComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; requestedBillToDepartmentName: string; displayIssuedNetTotal: number } = { name: '', requestedBillToDepartmentName: '', displayIssuedNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_native.xhtml@17769)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_native.xhtml)

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDraftNativeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.saveDraftNativeIssue
    // business logic not yet extracted for saveDraftNativeIssue — see eir::uir's module docs
    console.warn("saveDraftNativeIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeDraftNativeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.finalizeDraftNativeIssue
    // business logic not yet extracted for finalizeDraftNativeIssue — see eir::uir's module docs
    console.warn("finalizeDraftNativeIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approveDraftNativeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.approveDraftNativeIssue
    // business logic not yet extracted for approveDraftNativeIssue — see eir::uir's module docs
    console.warn("approveDraftNativeIssue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_native.xhtml)
    this.submitting.set(false);
  }

  protected cancelPendingNativeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.cancelPendingNativeIssue
    // business logic not yet extracted for cancelPendingNativeIssue — see eir::uir's module docs
    console.warn("cancelPendingNativeIssue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_native.xhtml)
    this.submitting.set(false);
  }

  protected navigateBackToRequestList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.navigateBackToRequestList
    // business logic not yet extracted for navigateBackToRequestList — see eir::uir's module docs
    console.warn("navigateBackToRequestList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-transfer-request-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_transfer_issue_native.xhtml)
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueNativeSqlController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
