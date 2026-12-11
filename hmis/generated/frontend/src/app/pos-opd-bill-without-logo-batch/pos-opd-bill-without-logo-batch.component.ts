import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerLoggedPreferenceView } from '../api/models';

@Component({
  selector: 'app-pos-opd-bill-without-logo-batch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.billController.bills not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class PosOpdBillWithoutLogoBatchComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { currentDate: string | null; loggedPreference: SessionControllerLoggedPreferenceView | null } = { currentDate: null, loggedPreference: null };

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
    this.sessionControllerApi.getLoggedPreference().subscribe({
      next: (value) => { this.sessionController.loggedPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.loggedPreference', error); },
    });
  }
}
