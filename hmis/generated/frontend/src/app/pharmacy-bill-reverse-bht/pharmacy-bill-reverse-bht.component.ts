import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-pharmacy-bill-reverse-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="reversePharmacyDirectIssueToBht()" data-legacy-body>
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
      <input id="comments" type="text" formControlName="comments" placeholder="Enter Comments for Reversal" />
      <button type="submit" [disabled]="submitting()">Reverse Bill</button>
      <label>Bill No:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Date &amp; Time:</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Bill Type:</label>
      <span>{{ displayValues.billType }}</span>
      <label>Status:</label>
      <label>Net Total:</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Created By:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Department:</label>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): output bound to pharmacyBillSearch.bill.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyBillSearch.bill.netTotal not emitted: endpoint_not_available -->
      <label>Reverse Bill No:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Reversed Date:</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Reversed By:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
    </form>
  `,
})
export class PharmacyBillReverseBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; createdAt: string; billType: unknown; netTotal: number; nameWithTitle: string; name: string } = { deptId: '', createdAt: '', billType: null, netTotal: 0, nameWithTitle: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected reversePharmacyDirectIssueToBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacyBillSearch.reversePharmacyDirectIssueToBht
    // business logic not yet extracted for reversePharmacyDirectIssueToBht — see eir::uir's module docs
    console.warn("reversePharmacyDirectIssueToBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
