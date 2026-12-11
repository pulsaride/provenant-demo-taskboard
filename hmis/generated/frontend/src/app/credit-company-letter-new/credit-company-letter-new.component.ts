import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-credit-company-letter-new',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.currentDate }}</span>
      <label>Dear Sir/Madam,</label>
      <label>SETTLEMENT OF MEDICAL BILL</label>
      <label>&#160;&#160;</label>
      <label>&#160;&#160; </label>
      <label>&#160;</label>
      <label>with least possible.</label>
      <label>* Please not that Prevailing Bank overdraft interest rate will be applied for all overdue debts</label>
      <label>Thanking You,</label>
      <label>Yours&#39; Faithfully,</label>
      <label>Accountant,</label>
    </form>
  `,
})
export class CreditCompanyLetterNewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDate: string } = { currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
