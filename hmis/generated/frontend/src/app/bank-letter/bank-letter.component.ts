import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-bank-letter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Date : </label>
      <span>{{ displayValues.currentDateTime }}</span>
      <label>You Ref.</label>
      <label>The Manager,</label>
      <label>Dear Sir/Madam,</label>
      <label>Name</label>
      <label>Account No/Facility No</label>
      <label>Value</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.salary not emitted: repeat_source_unproven -->
      <label>Thanking You,</label>
      <label>Yours&#39; Faithfully,</label>
    </form>
  `,
})
export class BankLetterComponent implements OnInit {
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
