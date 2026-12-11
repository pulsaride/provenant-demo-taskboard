import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-view-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillCollectingCentreCourierPatientInvestigations()" data-legacy-body>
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
      <label class="form-label">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label>To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label class="form-label">Collecting Centre*</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of loggableCollectingCentresOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <label class="form-label">Order No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <label class="form-label">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
      <label class="form-label">Patient Phone</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientPhone" type="text" formControlName="patientPhone" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
      <label class="form-label">Investigation Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="itemName" type="text" formControlName="itemName" />
      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.patientInvestigations not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ViewReportsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableCollectingCentresOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    itemName: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected fillCollectingCentreCourierPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.fillCollectingCentreCourierPatientInvestigations
    // business logic not yet extracted for fillCollectingCentreCourierPatientInvestigations — see eir::uir's module docs
    console.warn("fillCollectingCentreCourierPatientInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
