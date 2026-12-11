import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-intrim-estimate',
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
      <label>Type Patient Name or BHT : </label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="createTablesWithEstimatedProfessionalFees()" [disabled]="submitting()">Select</button>
      <button type="button" (click)="createTablesWithEstimatedProfessionalFees()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="toSettle()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="toPrintItrim()" [disabled]="submitting()">Print Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <label>Total Charges :</label>
      <span>{{ displayValues.grantTotal }}</span>
      <label>Paid By Patient : </label>
      <span>{{ displayValues.paid }}</span>
      <span>{{ displayValues.due }}</span>
      <label>Discharge Time</label>
      <!-- TODO(widget): p:datePicker bound to date not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="createTablesWithEstimatedProfessionalFees()" [disabled]="submitting()">Recalculate</button>
      <button type="button" (click)="discharge()" [disabled]="submitting()">Discharge</button>
      <button type="button" (click)="dischargeCancel()" [disabled]="submitting()">Discharge Cancel</button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.chargeItemTotals not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.departmentBillItems not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.pharmacyIssues not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.storeIssues not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.additionalChargeBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.allStaffFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.doctorAndNurseFee not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.paymentBill not emitted: endpoint_not_available -->
      <button type="button" routerLink="/inward-edit-bill-item-view">inward-edit-bill-item-view</button>
      <button type="button" routerLink="/inward-pharmacy-reprint-bill-return-bht">inward-pharmacy-reprint-bill-return-bht</button>
      <button type="button" routerLink="/inward-reprint-bill">inward-reprint-bill</button>
      <button type="button" routerLink="/inward-reprint-bill-payment">inward-reprint-bill-payment</button>
      <button type="button" routerLink="/inward-reprint-bill-professional">inward-reprint-bill-professional</button>
      <button type="button" routerLink="/inward-store-reprint-bill-return-bht">inward-store-reprint-bill-return-bht</button>
      <button type="button" routerLink="/inward-store-reprint-bill-sale-bht">inward-store-reprint-bill-sale-bht</button>
      <button type="button" routerLink="/pharmacy-reprint-bill-sale-bht">pharmacy-reprint-bill-sale-bht</button>
    </form>
  `,
})
export class InwardBillIntrimEstimateComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grantTotal: number; paid: number; due: number } = { grantTotal: 0, paid: 0, due: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryController: { grantTotal: number | null; paid: number | null; due: number | null; date: string | null } = { grantTotal: null, paid: null, due: null, date: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_arity_mismatch; action method bhtSummeryController.updatePatientItem(path, literal): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bill_intrim_estimate.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryControllerApi.getGrantTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grantTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grantTotal', error); },
    });
    this.bhtSummeryControllerApi.getPaid().subscribe({
      next: (value) => { this.bhtSummeryController.paid = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paid', error); },
    });
    this.bhtSummeryControllerApi.getDue().subscribe({
      next: (value) => { this.bhtSummeryController.due = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.due', error); },
    });
    this.bhtSummeryControllerApi.getDate().subscribe({
      next: (value) => { this.bhtSummeryController.date = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.date */ },
      error: (error: unknown) => { console.error('bhtSummeryController.date', error); },
    });
  }

  protected createTablesWithEstimatedProfessionalFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createTablesWithEstimatedProfessionalFees
    // business logic not yet extracted for createTablesWithEstimatedProfessionalFees — see eir::uir's module docs
    console.warn("createTablesWithEstimatedProfessionalFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.toSettle
    // business logic not yet extracted for toSettle — see eir::uir's module docs
    console.warn("toSettle: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_estimate.xhtml)
    this.submitting.set(false);
  }

  protected toPrintItrim(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.toPrintItrim
    // business logic not yet extracted for toPrintItrim — see eir::uir's module docs
    console.warn("toPrintItrim: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_estimate.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_estimate.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_estimate.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected discharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.discharge
    // business logic not yet extracted for discharge — see eir::uir's module docs
    console.warn("discharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected dischargeCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.dischargeCancel
    // business logic not yet extracted for dischargeCancel — see eir::uir's module docs
    console.warn("dischargeCancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
