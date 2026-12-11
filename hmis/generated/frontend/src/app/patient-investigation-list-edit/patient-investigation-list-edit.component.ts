import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillControllerApi } from '../api/bill-controller.api';

@Component({
  selector: 'app-patient-investigation-list-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Bill ID</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billIdToAssignBillItems" type="text" formControlName="billIdToAssignBillItems" (blur)="ajax_billIdToAssignBillItems_blur()" (keyup)="ajax_billIdToAssignBillItems_keyup()" />
      <!-- TODO(widget): p:dataTable bound to cc.attrs.ptixs not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class PatientInvestigationListEditComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    billIdToAssignBillItems: [0],
  });


  protected billController: { billIdToAssignBillItems: number | null } = { billIdToAssignBillItems: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billControllerApi: BillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billControllerApi.getBillIdToAssignBillItems().subscribe({
      next: (value) => { this.billController.billIdToAssignBillItems = value; /* TODO(read): scalar_control_not_proven: billController.billIdToAssignBillItems */ },
      error: (error: unknown) => { console.error('billController.billIdToAssignBillItems', error); },
    });
  }

  protected ajax_billIdToAssignBillItems_keyup(): void {
    if (this.form.controls['billIdToAssignBillItems'].invalid) {
      this.form.controls['billIdToAssignBillItems'].markAsTouched();
      return;
    }
  }

  protected ajax_billIdToAssignBillItems_blur(): void {
    if (this.form.controls['billIdToAssignBillItems'].invalid) {
      this.form.controls['billIdToAssignBillItems'].markAsTouched();
      return;
    }
  }
}
