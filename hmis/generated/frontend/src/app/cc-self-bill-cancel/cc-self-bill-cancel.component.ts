import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';
import { CollectingCentreSelfSearchControllerApi } from '../api/collecting-centre-self-search-controller.api';

@Component({
  selector: 'app-cc-self-bill-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): input bound to id not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to billSearch.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billSearch.bill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billSearch.bill.collectingCentre.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billSearch.bill.netTotal not emitted: endpoint_not_available -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Cancellation', 'Are you sure you want to cancel this bill? This cannot be undone.', 'cancelBill')" [disabled]="submitting()">cancelBill</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="comment" formControlName="comment">
        <option value="">Select or enter a comment</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: editable, filter, filterMatchMode, placeholder -->
      <!-- TODO(widget): output bound to billSearch.bill.netTotal not emitted: endpoint_not_available -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes, Cancel Bill</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:styleClass -->
      <dialog id="dlg_ccProcessingDlg">
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <button type="button" (click)="navigateBackToSearchBills()" [disabled]="submitting()">Back to Search</button>
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;ccProcessingDlg&#39;).show();) bound to offset:12558: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcSelfBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected billSearch: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly collectingCentreSelfSearchControllerApi: CollectingCentreSelfSearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-bill-cancel-xhtml');
    this.billSearchApi.getComment().subscribe({
      next: (value) => { this.billSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billSearch.comment', error); },
    });
  }

  protected cancelBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfSearchControllerApi.cancelBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancelBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateBackToSearchBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_cancel.xhtml)
    this.collectingCentreSelfSearchControllerApi.navigateBackToSearchBills().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBackToSearchBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_ccProcessingDlg(): void {
    (document.getElementById('dlg_ccProcessingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_ccProcessingDlg(): void {
    (document.getElementById('dlg_ccProcessingDlg') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      case 'cancelBill':
        this.cancelBill();
        break;
      default:
        break;
    }
  }
}
