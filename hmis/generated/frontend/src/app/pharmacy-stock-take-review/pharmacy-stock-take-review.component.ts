import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';
import { PharmacyStockTakeControllerUnmatchedRowsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-stock-take-review',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.physicalCountBill.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.physicalCountBill.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.physicalCountBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.physicalCountBill.createdAt not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100"></textarea>
        <!-- TODO(widget): p:command bound to confirmUploadAndApprove not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.physicalCountBill.billItems not emitted: endpoint_not_available -->
        <table>
          <thead>
            <tr>
              <th>Sheet Row</th>
              <th>Code</th>
              <th>Name</th>
              <th>Batch</th>
              <th>Expiry</th>
              <th>Counted Qty</th>
              <th>Retail Rate</th>
              <th>Status</th>
              <th>Add as new batch</th>
            </tr>
          </thead>
          <tbody>
            @for (ur of pageOf(pharmacyStockTakeController.unmatchedRows, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    {{ ur.rowNo }}
                </td>
                <td>
                    {{ ur.code }}
                </td>
                <td>
                </td>
                <td>
                    {{ ur.batchNo }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                    {{ ur.reason }}
                </td>
                <td>
      <!-- TODO(widget): p:selectBooleanCheckbox bound to addAsNewBatch not emitted: widget_attributes_unsupported (rendered) -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pharmacyStockTakeController.unmatchedRows, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pharmacyStockTakeController.unmatchedRows, tableSize1()))"></button>
          @for (n of pageNumbers(pharmacyStockTakeController.unmatchedRows, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pharmacyStockTakeController.unmatchedRows, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pharmacyStockTakeController.unmatchedRows, tableSize1()) - 1, pageCount(pharmacyStockTakeController.unmatchedRows, tableSize1()))"></button>
          <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </nav>
      }
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;Approve this physical count and post stock adjustments?&#39;); timeout=600000 update=&#64;form :growl) bound to pharmacyStockTakeController.confirmUploadAndApprove: ajax_attribute_unsupported:timeout -->
      <!-- TODO(p:ajax event=) bound to ur.addAsNewBatch: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyStockTakeReviewComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  protected pharmacyStockTakeController: { comments: string | null; unmatchedRows: PharmacyStockTakeControllerUnmatchedRowsView[] } = { comments: null, unmatchedRows: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(25);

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
    protected readonly gates: GateOutcomes,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-review-xhtml');
    this.pharmacyStockTakeControllerApi.getComments().subscribe({
      next: (value) => { this.pharmacyStockTakeController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.comments', error); },
    });
    this.pharmacyStockTakeControllerApi.getUnmatchedRows().subscribe({
      next: (value) => { this.pharmacyStockTakeController.unmatchedRows = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.unmatchedRows', error); },
    });
  }
}
