import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ftm-payment-detail-capture',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeDate" type="text" formControlName="chequeDate" (change)="ajax_chequeDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: class, pattern -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label>Total Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="form-control" />
      <label>Denominations</label>
      <!-- TODO(widget): ui:repeat bound to financialTransactionController.currentPayment.currencyDenominations not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" placeholder="Value" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" placeholder="Ref No" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" placeholder="Comments" />
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeDate" type="text" formControlName="chequeDate" (change)="ajax_chequeDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" placeholder="Enter Slip Comments" />
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: onfocus -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" placeholder="Value" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCardRefNo" type="text" formControlName="creditCardRefNo" (change)="ajax_creditCardRefNo_valueChange()" placeholder="Reference No" />
      <!-- TODO(widget-attributes): attributes bound to creditCardRefNo not reproduced: autocomplete, onfocus, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" placeholder="Enter Credit Card Comments" />
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: onfocus -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;financialTransactionController.updateCashDenominations&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashPaidValue&#39;, view).clientId&#125;) bound to count: ajax_listener_event_parameter -->
    </form>
  `,
})
export class FtmPaymentDetailCaptureComponent {
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    creditCardRefNo: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected ajax_paidValue_valueChange(): void {
    if (this.form.controls['paidValue'].invalid) {
      this.form.controls['paidValue'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeRefNo_valueChange(): void {
    if (this.form.controls['chequeRefNo'].invalid) {
      this.form.controls['chequeRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeDate_valueChange(): void {
    if (this.form.controls['chequeDate'].invalid) {
      this.form.controls['chequeDate'].markAsTouched();
      return;
    }
  }

  protected ajax_paidValue_valueChange_4(): void {
    if (this.form.controls['paidValue'].invalid) {
      this.form.controls['paidValue'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange_2(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeDate_valueChange_2(): void {
    if (this.form.controls['chequeDate'].invalid) {
      this.form.controls['chequeDate'].markAsTouched();
      return;
    }
  }

  protected ajax_creditCardRefNo_valueChange(): void {
    if (this.form.controls['creditCardRefNo'].invalid) {
      this.form.controls['creditCardRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_institution_valueChange_2(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
  }
}
