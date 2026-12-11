import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientSpecificDepositBalanceReportControllerApi } from '../api/patient-specific-deposit-balance-report-controller.api';
import { PatientControllerPatientView, PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView } from '../api/models';

@Component({
  selector: 'app-patient-specific-deposit-balance-report',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchPatientPhoneNumber" type="text" formControlName="searchPatientPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to searchPatientPhoneNumber not reproduced: autocomplete, onfocus -->
      <button type="button" (click)="searchByPatientPhoneNumber()" [disabled]="submitting()">searchByPatientPhoneNumber</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to patientController.searchedPatients not emitted: endpoint_not_available -->
      <label class="mx-3">Name</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.nameWithTitle }}</span>
      <label class="mx-3">MRN</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.phn }}</span>
      <label class="mx-3">Gender</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.sex }}</span>
      <label class="mx-3">Age</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.ageAsString }}</span>
      <label class="mx-3">Mobile No.</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.mobile }}</span>
      <label class="mx-3">Phone No.</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.phone }}</span>
      <!-- TODO(widget): p:datePicker bound to reportDate not emitted: widget_type_unproven (showTime) -->
      <button type="button" class="ui-button-warning mr-2" (click)="processPatientDepositBalanceReport()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-secondary mr-2" (click)="clearPatientDepositBalanceReport()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientSpecificDepositBalanceReportController.patientDepositBalanceDtos not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(p:commandButton event=action process=&#64;this txtQuickSearchPhoneNumber update=ptSearch) bound to patientController.searchByPatientPhoneNumber: ajax_process_search_expression:&#64;this txtQuickSearchPhoneNumber -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:frmPatientSpecificReport:ptSearch) bound to offset:4912: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=tblResults) bound to patientSpecificDepositBalanceReportController.processPatientDepositBalanceReport: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientSpecificDepositBalanceReportController.clearPatientDepositBalanceReport: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PatientSpecificDepositBalanceReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchPatientPhoneNumber: [''],
  });


  protected patientController: { searchPatientPhoneNumber: string | null; patient: PatientControllerPatientView | null } = { searchPatientPhoneNumber: null, patient: null };

  protected patientSpecificDepositBalanceReportController: { reportDate: string | null; totalBalance: number | null; patientDepositBalanceDtos: PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView[] } = { reportDate: null, totalBalance: null, patientDepositBalanceDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientSpecificDepositBalanceReportControllerApi: PatientSpecificDepositBalanceReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getSearchPatientPhoneNumber().subscribe({
      next: (value) => { this.patientController.searchPatientPhoneNumber = value; if (value != null) { this.form.patchValue({ searchPatientPhoneNumber: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPatientPhoneNumber', error); },
    });
    this.patientControllerApi.getPatient().subscribe({
      next: (value) => { this.patientController.patient = value;  },
      error: (error: unknown) => { console.error('patientController.patient', error); },
    });
    this.patientSpecificDepositBalanceReportControllerApi.getReportDate().subscribe({
      next: (value) => { this.patientSpecificDepositBalanceReportController.reportDate = value; /* TODO(read): scalar_control_not_proven: patientSpecificDepositBalanceReportController.reportDate */ },
      error: (error: unknown) => { console.error('patientSpecificDepositBalanceReportController.reportDate', error); },
    });
    this.patientSpecificDepositBalanceReportControllerApi.getTotalBalance().subscribe({
      next: (value) => { this.patientSpecificDepositBalanceReportController.totalBalance = value;  },
      error: (error: unknown) => { console.error('patientSpecificDepositBalanceReportController.totalBalance', error); },
    });
    this.patientSpecificDepositBalanceReportControllerApi.getPatientDepositBalanceDtos().subscribe({
      next: (value) => { this.patientSpecificDepositBalanceReportController.patientDepositBalanceDtos = value;  },
      error: (error: unknown) => { console.error('patientSpecificDepositBalanceReportController.patientDepositBalanceDtos', error); },
    });
  }

  protected searchByPatientPhoneNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this txtQuickSearchPhoneNumber: patientController.searchByPatientPhoneNumber
    // business logic not yet extracted for searchByPatientPhoneNumber — see eir::uir's module docs
    console.warn("searchByPatientPhoneNumber: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processPatientDepositBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:reportDate:widget_type_unproven: patientSpecificDepositBalanceReportController.processPatientDepositBalanceReport
    // business logic not yet extracted for processPatientDepositBalanceReport — see eir::uir's module docs
    console.warn("processPatientDepositBalanceReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearPatientDepositBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:reportDate:widget_type_unproven: patientSpecificDepositBalanceReportController.clearPatientDepositBalanceReport
    // business logic not yet extracted for clearPatientDepositBalanceReport — see eir::uir's module docs
    console.warn("clearPatientDepositBalanceReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
