import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillPackageMedicalControllerApi } from '../api/bill-package-medical-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-report-opd-package',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createOtherPackageBillItemsOld()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="frmDate" type="text" formControlName="frmDate" />
      <!-- TODO(widget-attributes): attributes bound to frmDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serviceItem" type="text" autocomplete="off" [value]="label_serviceItem()" (input)="suggest_serviceItem($any($event.target).value)" (blur)="blur_serviceItem()" />
      <ul role="listbox" [hidden]="suggestions_serviceItem().length === 0">@for (suggestion of suggestions_serviceItem(); track suggestion['value']) {<li role="option" (mousedown)="pick_serviceItem(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to serviceItem not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to billPackageMedicalController.billItems not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to billPackageMedicalController.canceledBillItemLst not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to billPackageMedicalController.refundedBillItemLst not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
    </form>
  `,
})
export class ReportOpdPackageComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    frmDate: [null as string | null],
    toDate: [null as string | null],
    serviceItem: [''],
  });


  protected billPackageMedicalController: { frmDate: string | null; toDate: string | null; billedBillTotal: number | null; canceledBillTotal: number | null; refundedBillTotal: number | null } = { frmDate: null, toDate: null, billedBillTotal: null, canceledBillTotal: null, refundedBillTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billPackageMedicalControllerApi: BillPackageMedicalControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportCashier/report_opd_package.xhtml@4285)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billPackageMedicalControllerApi.getFrmDate().subscribe({
      next: (value) => { this.billPackageMedicalController.frmDate = value; if (value != null) { this.form.patchValue({ frmDate: value }); } },
      error: (error: unknown) => { console.error('billPackageMedicalController.frmDate', error); },
    });
    this.billPackageMedicalControllerApi.getToDate().subscribe({
      next: (value) => { this.billPackageMedicalController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billPackageMedicalController.toDate', error); },
    });
    this.billPackageMedicalControllerApi.getBilledBillTotal().subscribe({
      next: (value) => { this.billPackageMedicalController.billedBillTotal = value;  },
      error: (error: unknown) => { console.error('billPackageMedicalController.billedBillTotal', error); },
    });
    this.billPackageMedicalControllerApi.getCanceledBillTotal().subscribe({
      next: (value) => { this.billPackageMedicalController.canceledBillTotal = value;  },
      error: (error: unknown) => { console.error('billPackageMedicalController.canceledBillTotal', error); },
    });
    this.billPackageMedicalControllerApi.getRefundedBillTotal().subscribe({
      next: (value) => { this.billPackageMedicalController.refundedBillTotal = value;  },
      error: (error: unknown) => { console.error('billPackageMedicalController.refundedBillTotal', error); },
    });
  }

  protected createOtherPackageBillItemsOld(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billPackageMedicalController.createOtherPackageBillItemsOld
    // business logic not yet extracted for createOtherPackageBillItemsOld — see eir::uir's module docs
    console.warn("createOtherPackageBillItemsOld: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_serviceItem = signal<readonly Record<string, string>[]>([]);
  protected readonly label_serviceItem = signal<string>('');

  protected suggest_serviceItem(text: string): void {
    this.label_serviceItem.set(text);
    this.form.get('serviceItem')?.setValue('');
    if (text.length < 1) {
      this.suggestions_serviceItem.set([]);
      return;
    }
    this.itemControllerApi.getCompleteOpdItemsByNamesAndCode({ query: text }).subscribe({
      next: (list) => this.suggestions_serviceItem.set(list ?? []),
      error: (error: unknown) => console.error('completeOpdItemsByNamesAndCode', error),
    });
  }

  protected pick_serviceItem(suggestion: Record<string, string>): void {
    this.label_serviceItem.set(suggestion['label']);
    this.form.get('serviceItem')?.setValue(suggestion['value']);
    this.suggestions_serviceItem.set([]);
  }

  protected blur_serviceItem(): void {
    this.suggestions_serviceItem.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('serviceItem')?.value === '') {
      this.label_serviceItem.set('');
    }
  }
}
