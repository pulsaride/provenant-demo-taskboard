import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CreditCompanyDueControllerApi } from '../api/credit-company-due-controller.api';

@Component({
  selector: 'app-credit-company-opd-due',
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option value="ALL">All Bills (ALL)</option>
        <option value="OPD">OPD Bills (OPD)</option>
        <option value="PHARMACY">Pharmacy Bills (PHARMACY)</option>
        <option value="PACKAGE">Package Bills (PACKAGE)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Company" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <button type="button" (click)="createOpdCreditDueByBillTypeAtomic()" [disabled]="submitting()">Process Due </button>
      <button type="button" (click)="downloadExcel()" [disabled]="submitting()">Download Excel </button>
      <button type="button" (click)="exportOpdCreditDueToPDF()" [disabled]="submitting()">PDF </button>
      <button type="button" (click)="settleSelectedOpdDueBills()" [disabled]="submitting()">Settle Selected Bills</button>
      <!-- TODO(widget): p:dataTable bound to creditCompanyDueController.items not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <button type="button" routerLink="/credit-company-opd-due-print">credit-company-opd-due-print</button>
      <!-- TODO(f:ajax event=dateSelect process=toDate &#64;this update=lst) bound to creditCompanyDueController.fromDate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this fromDate update=lst) bound to creditCompanyDueController.toDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;all) bound to billType: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=:dueForm:lst) bound to creditCompanyDueController.selectAllPaymentsForInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCompanyOpdDueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billType: [''],
    creditCompany: [''],
  });


  protected creditCompanyDueController: { fromDate: string | null; toDate: string | null; billType: string | null } = { fromDate: null, toDate: null, billType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyDueControllerApi: CreditCompanyDueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditCompanyDueControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditCompanyDueController.fromDate = value; /* TODO(read): scalar_control_not_proven: creditCompanyDueController.fromDate */ },
      error: (error: unknown) => { console.error('creditCompanyDueController.fromDate', error); },
    });
    this.creditCompanyDueControllerApi.getToDate().subscribe({
      next: (value) => { this.creditCompanyDueController.toDate = value; /* TODO(read): scalar_control_not_proven: creditCompanyDueController.toDate */ },
      error: (error: unknown) => { console.error('creditCompanyDueController.toDate', error); },
    });
    this.creditCompanyDueControllerApi.getBillType().subscribe({
      next: (value) => { this.creditCompanyDueController.billType = value; if (value != null) { this.form.patchValue({ billType: value }); } },
      error: (error: unknown) => { console.error('creditCompanyDueController.billType', error); },
    });
  }

  protected createOpdCreditDueByBillTypeAtomic(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.createOpdCreditDueByBillTypeAtomic
    // business logic not yet extracted for createOpdCreditDueByBillTypeAtomic — see eir::uir's module docs
    console.warn("createOpdCreditDueByBillTypeAtomic: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.downloadExcel
    // business logic not yet extracted for downloadExcel — see eir::uir's module docs
    console.warn("downloadExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportOpdCreditDueToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.exportOpdCreditDueToPDF
    // business logic not yet extracted for exportOpdCreditDueToPDF — see eir::uir's module docs
    console.warn("exportOpdCreditDueToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleSelectedOpdDueBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.settleSelectedOpdDueBills
    // business logic not yet extracted for settleSelectedOpdDueBills — see eir::uir's module docs
    console.warn("settleSelectedOpdDueBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/credit/credit_company_opd_due.xhtml)
    this.submitting.set(false);
  }
}
