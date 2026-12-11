import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-cc-letter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.currentDateTime }}</span>
      <label>Dear Sir/Madam,</label>
      <label>SETTLEMENT OF INVESTIGATION BILL</label>
      <label>Period : </label>
      <label> - </label>
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bills not emitted: repeat_source_unproven -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <label>Thanking You,</label>
      <label>Yours&#39; Faithfully,</label>
      <label>Accountanat,</label>
    </form>
  `,
})
export class CcLetterComponent implements OnInit {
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
