import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-pharmacy-issue-cancel-receipt-custom-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Pharmacy Disposal Issue Cancellation Receipt</label>
      <label>Receipt No</label>
      <label>:</label>
      <label>Issue No</label>
      <label>:</label>
      <label>Issued Date</label>
      <label>:</label>
      <label>From Unit</label>
      <label>:</label>
      <label>To Unit</label>
      <label>:</label>
      <label>Comment</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Cancelled By : &#160;</label>
      <label>Cancelled At : &#160;</label>
      <label>Printed By : &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Printed At : &#160;</label>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class PharmacyIssueCancelReceiptCustom1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; currentDate: string } = { name: '', currentDate: '' };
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
