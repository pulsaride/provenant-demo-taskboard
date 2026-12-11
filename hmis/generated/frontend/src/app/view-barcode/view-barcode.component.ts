import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';

@Component({
  selector: 'app-view-barcode',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <h1>View Barcode </h1>
      <div class="ui-panel">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div class="d-flex justify-content-between">
              <div class="d-flex gap-2"><i class="fa fa-barcode mt-3" aria-hidden="true"></i>&ngsp;<label class="mt-2">Barcode Sticker</label></div>
              <div class="d-flex gap-2">
                <label class="mt-2">Print Individual Barcodes</label>
                <!-- TODO(widget): p:selectBooleanButton bound to printIndividualBarcodes not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
                <div class="d-flex gap-3">
      <!-- TODO(widget): call bound to laboratoryManagementController.navigateToDTOSamplesFromSelectedBill not emitted: endpoint_not_available -->
                </div>
              </div>
            </div>
          </span>
        </div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to laboratoryManagementController.selectedBillBarcodes not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to laboratoryManagementController.selectedBillBarcodes not emitted: endpoint_not_available -->
        </div>
      </div>
      <!-- TODO(p:ajax event=change process=cheindbar update=test barcode) bound to laboratoryManagementController.printIndividualBarcodes: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ViewBarcodeComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected laboratoryManagementController: { printIndividualBarcodes: boolean | null } = { printIndividualBarcodes: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laboratoryManagementControllerApi.getPrintIndividualBarcodes().subscribe({
      next: (value) => { this.laboratoryManagementController.printIndividualBarcodes = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.printIndividualBarcodes */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.printIndividualBarcodes', error); },
    });
  }
}
