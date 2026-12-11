import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-disposal-issue-return-custom-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Pharmacy Disposal Return Receipt</label>
      <label>Receipt No</label>
      <label>:</label>
      <label>Issue No</label>
      <label>:</label>
      <label>Issued Date</label>
      <label>:</label>
      <label>Issued From</label>
      <label>:</label>
      <label>Issued To</label>
      <label>:</label>
      <label>Comment</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Created By : &#160;</label>
      <label>Created At : &#160;</label>
      <label>Finalized By : &#160;</label>
      <label>Finalized At : &#160;</label>
      <label>Approved By : &#160;</label>
      <label>Approved At : &#160;</label>
      <label>Printed By : &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Printed At : &#160;</label>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class DisposalIssueReturnCustom1Component implements OnInit {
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
