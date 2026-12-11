import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyProcurementReportControllerApi } from '../api/pharmacy-procurement-report-controller.api';
import { PharmacyProcurementReportControllerDonationBillsView } from '../api/models';

@Component({
  selector: 'app-donation-bill-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToDonationBillListPrint()" data-legacy-body>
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
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Bill No</th>
            <th>Date</th>
            <th>Institution</th>
            <th>Department</th>
            <th>User</th>
            <th>Donator</th>
            <th>Net Total</th>
          </tr>
        </thead>
        <tbody>
          @for (b of pageOf(pharmacyProcurementReportController.donationBills, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
              </td>
              <td>
      <!-- TODO(widget): p:commandLink bound to billNo not emitted: widget_not_proven -->
      <!-- TODO(widget): p:command bound to navigateToViewDonationBill not emitted: row_command_not_carried:property_action_listener -->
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
                  {{ b.userName }}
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
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pharmacyProcurementReportController.donationBills, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pharmacyProcurementReportController.donationBills, tableSize1()))"></button>
        @for (n of pageNumbers(pharmacyProcurementReportController.donationBills, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pharmacyProcurementReportController.donationBills, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pharmacyProcurementReportController.donationBills, tableSize1()) - 1, pageCount(pharmacyProcurementReportController.donationBills, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
        </select>
      </nav>
      <button type="submit" [disabled]="submitting()">Print</button>
    </form>
  `,
})
export class DonationBillListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyProcurementReportController: { donationBills: PharmacyProcurementReportControllerDonationBillsView[] } = { donationBills: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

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

  protected navigateToDonationBillListPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyProcurementReportControllerApi.navigateToDonationBillListPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/donation-bill-list-print');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDonationBillListPrint', error);
        this.submitting.set(false);
      },
    });
  }
}
