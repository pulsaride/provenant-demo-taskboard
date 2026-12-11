import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-credit-letter-bht-vat-invoice',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>TAX INVOICE</label>
      <label>Company Reg. No - PV16123</label>
      <label>VAT Reg. No - 114103438-7000</label>
      <span>{{ displayValues.currentDateTime }}</span>
      <label>Dear Sir/Madam,</label>
      <label>Period : </label>
      <label> - </label>
      <!-- TODO(widget): p:dataTable bound to cc.attrs.patientEncounters not emitted: repeat_source_unproven -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.staff.workingDepartment.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <label>Thanking You,</label>
      <label>Yours&#39; Faithfully,</label>
      <label>Accountant,</label>
    </form>
  `,
})
export class CreditLetterBhtVatInvoiceComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDateTime: string } = { currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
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
