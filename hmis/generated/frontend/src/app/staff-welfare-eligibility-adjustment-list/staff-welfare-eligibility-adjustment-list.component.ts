import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { StaffControllerApi } from '../api/staff-controller.api';

@Component({
  selector: 'app-staff-welfare-eligibility-adjustment-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="assignEligibleWelfareLimitToSelectedStaff()" data-legacy-body>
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
      <input id="eligibleWelfareLimit" type="text" formControlName="eligibleWelfareLimit" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to eligibleWelfareLimit not reproduced: validation_message:requiredMessage -->
      <button type="submit" [disabled]="submitting()">Assign Welfare Eligibility to All Selected Staff </button>
      <!-- TODO(widget): p:dataTable bound to staffController.staff not emitted: table_attributes_unsupported (column:class, column:selectionBox, column:sortBy, selection, selectionMode) -->
    </form>
  `,
})
export class StaffWelfareEligibilityAdjustmentListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    eligibleWelfareLimit: [0, [Validators.required]],
  });


  protected staffController: { eligibleWelfareLimit: number | null } = { eligibleWelfareLimit: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageStaff(path): argument binding unproven, no call emitted (source: src/main/webapp/admin/staff/staff_welfare_eligibility_adjustment_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffControllerApi.getEligibleWelfareLimit().subscribe({
      next: (value) => { this.staffController.eligibleWelfareLimit = value; /* TODO(read): scalar_control_not_proven: staffController.eligibleWelfareLimit */ },
      error: (error: unknown) => { console.error('staffController.eligibleWelfareLimit', error); },
    });
  }

  protected assignEligibleWelfareLimitToSelectedStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: staffController.assignEligibleWelfareLimitToSelectedStaff
    // business logic not yet extracted for assignEligibleWelfareLimitToSelectedStaff — see eir::uir's module docs
    console.warn("assignEligibleWelfareLimitToSelectedStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
