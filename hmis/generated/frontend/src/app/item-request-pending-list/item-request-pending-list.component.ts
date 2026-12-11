import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ItemRequestApprovalControllerApi } from '../api/item-request-approval-controller.api';

@Component({
  selector: 'app-item-request-pending-list',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:dataTable bound to itemRequestApprovalController.pendingRequests not emitted: endpoint_not_available -->
      <dialog id="dlg_rejectRequestDialog">
        <header>Reject Remaining Lines</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <label>Reason for Rejection</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="rejectionReason" formControlName="rejectionReason" class="w-100" rows="4"></textarea>
        <div class="d-flex justify-content-end">
      <!-- TODO(widget): call bound to itemRequestApprovalController.reject not emitted: endpoint_not_available -->
        </div>
        <button type="button" (click)="hide_rejectRequestDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action oncomplete=PF(&#39;rejectRequestDialog&#39;).show() process=&#64;this update=:itemRequestPendingListForm:rejectDialogPanel) bound to offset:5240: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ItemRequestPendingListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    rejectionReason: [''],
  });


  protected itemRequestApprovalController: { rejectionReason: string | null } = { rejectionReason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly itemRequestApprovalControllerApi: ItemRequestApprovalControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method processInventory(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/item_request_pending_list.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method processServices(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/item_request_pending_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-item-request-pending-list-xhtml');
    this.itemRequestApprovalControllerApi.getRejectionReason().subscribe({
      next: (value) => { this.itemRequestApprovalController.rejectionReason = value; if (value != null) { this.form.patchValue({ rejectionReason: value }); } },
      error: (error: unknown) => { console.error('itemRequestApprovalController.rejectionReason', error); },
    });
  }

  protected show_rejectRequestDialog(): void {
    (document.getElementById('dlg_rejectRequestDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_rejectRequestDialog(): void {
    (document.getElementById('dlg_rejectRequestDialog') as HTMLDialogElement | null)?.close();
  }
}
