import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';

@Component({
  selector: 'app-pharmacy-stock-take-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="parseAndPersistNavigate()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <div class="container-fluid">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <i class="fa fa-upload fa-lg" style="margin-right: 12px;"></i>
                <div><span class="h4 mb-0">Upload Stock Adjustments</span>&ngsp;<small class="d-block opacity-75">Import physical stock count data from Excel sheets</small></div>
              </div>
              <!-- TODO(ui_text): command_text_not_carried -->
            </div>
            <div class="card-body">
              <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.institutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.departmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.departmentType not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.createdAt not emitted: endpoint_not_available -->
              <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
              <button type="submit" [disabled]="submitting()">Process Upload &amp; Review</button>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-physical-count-pending">pharmacy-physical-count-pending</button>
    </form>
  `,
})
export class PharmacyStockTakeUploadComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-upload-xhtml');
  }

  protected parseAndPersistNavigate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_stock_take_upload.xhtml)
    this.pharmacyStockTakeControllerApi.parseAndPersistNavigate().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('parseAndPersistNavigate', error);
        this.submitting.set(false);
      },
    });
  }
}
