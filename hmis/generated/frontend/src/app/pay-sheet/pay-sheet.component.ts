import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-pay-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.currentDateTime }}</span>
      <label>The Manager,</label>
      <span>{{ displayValues.string }}</span>
      <span>{{ displayValues.transAddress2 }}</span>
      <span>{{ displayValues.transAddress3 }}</span>
      <span>{{ displayValues.transAddress4 }}</span>
      <label>who is employed by us, we append below the particulars of his/her salary and deductions.</label>
      <span>{{ displayValues.salaryFromDate }}</span>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.transStaffSalaryComponantsAddition not emitted: repeat_source_unproven -->
      <label>Gross Pay</label>
      <label>Deductions:</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.transStaffSalaryComponantsSubtraction not emitted: repeat_source_unproven -->
      <label>Net Pay</label>
      <label>and </label>
      <label> is due to retire on </label>
      <label> has been in the permanent.</label>
      <label>Sevice Since </label>
      <label> The above information is Certified correct.</label>
      <label>Name</label>
      <label>:....................................................</label>
      <label>Designation</label>
      <label>:....................................................</label>
      <label>Date</label>
      <label>:....................................................</label>
      <label>Signature over Official Rubber Stamp</label>
      <label>:....................................................</label>
    </form>
  `,
})
export class PaySheetComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDateTime: string; string: string; transAddress2: string; transAddress3: string; transAddress4: string; salaryFromDate: string } = { currentDateTime: '', string: '', transAddress2: '', transAddress3: '', transAddress4: '', salaryFromDate: '' };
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
