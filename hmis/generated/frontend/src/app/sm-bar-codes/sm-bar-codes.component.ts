import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-sm-bar-codes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:selectBooleanButton bound to printIndividualBarcodes not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): call bound to patientInvestigationController.navigateToSamplesFromSelectedBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.selectedBillBarcodes not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.selectedBillBarcodes not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=change process=cheindbar update=test barcode) bound to patientInvestigationController.printIndividualBarcodes: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SmBarCodesComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientInvestigationController: { printIndividualBarcodes: boolean | null } = { printIndividualBarcodes: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getPrintIndividualBarcodes().subscribe({
      next: (value) => { this.patientInvestigationController.printIndividualBarcodes = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.printIndividualBarcodes */ },
      error: (error: unknown) => { console.error('patientInvestigationController.printIndividualBarcodes', error); },
    });
  }
}
