import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AuditEventControllerApi } from '../api/audit-event-controller.api';

@Component({
  selector: 'app-audit-event-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllAuditEvents()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to auditEventController.items not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
    </form>
  `,
})
export class AuditEventListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected auditEventController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly auditEventControllerApi: AuditEventControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.auditEventControllerApi.getFromDate().subscribe({
      next: (value) => { this.auditEventController.fromDate = value; /* TODO(read): scalar_control_not_proven: auditEventController.fromDate */ },
      error: (error: unknown) => { console.error('auditEventController.fromDate', error); },
    });
    this.auditEventControllerApi.getToDate().subscribe({
      next: (value) => { this.auditEventController.toDate = value; /* TODO(read): scalar_control_not_proven: auditEventController.toDate */ },
      error: (error: unknown) => { console.error('auditEventController.toDate', error); },
    });
  }

  protected fillAllAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: auditEventController.fillAllAuditEvents
    // business logic not yet extracted for fillAllAuditEvents — see eir::uir's module docs
    console.warn("fillAllAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
