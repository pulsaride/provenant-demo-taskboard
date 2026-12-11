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
import { CollectingCentreSelfReportControllerApi } from '../api/collecting-centre-self-report-controller.api';

@Component({
  selector: 'app-cc-self-receipt-report',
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
      <!-- TODO(widget): p:command bound to processReceiptReport not emitted: command_script_not_carried:onstart -->
      <button type="button" (click)="navigateToReceiptReportPrint()" [disabled]="submitting()">Print</button>
      <button type="button" (click)="processReceiptReport()" [disabled]="submitting()">processReceiptReport</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="exportReceiptReportToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to collectingCentreSelfReportController.receiptBundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:sortBy) -->
      <!-- TODO(p:commandButton class=ui-button-warning flex-fill event=action oncomplete=PF(&#39;ccProcessingDlg&#39;).hide(); onstart=PF(&#39;ccProcessingDlg&#39;).show(); process=&#64;form update=reportHeader tblReceipts msg) bound to collectingCentreSelfReportController.processReceiptReport: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class CcSelfReceiptReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected collectingCentreSelfReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly collectingCentreSelfReportControllerApi: CollectingCentreSelfReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-receipt-report-xhtml');
    this.collectingCentreSelfReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.collectingCentreSelfReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: collectingCentreSelfReportController.fromDate */ },
      error: (error: unknown) => { console.error('collectingCentreSelfReportController.fromDate', error); },
    });
    this.collectingCentreSelfReportControllerApi.getToDate().subscribe({
      next: (value) => { this.collectingCentreSelfReportController.toDate = value; /* TODO(read): scalar_control_not_proven: collectingCentreSelfReportController.toDate */ },
      error: (error: unknown) => { console.error('collectingCentreSelfReportController.toDate', error); },
    });
  }

  protected navigateToReceiptReportPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentreSelfReportController.navigateToReceiptReportPrint
    // business logic not yet extracted for navigateToReceiptReportPrint — see eir::uir's module docs
    console.warn("navigateToReceiptReportPrint: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/collecting_centre/cc_self_receipt_report.xhtml)
    // TODO(nav): outcome "/collecting_centre/cc_self_receipt_report_print?faces-redirect=true" -> /cc-self-receipt-report-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/cc_self_receipt_report.xhtml)
    this.submitting.set(false);
  }

  protected processReceiptReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentreSelfReportController.processReceiptReport
    // business logic not yet extracted for processReceiptReport — see eir::uir's module docs
    console.warn("processReceiptReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportReceiptReportToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentreSelfReportController.exportReceiptReportToPdf
    // business logic not yet extracted for exportReceiptReportToPdf — see eir::uir's module docs
    console.warn("exportReceiptReportToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_ccProcessingDlg(): void {
    (document.getElementById('dlg_ccProcessingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_ccProcessingDlg(): void {
    (document.getElementById('dlg_ccProcessingDlg') as HTMLDialogElement | null)?.close();
  }
}
