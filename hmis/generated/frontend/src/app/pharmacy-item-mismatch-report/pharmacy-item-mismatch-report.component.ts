import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyItemExcelManagerApi } from '../api/pharmacy-item-excel-manager.api';
import { PharmacyItemExcelManagerItemNotPresentView } from '../api/models';

@Component({
  selector: 'app-pharmacy-item-mismatch-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="detectMismatch()" data-legacy-body>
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
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Submit</button>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Item</th>
            <th>Code</th>
            <th>Barcode</th>
            <th>Generic</th>
            <th>Strength</th>
            <th>Strength Unit</th>
            <th>Pack Size</th>
            <th>Issue Units</th>
            <th>Pack Size</th>
          </tr>
        </thead>
        <tbody>
          @for (inp of pharmacyItemExcelManager.itemNotPresent; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacyItemExcelManager.itemNotPresent not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to pharmacyItemExcelManager.itemsWithDifferentCode not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to pharmacyItemExcelManager.itemsWithDifferentGenericName not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class PharmacyItemMismatchReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyItemExcelManager: { itemNotPresent: PharmacyItemExcelManagerItemNotPresentView[] } = { itemNotPresent: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyItemExcelManagerApi: PharmacyItemExcelManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyItemExcelManagerApi.getItemNotPresent().subscribe({
      next: (value) => { this.pharmacyItemExcelManager.itemNotPresent = value;  },
      error: (error: unknown) => { console.error('pharmacyItemExcelManager.itemNotPresent', error); },
    });
  }

  protected detectMismatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_item_mismatch_report.xhtml)
    this.pharmacyItemExcelManagerApi.detectMismatch().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('detectMismatch', error);
        this.submitting.set(false);
      },
    });
  }
}
