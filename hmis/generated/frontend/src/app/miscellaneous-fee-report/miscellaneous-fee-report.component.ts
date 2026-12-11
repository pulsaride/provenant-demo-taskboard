import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MiscellaneousStaffFeeControllerApi } from '../api/miscellaneous-staff-fee-controller.api';

@Component({
  selector: 'app-miscellaneous-fee-report',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, pattern, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, pattern, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to filterStaff not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="filterMiscellaneousFees()" [disabled]="submitting()">Search</button>
      <button type="button" (click)="clearReportFilters()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to miscellaneousStaffFeeController.filteredMiscellaneousFees not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(p:commandButton event=action update=formFeeReport:panelResults formFeeReport:growl) bound to miscellaneousStaffFeeController.filterMiscellaneousFees: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=formFeeReport) bound to miscellaneousStaffFeeController.clearReportFilters: ajax_owner_not_emitted -->
    </form>
  `,
})
export class MiscellaneousFeeReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null, [Validators.required]],
    toDate: [null as string | null, [Validators.required]],
  });


  protected miscellaneousStaffFeeController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly miscellaneousStaffFeeControllerApi: MiscellaneousStaffFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.miscellaneousStaffFeeControllerApi.getFromDate().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.fromDate', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getToDate().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.toDate', error); },
    });
  }

  protected filterMiscellaneousFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: miscellaneousStaffFeeController.filterMiscellaneousFees
    // business logic not yet extracted for filterMiscellaneousFees — see eir::uir's module docs
    console.warn("filterMiscellaneousFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearReportFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:toDate:widget_type_unproven: miscellaneousStaffFeeController.clearReportFilters
    // business logic not yet extracted for clearReportFilters — see eir::uir's module docs
    console.warn("clearReportFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
