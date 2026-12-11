import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IouTrackControllerApi } from '../api/iou-track-controller.api';

@Component({
  selector: 'app-iou-track',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillIous()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="status" formControlName="status">
        <option value="ALL">All</option>
        <option value="OPEN">Open</option>
        <option value="SETTLED">Settled</option>
        <option value="CONVERTED">Converted to Cash</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to status not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to debtorStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to holder not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to iouTrackController.ious not emitted: table_attributes_unsupported (column:rendered) -->
      <span>{{ displayValues.openValueLabel }}</span>
      <span>{{ displayValues.openValue }}</span>
    </form>
  `,
})
export class IouTrackComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { openValueLabel: string; openValue: number } = { openValueLabel: '', openValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    status: [''],
  });


  protected iouTrackController: { fromDate: string | null; toDate: string | null; status: string | null } = { fromDate: null, toDate: null, status: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly iouTrackControllerApi: IouTrackControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouTrackControllerApi.getFromDate().subscribe({
      next: (value) => { this.iouTrackController.fromDate = value; /* TODO(read): scalar_control_not_proven: iouTrackController.fromDate */ },
      error: (error: unknown) => { console.error('iouTrackController.fromDate', error); },
    });
    this.iouTrackControllerApi.getToDate().subscribe({
      next: (value) => { this.iouTrackController.toDate = value; /* TODO(read): scalar_control_not_proven: iouTrackController.toDate */ },
      error: (error: unknown) => { console.error('iouTrackController.toDate', error); },
    });
    this.iouTrackControllerApi.getStatus().subscribe({
      next: (value) => { this.iouTrackController.status = value; if (value != null) { this.form.patchValue({ status: value }); } },
      error: (error: unknown) => { console.error('iouTrackController.status', error); },
    });
  }

  protected fillIous(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: iouTrackController.fillIous
    // business logic not yet extracted for fillIous — see eir::uir's module docs
    console.warn("fillIous: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
