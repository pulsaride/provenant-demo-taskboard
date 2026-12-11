import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-collection-centre-book-wise-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withoutDateRange" type="checkbox" formControlName="withoutDateRange" />
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashBookNumber" type="text" formControlName="cashBookNumber" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withDeletedBooks" type="checkbox" formControlName="withDeletedBooks" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withInactiveBooks" type="checkbox" formControlName="withInactiveBooks" />
      <button type="button" (click)="generateCollectionCenterBookWiseDetailReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportCollectionCenterBookWiseDetailToExcel()" [disabled]="submitting()">Excel </button>
      <button type="button" (click)="exportCollectionCenterBookWiseDetailToPdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue) -->
      <button type="button" routerLink="/collection-center-book-wise-detail-view">collection-center-book-wise-detail-view</button>
      <!-- TODO(p:ajax event= update=fromDate toDate) bound to withoutDateRange: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CollectionCentreBookWiseDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    withoutDateRange: [false],
    cashBookNumber: [''],
    withDeletedBooks: [false],
    withInactiveBooks: [false],
  });


  protected reportsController: { fromDate: string | null; toDate: string | null; withoutDateRange: boolean | null; cashBookNumber: string | null; withDeletedBooks: boolean | null; withInactiveBooks: boolean | null } = { fromDate: null, toDate: null, withoutDateRange: null, cashBookNumber: null, withDeletedBooks: null, withInactiveBooks: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportsController.fromDate */ },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value; /* TODO(read): scalar_control_not_proven: reportsController.toDate */ },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
    this.reportsControllerApi.getWithoutDateRange().subscribe({
      next: (value) => { this.reportsController.withoutDateRange = value; /* TODO(read): scalar_control_not_proven: reportsController.withoutDateRange */ },
      error: (error: unknown) => { console.error('reportsController.withoutDateRange', error); },
    });
    this.reportsControllerApi.getCashBookNumber().subscribe({
      next: (value) => { this.reportsController.cashBookNumber = value; if (value != null) { this.form.patchValue({ cashBookNumber: value }); } },
      error: (error: unknown) => { console.error('reportsController.cashBookNumber', error); },
    });
    this.reportsControllerApi.getWithDeletedBooks().subscribe({
      next: (value) => { this.reportsController.withDeletedBooks = value; /* TODO(read): scalar_control_not_proven: reportsController.withDeletedBooks */ },
      error: (error: unknown) => { console.error('reportsController.withDeletedBooks', error); },
    });
    this.reportsControllerApi.getWithInactiveBooks().subscribe({
      next: (value) => { this.reportsController.withInactiveBooks = value; /* TODO(read): scalar_control_not_proven: reportsController.withInactiveBooks */ },
      error: (error: unknown) => { console.error('reportsController.withInactiveBooks', error); },
    });
  }

  protected generateCollectionCenterBookWiseDetailReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.generateCollectionCenterBookWiseDetailReport
    // business logic not yet extracted for generateCollectionCenterBookWiseDetailReport — see eir::uir's module docs
    console.warn("generateCollectionCenterBookWiseDetailReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterBookWiseDetailToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportCollectionCenterBookWiseDetailToExcel
    // business logic not yet extracted for exportCollectionCenterBookWiseDetailToExcel — see eir::uir's module docs
    console.warn("exportCollectionCenterBookWiseDetailToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterBookWiseDetailToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportCollectionCenterBookWiseDetailToPdf
    // business logic not yet extracted for exportCollectionCenterBookWiseDetailToPdf — see eir::uir's module docs
    console.warn("exportCollectionCenterBookWiseDetailToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
