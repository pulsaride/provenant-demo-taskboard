import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';
import { IouBillControllerMyIouConversionBillsView } from '../api/models';

@Component({
  selector: 'app-my-iou-conversions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillMyIouConversionBills()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to myConversionsFromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to myConversionsToDate not emitted: widget_type_unproven (showTime) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Date / Time</th>
            <th>Total Value</th>
            <th>Comment</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (bill of pageOf(iouBillController.myIouConversionBills, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  {{ bill.deptId }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  {{ bill.comments }}
              </td>
              <td>
                  @if (bill.cancelled === true) {<span class="badge bg-danger">Cancelled</span>}
                  @if (bill.cancelled !== true) {<span class="badge bg-success">Active</span>}
              </td>
              <td>
      <!-- TODO(widget): p:command bound to navigateToViewIouConversion not emitted: row_command_not_carried:row_argument -->
              </td>
            </tr>
          }
          @if ((iouBillController.myIouConversionBills ?? []).length === 0) {
            <tr>
              <td colspan="6">No IOU conversions found for the selected period</td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(iouBillController.myIouConversionBills, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(iouBillController.myIouConversionBills, tableSize1()))"></button>
        @for (n of pageNumbers(iouBillController.myIouConversionBills, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(iouBillController.myIouConversionBills, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(iouBillController.myIouConversionBills, tableSize1()) - 1, pageCount(iouBillController.myIouConversionBills, tableSize1()))"></button>
      </nav>
      <!-- TODO(p:commandButton class=ui-button-success mt-2 event=action update=tblConversions) bound to iouBillController.fillMyIouConversionBills: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class MyIouConversionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected iouBillController: { myConversionsFromDate: string | null; myConversionsToDate: string | null; myIouConversionBills: IouBillControllerMyIouConversionBillsView[] } = { myConversionsFromDate: null, myConversionsToDate: null, myIouConversionBills: [] };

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
    private readonly iouBillControllerApi: IouBillControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewIouConversion(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/my_iou_conversions.xhtml)
  // TODO(nav): outcome "/cashier/view_iou_conversion?faces-redirect=true" -> /view-iou-conversion; action method navigateToViewIouConversion(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/my_iou_conversions.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouBillControllerApi.getMyConversionsFromDate().subscribe({
      next: (value) => { this.iouBillController.myConversionsFromDate = value; /* TODO(read): scalar_control_not_proven: iouBillController.myConversionsFromDate */ },
      error: (error: unknown) => { console.error('iouBillController.myConversionsFromDate', error); },
    });
    this.iouBillControllerApi.getMyConversionsToDate().subscribe({
      next: (value) => { this.iouBillController.myConversionsToDate = value; /* TODO(read): scalar_control_not_proven: iouBillController.myConversionsToDate */ },
      error: (error: unknown) => { console.error('iouBillController.myConversionsToDate', error); },
    });
    this.iouBillControllerApi.getMyIouConversionBills().subscribe({
      next: (value) => { this.iouBillController.myIouConversionBills = value;  },
      error: (error: unknown) => { console.error('iouBillController.myIouConversionBills', error); },
    });
  }

  protected fillMyIouConversionBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:myConversionsFromDate:widget_type_unproven: iouBillController.fillMyIouConversionBills
    // business logic not yet extracted for fillMyIouConversionBills — see eir::uir's module docs
    console.warn("fillMyIouConversionBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
