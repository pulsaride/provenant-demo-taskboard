import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-credit-company-letter-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.currentDateTime }}</span>
      <label>Dear Sir / Madam,</label>
      <label>SETTLEMENT OF MEDICAL BILL</label>
      <label>Settlement of Hospital Charges Against Bill No</label>
      <label>:</label>
      <label>&#160;&#160;&#160;&#160;</label>
      <label>I wish to inform you that the above person has received treatment at this Hospital.</label>
      <label>Enclosed please find our bill total for Rs.</label>
      <label>&#160;&#160;</label>
      <label>&#160;&#160; </label>
      <label>being his / her Hospital charges &amp; Professional Charges.</label>
      <label>You are kindly requested to remit this amount by cheque written in favour of -</label>
      <label>&#160;</label>
      <label>with least possible.</label>
      <label>* Please not that Prevailing Bank overdraft interest rate will be applied for all overdue debts</label>
      <label>Thanking You,</label>
      <label>Your&#39;s Faithfully,</label>
      <label>..............................................</label>
      <label>B.A. Lahiru Piyabandu</label>
      <label>Accountant</label>
    </form>
  `,
})
export class CreditCompanyLetter1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDateTime: string } = { currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }
}
