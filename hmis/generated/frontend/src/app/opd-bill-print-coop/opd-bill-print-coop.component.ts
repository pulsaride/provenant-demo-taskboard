import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-opd-bill-print-coop',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Receipt </label>
      <label>:</label>
      <label>Date</label>
      <label>:</label>
      <label>Payment </label>
      <label>:</label>
      <label>Time</label>
      <label>:</label>
      <label>Age</label>
      <label>:</label>
      <label>Patient </label>
      <label>:</label>
      <label>Phone No</label>
      <label>:</label>
      <label>NIC / Passport</label>
      <label>:</label>
      <label>Discription</label>
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Amount</label>
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <span>{{ displayValues.code }}</span>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class OpdBillPrintCoopComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string; currentDate: string } = { code: '', currentDate: '' };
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
