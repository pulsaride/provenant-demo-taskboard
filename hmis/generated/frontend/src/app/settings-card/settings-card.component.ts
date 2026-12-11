import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { InwardRawTextReceiptControllerApi } from '../api/inward-raw-text-receipt-controller.api';

@Component({
  selector: 'app-settings-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="card config-section mt-3">
        <div class="card-header"><i class="fas fa-file-lines me-2"></i>&ngsp;<span>Raw Text (Dot-Matrix) - <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available --></span></div>
        <div class="card-body">
          <div class="mb-3">
            <label for="rawTextPaper" class="ms-2">Use Raw Text paper in this department</label>
            <input id="rawTextPaper" type="checkbox" formControlName="rawTextPaper" />
            <div class="text-muted" style="font-size: 0.85em;"> Replaces the paper formats above for this department. Receipts download as a .prn file that the print agent sends straight to the dot-matrix printer. </div>
          </div>
          <div class="row g-2 align-items-center mb-2">
            <div class="col-7"><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Top margin (lines)</label></div>
            <div class="col-5">
              <!-- TODO(widget): p:inputNumber bound to topMarginLines not emitted: widget_not_proven -->
            </div>
            <div class="col-7"><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Line width (characters)</label></div>
            <div class="col-5">
              <!-- TODO(widget): p:inputNumber bound to lineWidth not emitted: widget_not_proven -->
            </div>
          </div>
          <div class="mb-2">
            <label for="preprintedStationery" class="ms-2">Pre-printed stationery (no hospital header)</label>
            <input id="preprintedStationery" type="checkbox" formControlName="preprintedStationery" />
          </div>
          <div class="mb-2">
            <label for="showAdmissionType" class="ms-2">Show admission type</label>
            <input id="showAdmissionType" type="checkbox" formControlName="showAdmissionType" />
          </div>
          <div class="mb-2">
            <label for="showPatientAddress" class="ms-2">Show patient address</label>
            <input id="showPatientAddress" type="checkbox" formControlName="showPatientAddress" />
          </div>
          <div class="mb-2">
            <label for="showPatientPhone" class="ms-2">Show patient phone</label>
            <input id="showPatientPhone" type="checkbox" formControlName="showPatientPhone" />
          </div>
          <div class="text-muted" style="font-size: 0.85em;"> If the ends of lines are cut off at the right edge of the paper, lower the line width. </div>
        </div>
      </div>
    </form>
  `,
})
export class SettingsCardComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    rawTextPaper: [false],
    preprintedStationery: [false],
    showAdmissionType: [false],
    showPatientAddress: [false],
    showPatientPhone: [false],
  });


  protected inwardRawTextReceiptController: { topMarginLines: number | null; lineWidth: number | null } = { topMarginLines: null, lineWidth: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly inwardRawTextReceiptControllerApi: InwardRawTextReceiptControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardRawTextReceiptControllerApi.getTopMarginLines().subscribe({
      next: (value) => { this.inwardRawTextReceiptController.topMarginLines = value;  },
      error: (error: unknown) => { console.error('inwardRawTextReceiptController.topMarginLines', error); },
    });
    this.inwardRawTextReceiptControllerApi.getLineWidth().subscribe({
      next: (value) => { this.inwardRawTextReceiptController.lineWidth = value;  },
      error: (error: unknown) => { console.error('inwardRawTextReceiptController.lineWidth', error); },
    });
  }
}
