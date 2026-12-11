import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CollectingCentreSelfCommonControllerApi } from '../api/collecting-centre-self-common-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-cc-self-statement',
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
      <dialog id="dlg_ccProcessingDlg">
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, placeholder, timeControlType) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, placeholder, timeControlType) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" placeholder="Enter bill or invoice number" />
      <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
      <!-- TODO(widget): p:command bound to processCollectingCentreSelfStatement not emitted: command_script_not_carried:onstart -->
      <button type="button" (click)="processCollectingCentreSelfStatement()" [disabled]="submitting()">processCollectingCentreSelfStatement</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="exportCollectingCentreSelfStatementToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.agentHistories not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(p:commandButton class=ui-button-warning flex-fill event=action oncomplete=PF(&#39;ccProcessingDlg&#39;).hide(); onstart=PF(&#39;ccProcessingDlg&#39;).show(); process=&#64;form update=statementHeader tblStatement msg) bound to collectingCentreSelfCommonController.processCollectingCentreSelfStatement: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class CcSelfStatementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    invoiceNumber: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; invoiceNumber: string | null } = { fromDate: null, toDate: null, invoiceNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly collectingCentreSelfCommonControllerApi: CollectingCentreSelfCommonControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-statement-xhtml');
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getInvoiceNumber().subscribe({
      next: (value) => { this.reportController.invoiceNumber = value; if (value != null) { this.form.patchValue({ invoiceNumber: value }); } },
      error: (error: unknown) => { console.error('reportController.invoiceNumber', error); },
    });
  }

  protected processCollectingCentreSelfStatement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.processCollectingCentreSelfStatement().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('processCollectingCentreSelfStatement', error);
        this.submitting.set(false);
      },
    });
  }

  protected exportCollectingCentreSelfStatementToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.exportCollectingCentreSelfStatementToPDF().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('exportCollectingCentreSelfStatementToPDF', error);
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
}
