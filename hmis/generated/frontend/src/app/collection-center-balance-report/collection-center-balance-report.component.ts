import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-collection-center-balance-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="processCollectionCenterBalance()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportCollectionCenterBalanceReportToPDF()" [disabled]="submitting()">PDF </button>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
      <button type="button" routerLink="/collection-center-balance-report-view">collection-center-balance-report-view</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to reportController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectionCenterBalanceReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { toDate: string; name: string } = { toDate: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value;  },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
  }

  protected processCollectionCenterBalance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processCollectionCenterBalance
    // business logic not yet extracted for processCollectionCenterBalance — see eir::uir's module docs
    console.warn("processCollectionCenterBalance: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterBalanceReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportCollectionCenterBalanceReportToPDF
    // business logic not yet extracted for exportCollectionCenterBalanceReportToPDF — see eir::uir's module docs
    console.warn("exportCollectionCenterBalanceReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
