import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OutsideChargeReportControllerApi } from '../api/outside-charge-report-controller.api';
import { OutsideChargeReportControllerReportRowsView } from '../api/models';

@Component({
  selector: 'app-outside-payment',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to dischargeFromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to dischargeToDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to invoiceApprovedFromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to invoiceApprovedToDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Deparments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="referringDoctor" formControlName="referringDoctor">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to referringDoctor not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="creditCompany" formControlName="creditCompany">
        <option [ngValue]="null">All</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, filter -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to admissionType not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paidType" formControlName="paidType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paidType not reproduced: class, filter -->
      <button type="button" (click)="processOutsidePaymentReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportOutsidePaymentReportToPDF()" [disabled]="submitting()">Export PDF </button>
      <!-- TODO(widget): p:dataTable bound to outsideChargeReportController.reportRows not emitted: table_attributes_unsupported (column:headerText) -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-info event=action onclick=printOutsidePaymentReport()) bound to offset:11640: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-info event=action onclick=printOutsidePaymentReport()) bound to offset:11640: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton event=action update=tblobs :growl) bound to outsideChargeReportController.updateOutsidePaymentRow: ajax_update_target_unresolved::growl -->
    </form>
  `,
})
export class OutsidePaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referringDoctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompany: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidType: [''],
  });


  protected outsideChargeReportController: { fromDate: string | null; toDate: string | null; dischargeFromDate: string | null; dischargeToDate: string | null; invoiceApprovedFromDate: string | null; invoiceApprovedToDate: string | null; paidType: string | null; reportRows: OutsideChargeReportControllerReportRowsView[] } = { fromDate: null, toDate: null, dischargeFromDate: null, dischargeToDate: null, invoiceApprovedFromDate: null, invoiceApprovedToDate: null, paidType: null, reportRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly outsideChargeReportControllerApi: OutsideChargeReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.outsideChargeReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.outsideChargeReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.fromDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.fromDate', error); },
    });
    this.outsideChargeReportControllerApi.getToDate().subscribe({
      next: (value) => { this.outsideChargeReportController.toDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.toDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.toDate', error); },
    });
    this.outsideChargeReportControllerApi.getDischargeFromDate().subscribe({
      next: (value) => { this.outsideChargeReportController.dischargeFromDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.dischargeFromDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.dischargeFromDate', error); },
    });
    this.outsideChargeReportControllerApi.getDischargeToDate().subscribe({
      next: (value) => { this.outsideChargeReportController.dischargeToDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.dischargeToDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.dischargeToDate', error); },
    });
    this.outsideChargeReportControllerApi.getInvoiceApprovedFromDate().subscribe({
      next: (value) => { this.outsideChargeReportController.invoiceApprovedFromDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.invoiceApprovedFromDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.invoiceApprovedFromDate', error); },
    });
    this.outsideChargeReportControllerApi.getInvoiceApprovedToDate().subscribe({
      next: (value) => { this.outsideChargeReportController.invoiceApprovedToDate = value; /* TODO(read): scalar_control_not_proven: outsideChargeReportController.invoiceApprovedToDate */ },
      error: (error: unknown) => { console.error('outsideChargeReportController.invoiceApprovedToDate', error); },
    });
    this.outsideChargeReportControllerApi.getPaidType().subscribe({
      next: (value) => { this.outsideChargeReportController.paidType = value; if (value != null) { this.form.patchValue({ paidType: value }); } },
      error: (error: unknown) => { console.error('outsideChargeReportController.paidType', error); },
    });
    this.outsideChargeReportControllerApi.getReportRows().subscribe({
      next: (value) => { this.outsideChargeReportController.reportRows = value;  },
      error: (error: unknown) => { console.error('outsideChargeReportController.reportRows', error); },
    });
  }

  protected processOutsidePaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: outsideChargeReportController.processOutsidePaymentReport
    // business logic not yet extracted for processOutsidePaymentReport — see eir::uir's module docs
    console.warn("processOutsidePaymentReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportOutsidePaymentReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: outsideChargeReportController.exportOutsidePaymentReportToPDF
    // business logic not yet extracted for exportOutsidePaymentReportToPDF — see eir::uir's module docs
    console.warn("exportOutsidePaymentReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
      default:
        break;
    }
  }
}
