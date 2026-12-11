import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';

@Component({
  selector: 'app-intrim-bill-green-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label class="mark">**Interim Bill**</label>
      <label>Patient Name : </label>
      <label>Guardian : </label>
      <label>Address : </label>
      <label>BHT : </label>
      <label>Room : </label>
      <label>Time of Admission : </label>
      <label>Time of Discharged : </label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.items not emitted: repeat_source_unproven -->
      <label>-------------------</label>
      <label>Total</label>
      <span>{{ displayValues.grantTotal }}</span>
      <label>Paid</label>
      <span>{{ displayValues.paid }}</span>
      <label>-------------------</label>
      <label>Due</label>
      <span>{{ displayValues.due }}</span>
      <label>===========</label>
      <label> Patient/Guardian </label>
    </form>
  `,
})
export class IntrimBillGreenSheetComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grantTotal: number; paid: number; due: number } = { grantTotal: 0, paid: 0, due: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryController: { grantTotal: number | null; paid: number | null; due: number | null } = { grantTotal: null, paid: null, due: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryControllerApi.getGrantTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grantTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grantTotal', error); },
    });
    this.bhtSummeryControllerApi.getPaid().subscribe({
      next: (value) => { this.bhtSummeryController.paid = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paid', error); },
    });
    this.bhtSummeryControllerApi.getDue().subscribe({
      next: (value) => { this.bhtSummeryController.due = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.due', error); },
    });
  }
}
