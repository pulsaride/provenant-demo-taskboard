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
  selector: 'app-cc-self-bill-refund',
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
      <!-- TODO(widget): p:dataTable bound to billSearch.billItems not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionDisabled, selectionMode) -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Refund', 'Are you sure you want to refund the selected items? This cannot be undone.', 'refundBill')" [disabled]="submitting()">refundBill</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Enter a reason to refund" />
      <span>{{ displayValues.refundAmount }}</span>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes, Refund</button>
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
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;ccProcessingDlg&#39;).show();) bound to offset:13072: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcSelfBillRefundComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { refundAmount: number } = { refundAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected billSearch: { comment: string | null; refundAmount: number | null } = { comment: null, refundAmount: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-bill-refund-xhtml');
    this.billSearchApi.getComment().subscribe({
      next: (value) => { this.billSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billSearch.comment', error); },
    });
    this.billSearchApi.getRefundAmount().subscribe({
      next: (value) => { this.billSearch.refundAmount = value;  },
      error: (error: unknown) => { console.error('billSearch.refundAmount', error); },
    });
  }

  protected refundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/cc_self_bill_refund.xhtml)
    this.collectingCentreSelfSearchControllerApi.refundBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('refundBill', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_refund.xhtml)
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
      case 'refundBill':
        this.refundBill();
        break;
      default:
        break;
    }
  }
}
