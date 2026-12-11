import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyProcurementReportControllerApi } from '../api/pharmacy-procurement-report-controller.api';
import { PharmacyProcurementReportControllerDonationBillsView } from '../api/models';

@Component({
  selector: 'app-donation-bill-list-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToDonationBillList()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Back</button>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Date</th>
            <th>Institution</th>
            <th>Department</th>
            <th>Donator</th>
            <th>Net Total</th>
          </tr>
        </thead>
        <tbody>
          @for (b of pharmacyProcurementReportController.donationBills; track $index) {
            <tr>
              <td>
                  {{ b.billNo }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ b.institutionName }}
              </td>
              <td>
                  {{ b.departmentName }}
              </td>
              <td>
                  {{ b.patientName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class DonationBillListPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyProcurementReportController: { donationBills: PharmacyProcurementReportControllerDonationBillsView[] } = { donationBills: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly pharmacyProcurementReportControllerApi: PharmacyProcurementReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyProcurementReportControllerApi.getDonationBills().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.donationBills = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.donationBills', error); },
    });
  }

  protected navigateToDonationBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyProcurementReportControllerApi.navigateToDonationBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/donation-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDonationBillList', error);
        this.submitting.set(false);
      },
    });
  }
}
